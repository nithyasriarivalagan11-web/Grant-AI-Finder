import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const grantsTable = pgTable("grants", {
  id: serial("id").primaryKey(),
  funding: text("funding").notNull(),
  researcher: text("researcher").notNull(),
  idea: text("idea").notNull(),
  title: text("title").notNull(),
  abstract: text("abstract").notNull(),
  objectives: text("objectives").notNull(),
  methodology: text("methodology").notNull(),
  budget: text("budget").notNull(),
  timeline: text("timeline").notNull(),
  alignment: text("alignment").notNull(),
  impact: text("impact").notNull(),
  fullText: text("full_text").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertGrantSchema = createInsertSchema(grantsTable).omit({
  id: true,
  createdAt: true,
});

export type InsertGrant = z.infer<typeof insertGrantSchema>;
export type Grant = typeof grantsTable.$inferSelect;
