import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

import { users } from './users'

export const drivers = pgTable('drivers', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .unique()
    .references(() => users.id),
  licenseNumber: text('license_number').notNull().unique(),
  status: text('status', { enum: ['available', 'on_route', 'off_duty'] })
    .notNull()
    .default('off_duty'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})

export type Driver = typeof drivers.$inferSelect
export type NewDriver = typeof drivers.$inferInsert
