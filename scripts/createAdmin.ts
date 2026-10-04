import bcrypt from "bcryptjs";
import { connectDB, disconnectDB } from "../lib/server/config/db";
import { upsertSuperAdmin } from "../lib/server/models/User";

const BCRYPT_ROUNDS = 12;

async function main(): Promise<void> {
  const name = process.env.ADMIN_NAME?.trim();
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const phone = process.env.ADMIN_PHONE?.trim();

  if (!name || !email || !password) {
    throw new Error("ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD are required");
  }
  if (password.length < 12 || password.length > 72) {
    throw new Error("ADMIN_PASSWORD must be between 12 and 72 characters");
  }

  await connectDB();
  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
  const user = await upsertSuperAdmin({
    name,
    email,
    passwordHash,
    ...(phone ? { phone } : {}),
  });

  console.log(`Super admin is ready: ${user.email}`);
}

main()
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : "Failed to create super admin");
    process.exitCode = 1;
  })
  .finally(async () => {
    await disconnectDB();
  });
