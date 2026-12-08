import { createNeonAuth } from '@neondatabase/auth/next/server';

const BUILD_TIME_COOKIE_SECRET_PLACEHOLDER =
  'ondeck-neon-auth-build-placeholder-cookie-secret-key-32-chars';

const neonAuthBaseUrl = (process.env.NEON_AUTH_BASE_URL ?? '').trim().replace(/\/+$/, '');
const envCookieSecret = process.env.NEON_AUTH_COOKIE_SECRET;

if (
  !envCookieSecret &&
  process.env.NODE_ENV === 'production' &&
  process.env.NEXT_PHASE !== 'phase-production-build'
) {
  console.warn('[NeonAuth] NEON_AUTH_COOKIE_SECRET is not set');
}

const neonAuthCookieSecret = envCookieSecret || BUILD_TIME_COOKIE_SECRET_PLACEHOLDER;

export const TRUSTED_ORIGINS = [
  'https://ondeck.anatok.io',
  'http://localhost:3000',
  'https://*.vercel.app',
] as const;

export function isNeonAuthConfigured(): boolean {
  return neonAuthBaseUrl.length > 0;
}

function parseHttpOrigin(
  raw: string | null | undefined,
  defaultProtocol?: 'http' | 'https'
): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed === 'null') return null;

  const hasScheme = /^[a-zA-Z][a-zA-Z\d+.-]*:\/\//.test(trimmed);
  if (!hasScheme && !defaultProtocol) return null;

  const candidate = hasScheme ? trimmed : `${defaultProtocol}://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

export function getTrustedOrigins(): string[] {
  const origins = new Set<string>(TRUSTED_ORIGINS);
  const envOrigins: Array<[string | undefined, 'http' | 'https' | undefined]> = [
    [process.env.VERCEL_URL, 'https'],
    [process.env.VERCEL_PROJECT_PRODUCTION_URL, 'https'],
    [process.env.VERCEL_BRANCH_URL, 'https'],
    [process.env.NEXT_PUBLIC_APP_URL, undefined],
    [process.env.APP_URL, undefined],
  ];

  for (const [raw, defaultProto] of envOrigins) {
    const parsed = parseHttpOrigin(raw, defaultProto);
    if (parsed) {
      origins.add(parsed);
    }
  }

  return Array.from(origins);
}

export function isTrustedOrigin(origin: string): boolean {
  const normalized = parseHttpOrigin(origin);
  if (!normalized) return false;

  let parsed: URL;
  try {
    parsed = new URL(normalized);
  } catch {
    return false;
  }

  const hostname = parsed.hostname.toLowerCase();
  for (const trusted of getTrustedOrigins()) {
    if (trusted === normalized) {
      return true;
    }
    if (
      trusted === 'https://*.vercel.app' &&
      parsed.protocol === 'https:' &&
      hostname.endsWith('.vercel.app') &&
      hostname.length > '.vercel.app'.length
    ) {
      return true;
    }
  }

  return false;
}

export function resolveTrustedRequestOrigin(request: Request): {
  origin: string | null;
  isExplicitOriginInvalid: boolean;
} {
  const rawOrigin = request.headers.get('origin');
  if (rawOrigin && rawOrigin.trim() !== '' && rawOrigin.trim() !== 'null') {
    const parsed = parseHttpOrigin(rawOrigin);
    if (parsed && isTrustedOrigin(parsed)) {
      return { origin: parsed, isExplicitOriginInvalid: false };
    }
    return { origin: null, isExplicitOriginInvalid: true };
  }

  const forwardedProtoRaw = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim().toLowerCase();
  const forwardedProto: 'http' | 'https' | undefined =
    forwardedProtoRaw === 'http' || forwardedProtoRaw === 'https' ? forwardedProtoRaw : undefined;
  const forwardedHost = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim();
  const hostHeader = request.headers.get('host')?.split(',')[0]?.trim();

  const hostFallbackProto: 'http' | 'https' =
    forwardedProto ??
    (hostHeader && /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(hostHeader) ? 'http' : 'https');

  const candidates = [
    forwardedHost ? parseHttpOrigin(forwardedHost, forwardedProto ?? 'https') : null,
    hostHeader ? parseHttpOrigin(hostHeader, hostFallbackProto) : null,
    parseHttpOrigin(request.headers.get('referer')),
    parseHttpOrigin(request.url),
  ];

  for (const candidate of candidates) {
    if (candidate && isTrustedOrigin(candidate)) {
      return { origin: candidate, isExplicitOriginInvalid: false };
    }
  }

  return { origin: null, isExplicitOriginInvalid: false };
}

export const auth = createNeonAuth({
  baseUrl: neonAuthBaseUrl,
  cookies: {
    secret: neonAuthCookieSecret,
  },
});

export async function getAuthenticatedUser(): Promise<{
  id: string;
  email: string | null;
  name: string | null;
} | null> {
  try {
    const { data } = await auth.getSession();
    if (!data?.user?.id) {
      return null;
    }
    return {
      id: data.user.id,
      email: data.user.email || null,
      name: data.user.name || null,
    };
  } catch (err) {
    console.warn('[NeonAuth] getAuthenticatedUser error:', err);
    return null;
  }
}
