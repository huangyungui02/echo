import { it, describe } from 'vitest';
import { getResonancesByUserId } from './resonances';

describe('Resonance DB functions', () => {
  it('should fetch resonances for a user', async () => {
    const testUserId = 'db36b3a4-ef10-4502-9d9f-5784e7afebe0';
    const resonances = await getResonancesByUserId(testUserId);
    console.log('resonances:', resonances);
  });
});
