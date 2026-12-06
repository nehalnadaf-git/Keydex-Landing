import fs from 'fs';
import path from 'path';

export interface WaitlistSubmission {
  email: string;
  platform: 'ios' | 'android';
  userAgent?: string;
  referrer?: string;
}

const GOOGLE_FORM_PLATFORM_ENTRY =
  process.env.GOOGLE_FORM_PLATFORM_ENTRY || 'entry.333660383';

function sanitizeCsvCell(value: string): string {
  const cleaned = value.replace(/[\r\n\t]+/g, ' ').trim();
  const safe = /^[=+\-@\t\r]/.test(cleaned) ? `'${cleaned}` : cleaned;
  return `"${safe.replace(/"/g, '""')}"`;
}

// Local CSV backup for local development only; disabled on ephemeral serverless hosts (e.g., Vercel)
async function saveToLocalDevBackup(data: WaitlistSubmission): Promise<boolean> {
  if (process.env.VERCEL === '1' || process.env.NODE_ENV === 'production') {
    return false;
  }
  try {
    const dataDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    const csvPath = path.join(dataDir, 'waitlist.csv');
    const timestamp = new Date().toISOString();
    const platformLabel = data.platform === 'ios' ? 'iOS' : 'Android';
    const row =
      [
        sanitizeCsvCell(timestamp),
        sanitizeCsvCell(data.email),
        sanitizeCsvCell(platformLabel),
        sanitizeCsvCell(data.referrer || ''),
      ].join(',') + '\n';

    if (!fs.existsSync(csvPath)) {
      const header = 'timestamp,email,platform,referrer\n';
      await fs.promises.writeFile(csvPath, header + row, 'utf8');
    } else {
      await fs.promises.appendFile(csvPath, row, 'utf8');
    }
    return true;
  } catch (err) {
    console.error('[Waitlist Local Backup Error]:', err);
    return false;
  }
}

function isValidGoogleFormUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname === 'docs.google.com' &&
      parsed.pathname.startsWith('/forms/')
    );
  } catch {
    return false;
  }
}

async function submitToGoogleForms(
  formUrl: string,
  data: WaitlistSubmission
): Promise<boolean> {
  if (!isValidGoogleFormUrl(formUrl)) {
    console.warn('[Google Forms] Rejected invalid upstream endpoint.');
    return false;
  }
  try {
    const platformLabel = data.platform === 'ios' ? 'iOS' : 'Android';

    const body = new URLSearchParams();
    body.append('emailAddress', data.email);
    body.append(GOOGLE_FORM_PLATFORM_ENTRY, platformLabel);

    const response = await fetch(formUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: body.toString(),
      redirect: 'follow',
      signal: AbortSignal.timeout(5000),
    });

    if (response.ok || response.status === 0) {
      return true;
    }

    console.warn('[Google Forms] Unexpected status:', response.status);
    return false;
  } catch (error) {
    const errName = error instanceof Error ? error.name : 'UnknownError';
    console.error(`[Google Forms Submission Error]: ${errName}`);
    return false;
  }
}

export async function submitToGoogleSheets(
  data: WaitlistSubmission
): Promise<{ success: boolean; status: number; message?: string }> {
  const formUrl = (process.env.GOOGLE_FORM_URL || '').trim();
  const savedLocalDev = await saveToLocalDevBackup(data);

  if (!formUrl) {
    if (savedLocalDev) {
      return { success: true, status: 200, message: 'Saved to local dev backup.' };
    }
    return {
      success: false,
      status: 503,
      message: 'Waitlist service is temporarily unavailable.',
    };
  }

  const sent = await submitToGoogleForms(formUrl, data);
  if (sent) {
    return { success: true, status: 200 };
  }

  if (savedLocalDev) {
    return { success: true, status: 200, message: 'Saved to local dev backup.' };
  }

  return {
    success: false,
    status: 503,
    message: 'Unable to record waitlist entry right now. Please try again.',
  };
}
