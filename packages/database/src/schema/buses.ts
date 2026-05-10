import { integer, pgTable, real, text, timestamp, uuid } from 'drizzle-orm/pg-core'

import { schools } from './schools'

export const buses = pgTable('buses', {
  id: uuid('id').primaryKey().defaultRandom(),
  plateNumber: text('plate_number').notNull().unique(),
  capacity: integer('capacity').notNull(),
  status: text('status', { enum: ['active', 'idle', 'maintenance', 'offline'] })
    .notNull()
    .default('idle'),
  schoolId: uuid('school_id')
    .notNull()
    .references(() => schools.id),
  currentLat: real('current_lat'),
  currentLng: real('current_lng'),
  currentHeading: real('current_heading'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})

export type Bus = typeof buses.$inferSelect
export type NewBus = typeof buses.$inferInsert
