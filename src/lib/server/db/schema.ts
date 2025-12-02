import {
  index,
  integer,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
  varchar,
  vector,
  unique,
  jsonb
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const profiles = pgTable(
  'profiles',
  {
    id: uuid('id').primaryKey(),
    name: varchar('name', { length: 50 }).notNull(),
    avatarUrl: varchar('avatar_url', { length: 255 })
      .notNull()
      .default('https://api.dicebear.com/7.x/avataaars/svg?seed=' + uuid()),
    soulPortrait: text('soul_portrait'),
    soulIdentity: varchar('soul_identity', { length: 20 }),
    embedding: vector('embedding', { dimensions: 1024 }),
    soulValue: integer('soul_value').default(0).notNull(),
    followersCount: integer('followers_count').default(0).notNull(),
    followingCount: integer('following_count').default(0).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull()
      .$onUpdateFn(() => new Date())
  },
  (table) => [index('userEmbeddingIndex').using('hnsw', table.embedding.op('vector_cosine_ops'))]
);

export const thoughts = pgTable(
  'thoughts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    content: text('content').notNull(),
    embedding: vector('embedding', { dimensions: 1024 }),
    tags: varchar('tags', { length: 64 }).array(),
    score: integer('score').default(0),
    title: varchar('title', { length: 255 }),
    userId: uuid('user_id')
      .references(() => profiles.id, { onDelete: 'cascade' })
      .notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull()
      .$onUpdateFn(() => new Date())
  },
  (table) => [index('thoughtEmbeddingIndex').using('hnsw', table.embedding.op('vector_cosine_ops'))]
);

export const echoes = pgTable(
  'echoes',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    level: integer('level').default(1).notNull(),
    content: text('content'),
    userId: uuid('user_id')
      .references(() => profiles.id, { onDelete: 'cascade' })
      .notNull(),
    thoughtId: uuid('thought_id')
      .references(() => thoughts.id, { onDelete: 'cascade' })
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull()
      .$onUpdateFn(() => new Date())
  },
  (table) => [
    index('echoes_user_id_idx').on(table.userId),
    index('echoes_thought_id_idx').on(table.thoughtId),
    index('echoes_level_idx').on(table.level),
    unique('echoes_user_thought_unique').on(table.userId, table.thoughtId)
  ]
);

export const follows = pgTable(
  'follows',
  {
    followerId: uuid('follower_id')
      .references(() => profiles.id, { onDelete: 'cascade' })
      .notNull(),
    followingId: uuid('following_id')
      .references(() => profiles.id, { onDelete: 'cascade' })
      .notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => [
    primaryKey({ name: 'follows_pkey', columns: [table.followerId, table.followingId] }),
    index('follows_follower_idx').on(table.followerId),
    index('follows_following_idx').on(table.followingId)
  ]
);

export const conversations = pgTable(
  'conversations',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    lastMessageSequence: integer('last_message_sequence').default(0).notNull()
  },
  (table) => [index('conversations_last_message_sequence_idx').on(table.lastMessageSequence)]
);

export const conversationMembers = pgTable(
  'conversation_members',
  {
    conversationId: uuid('conversation_id')
      .references(() => conversations.id, { onDelete: 'cascade' })
      .notNull(),
    userId: uuid('user_id')
      .references(() => profiles.id, { onDelete: 'cascade' })
      .notNull(),
    soulerId: uuid('souler_id')
      .references(() => profiles.id, { onDelete: 'cascade' })
      .notNull(),
    lastReadSequence: integer('last_read_sequence').default(0).notNull()
  },
  (table) => [
    primaryKey({
      name: 'conversation_members_pkey',
      columns: [table.conversationId, table.userId]
    }),
    index('conversation_members_conversation_idx').on(table.conversationId),
    index('conversation_members_user_idx').on(table.userId)
  ]
);

export const conversationMessages = pgTable(
  'conversation_messages',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    conversationId: uuid('conversation_id')
      .references(() => conversations.id, { onDelete: 'cascade' })
      .notNull(),
    text: text('text').notNull(),
    senderId: uuid('sender_id')
      .references(() => profiles.id, { onDelete: 'cascade' })
      .notNull(),
    receiverId: uuid('receiver_id')
      .references(() => profiles.id, { onDelete: 'cascade' })
      .notNull(),
    sequence: integer('sequence').default(0).notNull(),
    metadata: jsonb('metadata'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => [
    index('conversation_messages_conversation_idx').on(table.conversationId),
    index('conversation_messages_sequence_idx').on(table.sequence)
  ]
);

export const profilesRelations = relations(profiles, ({ many }) => ({
  thoughts: many(thoughts),
  echoes: many(echoes),
  following: many(follows, { relationName: 'follower' }),
  followers: many(follows, { relationName: 'following' }),
  conversationMembers: many(conversationMembers)
}));

export const thoughtsRelations = relations(thoughts, ({ one, many }) => ({
  user: one(profiles, {
    fields: [thoughts.userId],
    references: [profiles.id]
  }),
  echoes: many(echoes)
}));

export const echoesRelations = relations(echoes, ({ one }) => ({
  user: one(profiles, {
    fields: [echoes.userId],
    references: [profiles.id]
  }),
  thought: one(thoughts, {
    fields: [echoes.thoughtId],
    references: [thoughts.id]
  })
}));

export const followsRelations = relations(follows, ({ one }) => ({
  follower: one(profiles, {
    fields: [follows.followerId],
    references: [profiles.id],
    relationName: 'follower'
  }),
  following: one(profiles, {
    fields: [follows.followingId],
    references: [profiles.id],
    relationName: 'following'
  })
}));

export const conversationsRelations = relations(conversations, ({ many }) => ({
  messages: many(conversationMessages),
  members: many(conversationMembers)
}));

export const conversationMessagesRelations = relations(conversationMessages, ({ one }) => ({
  conversation: one(conversations, {
    fields: [conversationMessages.conversationId],
    references: [conversations.id]
  }),
  sender: one(profiles, {
    fields: [conversationMessages.senderId],
    references: [profiles.id]
  })
}));

export const conversationMembersRelations = relations(conversationMembers, ({ one }) => ({
  conversation: one(conversations, {
    fields: [conversationMembers.conversationId],
    references: [conversations.id]
  }),
  user: one(profiles, {
    fields: [conversationMembers.userId],
    references: [profiles.id]
  }),
  souler: one(profiles, {
    fields: [conversationMembers.soulerId],
    references: [profiles.id]
  })
}));
