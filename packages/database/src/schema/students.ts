import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

import { routes } from './routes'
import { schools } from './schools'
import { users } from './users'

export const students = pgTable('students', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  grade: text('grade').notNull(),
  schoolId: uuid('school_id')
    .notNull()
    .references(() => schools.id),
  parentId: uuid('parent_id')
    .notNull()
    .references(() => users.id),
  routeId: uuid('route_id').references(() => routes.id),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})

export type Student = typeof students.$inferSelect
export type NewStudent = typeof students.$inferInsert
