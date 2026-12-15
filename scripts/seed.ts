import { auth } from "src/features/auth/auth";

const name = "John Doe";
const email = "test@example.com";
const password = "password123";

try {
  await auth.api.signUpEmail({ body: { name, email, password } });
  console.log(`Seeded ${name} <${email}> / ${password}`);
} catch (error) {
  console.log(`Skipped seeding ${email}:`, (error as Error).message);
}
process.exit(0);
