import { defineConfig } from "@prisma/config";
import * as dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  datasource: {
    url: process.env.DIRECT_URL,
  },
  migrations: {
    // Aqui é onde o Prisma v7 procura o comando de seed
    seed: "tsx ./prisma/seed.ts",
  },
});
