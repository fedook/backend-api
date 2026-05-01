import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  // Prisma 7 requires the URL to be explicitly defined here for migrations
  datasource: {
    url: process.env.DATABASE_URL,
  },
});