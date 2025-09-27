// prisma/seed.js
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  const email = "tchanacelestin@gmail.com";
  const password = await bcrypt.hash("Sido@ +237", 10);

  const existing = await prisma.user.findUnique({ where: { email } });
  if (!existing) {
    await prisma.user.create({
      data: {
        email,
        password,
        role: "SYSTEM_ADMIN",
      },
    });
    console.log("✅ System admin created: admin@camscar.com / admin123");
  } else {
    console.log("⚠️ System admin already exists");
  }
}

main()
  .catch((e) => console.error(e))
  .finally(async () => prisma.$disconnect());

