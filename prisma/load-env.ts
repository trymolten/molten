import { config } from "dotenv";

// Loads env files the way Next.js does, so the Prisma CLI and the seed use the
// same database as the app. On your machine that's development, which reads
// .env.development (the Docker stack). Production, Vercel and CI never read
// it, so a deploy can't fall back to a localhost URL. Earlier files win, and
// variables already set in the environment win over every file.
const production =
  process.env.NODE_ENV === "production" ||
  Boolean(process.env.VERCEL || process.env.CI);
const mode = production ? "production" : "development";

config({
  path: [`.env.${mode}.local`, ".env.local", `.env.${mode}`, ".env"],
  quiet: true,
});
