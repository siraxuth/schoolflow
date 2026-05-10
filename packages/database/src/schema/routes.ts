import { jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

import { schools } from './schools'

export const routes = pgTable('routes', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  schoolId: uuid('school_id')
    .notNull()
    .references(() => schools.id),
  stops: jsonb('stops').notNull().default('[]'),
  activeAt: text('active_at').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})

export type Route = typeof routes.$inferSelect
export type NewRoute = typeof routes.$inferInsert
