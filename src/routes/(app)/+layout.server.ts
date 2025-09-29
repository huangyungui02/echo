import type { LayoutServerLoad } from './$types';
import { getProfile } from '$lib/server/db/profiles';

export const load: LayoutServerLoad = async ({ locals: { safeGetSession, user }, cookies }) => {
	const { session } = await safeGetSession();
	const profile = await getProfile(user!.id);

	return {
		session,
		profile,
		cookies: cookies.getAll()
	};
};
