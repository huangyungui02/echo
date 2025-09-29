import { it, describe } from 'vitest';
import { postprocessThought } from './thoughts';
import { db } from './index';
import { thoughts } from './schema';

describe('Thought DB functions', () => {
  it('should create a thought', async () => {
    // select all thougthId from db
    const thoughtsData = await db.select({ id: thoughts.id }).from(thoughts);
    // await Promise.all(thoughtsData.map((thought) => postprocessThought(thought.id)));
    for (const thought of thoughtsData) {
      await postprocessThought(thought.id);
    }
    console.log('thoughts:', thoughtsData.length);
  }, 30000000);
});
