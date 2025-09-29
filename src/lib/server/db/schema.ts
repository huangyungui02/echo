import {
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
  vector
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const profiles = pgTable('profiles', {
  id: uuid('id').primaryKey(),
  name: varchar('name', { length: 50 }).notNull(),
  avatarUrl: varchar('avatar_url', { length: 255 }),
  bio: text('bio'),
  soulValue: integer('soul_value').default(0).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .defaultNow()
    .notNull()
    .$onUpdateFn(() => new Date())
});

export const thoughts = pgTable(
  'thoughts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    content: text('content').notNull(),
    embedding: vector('embedding', { dimensions: 1024 }),
    tags: varchar('tags', { length: 64 }).array().default([]),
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
  (table) => [index('embeddingIndex').using('hnsw', table.embedding.op('vector_cosine_ops'))]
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
  (table) => [index().on(table.userId)]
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

export const profilesRelations = relations(profiles, ({ many }) => ({
  thoughts: many(thoughts),
  resonances: many(resonances),
  echoes: many(echoes)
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
