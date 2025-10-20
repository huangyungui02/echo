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
  unique
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const profiles = pgTable(
  'profiles',
  {
    id: uuid('id').primaryKey(),
    name: varchar('name', { length: 50 }).notNull(),
    avatarUrl: varchar('avatar_url', { length: 255 }),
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
    tags: varchar('tags', { length: 64 }).array().default([]),
    score: integer('score').default(0),
    title: varchar('title', { length: 255 }),
    resonanceCount: integer('resonance_count').default(0).notNull(),
    echoCount: integer('echo_count').default(0).notNull(),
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

export const resonances = pgTable(
  'resonances',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
      .references(() => profiles.id, { onDelete: 'cascade' })
      .notNull(),
    thoughtId: uuid('thought_id')
      .references(() => thoughts.id, { onDelete: 'cascade' })
      .notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull()
      .$onUpdateFn(() => new Date())
  },
  (table) => [
    index().on(table.userId),
    unique('resonances_user_thought_unique').on(table.userId, table.thoughtId)
  ]
);

export const echoes = pgTable(
  'echoes',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    content: text('content').notNull(),
    userId: uuid('user_id')
      .references(() => profiles.id, { onDelete: 'cascade' })
      .notNull(),
    thoughtId: uuid('thought_id')
      .references(() => thoughts.id, { onDelete: 'cascade' })
      .notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => [index().on(table.userId), index().on(table.thoughtId)]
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

export const profilesRelations = relations(profiles, ({ many }) => ({
  thoughts: many(thoughts),
  resonances: many(resonances),
  echoes: many(echoes),
  following: many(follows, { relationName: 'follower' }),
  followers: many(follows, { relationName: 'following' })
}));

export const thoughtsRelations = relations(thoughts, ({ one, many }) => ({
  user: one(profiles, {
    fields: [thoughts.userId],
    references: [profiles.id]
  }),
  resonances: many(resonances),
  echoes: many(echoes)
}));

export const resonancesRelations = relations(resonances, ({ one }) => ({
  user: one(profiles, {
    fields: [resonances.userId],
    references: [profiles.id]
  }),
  thought: one(thoughts, {
    fields: [resonances.thoughtId],
    references: [thoughts.id]
  })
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
