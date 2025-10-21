import { integer, pgTable, varchar, date, boolean, text } from "drizzle-orm/pg-core";

export const studentsTable = pgTable("students", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),

  // Personal Information
  firstName: varchar({ length: 100 }).notNull(),
  lastName: varchar({ length: 100 }).notNull(),
  dateOfBirth: date().notNull(),
  gender: varchar({ length: 10 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  phoneNumber: varchar({ length: 20 }).notNull(),

  // Address
  addressLine1: varchar({ length: 255 }).notNull(),
  addressLine2: varchar({ length: 255 }),
  city: varchar({ length: 100 }).notNull(),
  state: varchar({ length: 100 }).notNull(),
  postalCode: varchar({ length: 20 }).notNull(),
  country: varchar({ length: 100 }).notNull(),

  // Academic Information
  enrollmentNumber: varchar({ length: 50 }).notNull().unique(),
  course: varchar({ length: 100 }).notNull(),
  yearOfAdmission: integer().notNull(),
  currentYear: integer().notNull(),

  // Miscellaneous
  guardianName: varchar({ length: 100 }),
  guardianContact: varchar({ length: 20 }),
  isActive: boolean().notNull().default(true),
  notes: text(),
});
