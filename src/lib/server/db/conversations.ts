import { db } from './index';
import { conversations, conversationMessages, conversationMembers, profiles } from './schema';
import { eq, and, desc } from 'drizzle-orm';

export async function getConversationByUserIds(user1Id: string, user2Id: string) {
  const conversation = await db.query.conversationMembers.findFirst({
    where: and(eq(conversationMembers.userId, user1Id), eq(conversationMembers.soulerId, user2Id))
  });
  return conversation?.conversationId;
}

export async function createConversation(user1Id: string, user2Id: string) {
  const [newConversation] = await db
    .insert(conversations)
    .values({})
    .returning({ id: conversations.id });
  await db.insert(conversationMembers).values([
    {
      conversationId: newConversation.id,
      userId: user1Id,
      soulerId: user2Id
    },
    {
      conversationId: newConversation.id,
      userId: user2Id,
      soulerId: user1Id
    }
  ]);
  return newConversation.id;
}

export async function getConversationsByUserId(userId: string) {
  const results = await db
    .select({
      lastReadSequence: conversationMembers.lastReadSequence,
      conversationId: conversationMembers.conversationId,
      soulerId: conversationMembers.soulerId,
      soulerName: profiles.name,
      soulerAvatarUrl: profiles.avatarUrl,
      lastMessageSequence: conversations.lastMessageSequence,
      lastMessageText: conversationMessages.text,
      lastMessageCreatedAt: conversationMessages.createdAt
    })
    .from(conversationMembers)
    .innerJoin(conversations, eq(conversationMembers.conversationId, conversations.id))
    .innerJoin(profiles, eq(conversationMembers.soulerId, profiles.id))
    .innerJoin(
      conversationMessages,
      and(
        eq(conversationMembers.conversationId, conversationMessages.conversationId),
        eq(conversationMessages.sequence, conversations.lastMessageSequence)
      )
    )
    .where(eq(conversationMembers.userId, userId))
    .orderBy(desc(conversationMessages.createdAt));
  return results;
}

export async function getMessagesByConversationId(
  conversationId: string,
  limit: number = 50,
  offset: number = 0
) {
  const messages = await db.query.conversationMessages.findMany({
    where: eq(conversationMessages.conversationId, conversationId),
    orderBy: (messages) => [desc(messages.createdAt)],
    limit: limit,
    offset: offset
  });
  return messages.reverse();
}

export async function sendMessage(
  conversationId: string,
  senderId: string,
  text: string,
  metadata?: Record<string, unknown>
) {
  return await db.transaction(async (trx) => {
    const lastMessageSequence = await trx
      .select({ sequence: conversations.lastMessageSequence })
      .from(conversations)
      .where(eq(conversations.id, conversationId));
    const sequence = lastMessageSequence[0].sequence + 1;
    const [{ receiverId }] = await trx
      .select({ receiverId: conversationMembers.soulerId })
      .from(conversationMembers)
      .where(
        and(
          eq(conversationMembers.conversationId, conversationId),
          eq(conversationMembers.userId, senderId)
        )
      );
    const [message] = await trx
      .insert(conversationMessages)
      .values({
        conversationId,
        senderId,
        receiverId,
        text,
        metadata: metadata ? metadata : null,
        sequence
      })
      .returning();
    await trx
      .update(conversations)
      .set({
        lastMessageSequence: sequence
      })
      .where(eq(conversations.id, conversationId));
    return message;
  });
}

export async function isParticipant(conversationId: string, userId: string) {
  const conversation = await db.query.conversationMembers.findFirst({
    where: and(
      eq(conversationMembers.conversationId, conversationId),
      eq(conversationMembers.userId, userId)
    )
  });
  return conversation !== undefined;
}
