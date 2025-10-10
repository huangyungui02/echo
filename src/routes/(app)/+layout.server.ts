import type { LayoutServerLoad } from './$types';
import { getUserNameAndAvatar } from '$lib/server/db/profiles';

export const load: LayoutServerLoad = async ({ locals: { safeGetSession, user }, cookies }) => {
  const { session } = await safeGetSession();
  const userNameAndAvatar = await getUserNameAndAvatar(user!.id);
  return {
    session,
    userNameAndAvatar,
    cookies: cookies.getAll()
  };
};
