import {
  getConversationsByUserId,
  getMessagesByConversationId,
  isParticipant,
  getConversationByUserIds,
  createConversation,
  sendMessage
} from '../db/conversations';
import type { Conversation, ConversationMessage } from '$lib/types/common';

export async function getOrCreateSingleConversationService(
  user1Id: string,
  user2Id: string
): Promise<string> {
  const conversationId = await getConversationByUserIds(user1Id, user2Id);
  if (conversationId) {
    return conversationId;
  }
  return await createConversation(user1Id, user2Id);
}

export async function getConversationListService(userId: string): Promise<Conversation[]> {
  const conversations = await getConversationsByUserId(userId);
  console.log(conversations);
  const data: Conversation[] = conversations.map((conversation) => ({
    id: conversation.conversationId,
    soulerId: conversation.soulerId,
    soulerName: conversation.soulerName,
    soulerAvatarUrl: conversation.soulerAvatarUrl,
    unreadCount: conversation.lastMessageSequence - conversation.lastReadSequence,
    message: conversation.lastMessageText,
    updatedAt: conversation.lastMessageCreatedAt.toISOString()
  }));
  return data;
}

export async function getMessagesService(
  userId: string,
  conversationId: string
): Promise<ConversationMessage[]> {
  const userIsParticipant = await isParticipant(conversationId, userId);
  if (!userIsParticipant) {
    throw new Error('User is not a participant of the conversation');
  }
  const messages = await getMessagesByConversationId(conversationId);
  const data: ConversationMessage[] = messages.map((message) => ({
    id: message.id,
    senderId: message.senderId,
    text: message.text,
    metadata: message.metadata as Record<string, unknown>,
    createdAt: message.createdAt.toISOString()
  }));
  return data;
}

export async function sendMessageService(
  conversationId: string,
  senderId: string,
  text: string,
  metadata?: Record<string, unknown>
): Promise<ConversationMessage> {
  const userIsParticipant = await isParticipant(conversationId, senderId);
  if (!userIsParticipant) {
    throw new Error('User is not a participant of the conversation');
  }
  const message = await sendMessage(conversationId, senderId, text, metadata);
  return {
    id: message.id,
    senderId: message.senderId,
    text: message.text,
    metadata: message.metadata as Record<string, unknown>,
    createdAt: message.createdAt.toISOString()
  };
}
