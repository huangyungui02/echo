import { describe, it } from 'vitest';
import { updateSoulPortraitService } from './portrait';
import { db } from '../db/index';
import { profiles } from '../db/schema';

describe('updateSoulPortraitService', () => {
  it('should update the soul portrait', async () => {
    const profilesData = await db.select().from(profiles);
    for (const profile of profilesData) {
      //   if (profile.soulPortrait && profile.soulIdentity) {
      //     console.log(`${profile.id} has already a soul portrait and identity`);
      //     continue;
      //   }
      const { portrait, identity } = await updateSoulPortraitService(profile.id);
      console.log(portrait, identity);
    }
  }, 30000000);
});
