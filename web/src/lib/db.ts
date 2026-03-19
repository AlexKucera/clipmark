import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "@/db/schema";

function createDb() {
  const sql = neon(process.env.DATABASE_URL!);
  return drizzle(sql, { schema });
}

type DbType = ReturnType<typeof createDb>;

// Lazy singleton — avoids crash at build time when DATABASE_URL is not set
let _db: DbType | null = null;

export const db: DbType = new Proxy({} as DbType, {
  get(_target, prop) {
    if (!_db) {
      _db = createDb();
    }
    return Reflect.get(_db, prop);
  },
});
