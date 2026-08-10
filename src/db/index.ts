import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL!;

// Utilisation d'un client unique pour éviter trop de connexions en dev
const client = postgres(connectionString, { max: 1 });
export const db = drizzle(client, { schema });