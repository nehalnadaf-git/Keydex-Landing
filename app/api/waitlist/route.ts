import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { submitToGoogleSheets } from '@/lib/google-sheets';

const MAX_BODY_BYTES = 2048;
const MEMORY_WINDOW_MS = 10 * 60 * 1000;
const MEMORY_MAX_REQUESTS = 5;
const MEMORY_MAX_KEYS = 5000;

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
let warnedMissingRedis = false;
const memoryRateStore = new Map<string, number[]>();

function getRatelimit(): Ratelimit | null {
  if (cachedRatelimit !== undefined) return cachedRatelimit;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    cachedRatelimit = null;
    if (process.env.NODE_ENV === 'production' && !warnedMissingRedis) {
      warnedMissingRedis = true;
      console.warn('[Waitlist] Upstash Redis not configured; using in-memory rate-limit fallback.');
    }
    return null;
  }
  cachedRatelimit = new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(5, '10 m'),
    prefix: 'keydex:waitlist',
  });
  return cachedRatelimit;
}

function checkInMemoryRateLimit(key: string): boolean {
  const now = Date.now();
  const cutoff = now - MEMORY_WINDOW_MS;
  const existing = (memoryRateStore.get(key) || []).filter((ts) => ts > cutoff);
  if (existing.length >= MEMORY_MAX_REQUESTS) {
    memoryRateStore.set(key, existing);
    return false;
  }
  existing.push(now);
  if (memoryRateStore.size >= MEMORY_MAX_KEYS && !memoryRateStore.has(key)) {
    const oldestKey = memoryRateStore.keys().next().value;
    if (oldestKey !== undefined) memoryRateStore.delete(oldestKey);
  }
  memoryRateStore.set(key, existing);
  return true;
}

function getAllowedHostSet(request: NextRequest): { origins: Set<string>; hostnames: Set<string> } {
  const configured = (process.env.ALLOWED_ORIGINS || 'https://getkeydex.app,https://keydex-landing.vercel.app')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  const origins = new Set(configured);
  const hostnames = new Set<string>([request.nextUrl.hostname.toLowerCase()]);
  for (const item of configured) {
    try {
      hostnames.add(new URL(item).hostname.toLowerCase());
    } catch {
      // ignore invalid configured entry
    }
  }
  return { origins, hostnames };
}

function isOriginAllowed(request: NextRequest): boolean {
  const origin = request.headers.get('origin');
  const referer = request.headers.get('referer');
  const { origins, hostnames } = getAllowedHostSet(request);

  const candidateUrl = origin || referer;
  if (!candidateUrl) {
    return process.env.NODE_ENV !== 'production';
  }

  try {
    const parsed = new URL(candidateUrl);
    if (origin && origins.has(origin.toLowerCase())) {
      return true;
    }
    if (hostnames.has(parsed.hostname.toLowerCase())) {
      return true;
    }
    if (
      process.env.NODE_ENV !== 'production' &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

function resolveClientIp(request: NextRequest): string {
  return (
    request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip')?.trim() ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'anonymous'
  );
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

    const clientIp = resolveClientIp(request);
    const limiter = getRatelimit();
    if (limiter) {
      const { success } = await limiter.limit(clientIp);
      if (!success) {
        return NextResponse.json(
          { error: 'Too many requests. Please wait a few minutes and try again.' },
          { status: 429 }
        );
      }
    } else if (!checkInMemoryRateLimit(clientIp)) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a few minutes and try again.' },
        { status: 429 }
      );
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
    const code = error instanceof Error ? error.name : 'UnknownError';
    console.error(`[Waitlist API error]: ${code}`);
    return NextResponse.json(
      { error: 'Unable to save to waitlist right now. Please try again.' },
      { status: 500 }
    );
  }
}
