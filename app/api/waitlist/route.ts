import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { submitToGoogleSheets } from '@/lib/google-sheets';

const MAX_BODY_BYTES = 2048;

const WaitlistSchema = z.object({
  email: z
    .string({ error: 'Please enter a valid email address.' })
    .trim()
    .min(5, 'Please enter a valid email address.')
    .max(254, 'Email address is too long.')
    .email('Please enter a valid email address.')
    .transform((v) => v.toLowerCase()),
  platform: z.enum(['ios', 'android']).default('ios'),
  company: z.string().max(0).optional(), // Optional honeypot field
});

let cachedRatelimit: Ratelimit | null | undefined;

function getRatelimit(): Ratelimit | null {
  if (cachedRatelimit !== undefined) return cachedRatelimit;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    cachedRatelimit = null;
    return null;
  }
  cachedRatelimit = new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(5, '10 m'),
    prefix: 'keydex:waitlist',
  });
  return cachedRatelimit;
}

function isOriginAllowed(request: NextRequest): boolean {
  const origin = request.headers.get('origin');
  if (!origin) {
    // Allow same-origin requests without Origin header or server-to-server calls with explicit match check
    return true;
  }
  try {
    const parsedOrigin = new URL(origin);
    const configured = (process.env.ALLOWED_ORIGINS || 'https://keydex-landing.vercel.app')
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);

    if (configured.includes(origin.toLowerCase())) {
      return true;
    }
    if (parsedOrigin.hostname === request.nextUrl.hostname) {
      return true;
    }
    if (
      process.env.NODE_ENV !== 'production' &&
      (parsedOrigin.hostname === 'localhost' || parsedOrigin.hostname === '127.0.0.1')
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!isOriginAllowed(request)) {
      return NextResponse.json({ error: 'Forbidden origin.' }, { status: 403 });
    }

    const contentLength = Number(request.headers.get('content-length') || '0');
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Request payload too large.' }, { status: 413 });
    }

    const limiter = getRatelimit();
    if (limiter) {
      const clientIp =
        request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
        request.headers.get('x-real-ip') ||
        'anonymous';
      const { success } = await limiter.limit(clientIp);
      if (!success) {
        return NextResponse.json(
          { error: 'Too many requests. Please wait a few minutes and try again.' },
          { status: 429 }
        );
      }
    }

    const rawText = await request.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Request payload too large.' }, { status: 413 });
    }

    let rawBody: unknown = null;
    try {
      rawBody = JSON.parse(rawText);
    } catch {
      return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
    }

    const parsed = WaitlistSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const userAgent = (request.headers.get('user-agent') || 'Unknown').slice(0, 256);
    const referrer = (request.headers.get('referer') || 'Direct').slice(0, 256);

    const result = await submitToGoogleSheets({
      email: parsed.data.email,
      platform: parsed.data.platform,
      userAgent,
      referrer,
    });

    if (!result.success) {
      return NextResponse.json(
        { error: result.message || 'Unable to save to waitlist right now.' },
        { status: result.status || 503 }
      );
    }

    return NextResponse.json({ success: true, message: result.message });
  } catch (error) {
    console.error('Waitlist API error:', error);
    return NextResponse.json(
      { error: 'Unable to save to waitlist right now. Please try again.' },
      { status: 500 }
    );
  }
}
