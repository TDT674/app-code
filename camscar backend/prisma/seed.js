// prisma/seed.js

// Import Prisma and bcrypt
const { PrismaClient } = require('@prisma/client'); // talks to your database
const bcrypt = require('bcryptjs'); // hashes passwords

const prisma = new PrismaClient(); // create a new Prisma instance

// Define an async function to run the seed logic
async function main() {
  // SET YOUR SYSTEM ADMIN ACCOUNT INFO HERE
  const email = "tchanacelestin@gmail.com";      // 👈 This will be your login email
  const password = "Sido@ +237";        // 👈 This will be your login password

  // Hash the password before saving it in the database
  const hash = await bcrypt.hash(password, 10);

  // Check if a user with this email already exists
  const existing = await prisma.user.findUnique({ where: { email } });

  // If not, create the system admin user
  if (!existing) {
    await prisma.user.create({
      data: {
        email,
        password: hash,
        role: 'SYSTEM_ADMIN',  // 👈 Do NOT change this — it gives full control
        status: 'ACTIVE',      // 👈 User can login right away
      },
    });
    console.log("✅ System admin created:", email);
  } else {
    console.log("⚠️  System admin already exists.");
  }
}

// Run the main function and handle any errors
main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect(); // Disconnect from DB when done
  });
