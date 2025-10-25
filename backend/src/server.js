import express from "express";
import dotenv from "dotenv";
import { sql } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
import transactionRoutes from "./routes/transactionRoutes.js";

dotenv.config();

const app = express();
// middleware
app.use(rateLimiter);
app.use(express.json());
app.use("/api/transactions", transactionRoutes);

const PORT = process.env.PORT || 5001;

async function initDB() {
  try {
    await sql`CREATE TABLE IF NOT EXISTS transactions(
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL,
    title VARCHAR(255) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    category VARCHAR(255) NOT NULL,
    created_at DATE NOT NULL DEFAULT CURRENT_DATE
    )`;

    console.log("database initialize successful");
  } catch (error) {
    console.log("Error initializing DB", error);
    process.exit(1); // here 1 mean failure and 0 mean success
  }
}

initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`app is up and running at port ${PORT}`);
  });
});
