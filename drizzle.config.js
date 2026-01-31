import "dotenv/config";
import { defineConfig } from "drizzle-kit";

// Note: DATABASE_URL is only required for migrations, not for generating migration files
export default defineConfig({
  schema: "./src/db/schema.js",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL || "",
  },
});
