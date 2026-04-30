import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import * as dotenv from "dotenv";

// Força o carregamento do .env
dotenv.config();

const prisma = new PrismaClient({
  datasourceUrl: process.env.DIRECT_URL,
} as any); // O 'as any' silencia o erro de tipagem apenas para o script de seed

async function main() {
  const hashedPassword = await bcrypt.hash("AdemirDev2026", 10);

  const user = await prisma.user.upsert({
    where: { email: "ademirfolster2@gmail.com" },
    update: {},
    create: {
      email: "ademirfolster2@gmail.com",
      name: "Ademir Folster Eli",
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  console.log("✅ Usuário administrador criado:", user.email);
}

main()
  .catch((e) => {
    console.error("❌ Erro no seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
