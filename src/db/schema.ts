import {
  pgTable,
  serial,
  integer,
  varchar,
  boolean,
  timestamp,
  text,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// 1. Table des joueurs
export const players = pgTable("players", {
  id: serial("id").primaryKey(),
  playerHash: text("player_hash").notNull().unique(), // Hash unique (ex: UUID v4)
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// 2. Table des statistiques de jeu
export const gameStats = pgTable(
  "game_stats",
  {
    id: serial("id").primaryKey(),
    playerId: integer("player_id")
      .notNull()
      .references(() => players.id, { onDelete: "cascade" }),
    date: varchar("date", { length: 10 }).notNull(), // Format YYYY-MM-DD
    rankId: integer("rank_id").notNull(),
    scorePercentage: integer("score_percentage").notNull(),
    isPerfect: boolean("is_perfect").default(false).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    // Utiliser la syntaxe objet (compatible toutes versions Drizzle)
    playerDateUniqueIdx: uniqueIndex("player_date_unique_idx").on(
      table.playerId,
      table.date
    ),
  })
);

// 3. Relations Drizzle
export const playersRelations = relations(players, ({ many }) => ({
  stats: many(gameStats),
}));

export const gameStatsRelations = relations(gameStats, ({ one }) => ({
  player: one(players, {
    fields: [gameStats.playerId],
    references: [players.id],
  }),
}));