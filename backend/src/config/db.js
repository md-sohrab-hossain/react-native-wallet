import { neon } from "@neondatabase/serverless";
import "dotenv/config";

// Create a SQL connection using our DB Urls
export const sql = neon(process.env.DATABASE_URL);
