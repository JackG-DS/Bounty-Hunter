import { createNeonAuth } from '@neondatabase/auth/next/server';

export const auth = createNeonAuth({
  baseUrl: process.env.NEON_AUTH_BASE_URL!,
  cookies: {
    secret: process.env.NEON_AUTH_COOKIE_SECRET!,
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
