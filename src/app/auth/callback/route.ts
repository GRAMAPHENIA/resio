import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { authLogger } from '@/lib/logger';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/";
  
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://clienteresio.vercel.app';
  
  authLogger.info('Auth callback received', {
    hasCode: !!code,
    next,
    baseUrl
  });

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      authLogger.info('Auth session exchanged successfully', { next });
      return NextResponse.redirect(`${baseUrl}${next}`);
    }
    authLogger.error('Error exchanging code for session', error);
  }

  authLogger.warn('Auth callback failed, redirecting to registration');
  return NextResponse.redirect(`${baseUrl}/registro`);
}
