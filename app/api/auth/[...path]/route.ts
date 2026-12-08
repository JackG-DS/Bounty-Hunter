import { NextRequest, NextResponse } from 'next/server';
import {
  auth,
  isNeonAuthConfigured,
  isTrustedOrigin,
  resolveTrustedRequestOrigin,
} from '@/lib/auth/server';

export const dynamic = 'force-dynamic';

const handlers = auth.handler();

type AuthMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

type RouteContext = {
  params: { path: string[] } | Promise<{ path: string[] }>;
};

async function handleAuthMethod(
  method: AuthMethod,
  request: NextRequest,
  context: RouteContext
) {
  if (!isNeonAuthConfigured()) {
    return NextResponse.json(
      { error: 'NEON_AUTH_BASE_URL is not configured' },
      { status: 500 }
    );
  }

  const { origin, isExplicitOriginInvalid } = resolveTrustedRequestOrigin(request);
  if (isExplicitOriginInvalid) {
    return NextResponse.json(
      { error: 'Invalid origin', code: 'INVALID_ORIGIN' },
      { status: 403 }
    );
  }

  const resolvedParams = { params: Promise.resolve(context.params) };
  const rawOrigin = request.headers.get('origin');
  const rawReferer = request.headers.get('referer');
  const hasUntrustedReferer = Boolean(
    rawReferer && rawReferer.trim() !== '' && !isTrustedOrigin(rawReferer)
  );

  if ((origin && rawOrigin !== origin) || hasUntrustedReferer) {
    const headers = new Headers(request.headers);
    if (origin) {
      headers.set('origin', origin);
    }
    if (hasUntrustedReferer) {
      headers.delete('referer');
    }

    const hasBody = method !== 'GET';
    const bodyBuffer = hasBody ? await request.arrayBuffer() : undefined;

    const proxiedRequest = new Request(request.url, {
      method,
      headers,
      body: bodyBuffer && bodyBuffer.byteLength > 0 ? bodyBuffer : undefined,
    });

    return handlers[method](proxiedRequest, resolvedParams);
  }

  return handlers[method](request, resolvedParams);
}

export async function GET(request: NextRequest, context: RouteContext) {
  return handleAuthMethod('GET', request, context);
}

export async function POST(request: NextRequest, context: RouteContext) {
  return handleAuthMethod('POST', request, context);
}

export async function PUT(request: NextRequest, context: RouteContext) {
  return handleAuthMethod('PUT', request, context);
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  return handleAuthMethod('DELETE', request, context);
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  return handleAuthMethod('PATCH', request, context);
}
