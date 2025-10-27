import type { PageServerLoad } from './$types';
import { getSoulerService } from '$lib/server/services/profiles';
import { getThoughtsBySoulerIdService } from '$lib/server/services/thoughts';

export const load: PageServerLoad = async ({ params, locals: { user } }) => {
  const { soulerId } = params;
  const souler = await getSoulerService(soulerId);
  const thoughts = await getThoughtsBySoulerIdService(soulerId, user!.id);
  return { souler, thoughts };
};
