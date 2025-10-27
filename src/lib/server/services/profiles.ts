import { getSouler } from '$lib/server/db/profiles';
import type { Souler } from '$lib/types/common';

export async function getSoulerService(soulerId: string): Promise<Souler> {
  return await getSouler(soulerId);
}
