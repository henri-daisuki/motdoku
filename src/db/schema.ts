import { pgTable, serial, integer, varchar, boolean, timestamp } from "drizzle-orm/pg-core";

export const gameStats = pgTable("game_stats", {
  id: serial("id").primaryKey(),
  date: varchar("date", { length: 10 }).notNull(), // Format YYYY-MM-DD
  rankId: integer("rank_id").notNull(),            // 1: Diamant, 2: Or, etc.
  scorePercentage: integer("score_percentage").notNull(),
  isPerfect: boolean("is_perfect").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});