import { redirect, fail } from '@sveltejs/kit';
import type { Actions } from './$types';
import { PUBLIC_SITE_URL } from '$env/static/public';
import { createProfile, profileExists } from '$lib/server/db/profiles';

export const actions: Actions = {
  signup: async ({ request, locals: { supabase } }) => {
    const formData = await request.formData();
    console.log('Form Data:', Array.from(formData.entries()));
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const username = formData.get('username') as string;
    const { error, data } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username },
        emailRedirectTo: `${PUBLIC_SITE_URL}/auth/callback`
      }
    });

    if (error) {
      console.error('Signup error:', error);
      return fail(400, { error: error.message });
    } else {
      const { user } = data;
      if (user) {
        await createProfile(user.id, username);
      }
      redirect(303, '/');
    }
  },
  login: async ({ request, locals: { supabase } }) => {
    const formData = await request.formData();
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    const {
      error,
      data: { user }
    } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      console.error('Login error:', error);
      return fail(400, { error: error.message });
    } else {
      if (user) {
        const exists = await profileExists(user.id);
        if (!exists) {
          const username = email.split('@')[0] || 'User';
          await createProfile(user.id, username);
        }
      }
      redirect(303, '/');
    }
  }
};
