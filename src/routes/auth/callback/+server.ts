import type { RequestHandler } from './$types';

import { redirect } from '@sveltejs/kit';
export const GET: RequestHandler = async ({ url, locals: { supabase } }) => {
  const code = url.searchParams.get('code');
  console.log('Auth callback URL:', url.toString());
  console.log('Auth callback code:', code);
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      console.log('Auth callback successful');
      redirect(303, '/');
    } else {
      console.error('Auth callback error:', error.message);
    }
  }
  redirect(303, '/auth/error');
};
