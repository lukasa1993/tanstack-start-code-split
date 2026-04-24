import { betterAuth } from "better-auth";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import { admin } from "better-auth/plugins";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "../db";
import { user } from "#/db/schema";

async function isFirstUser() {
  const row = await db.$count(user);

  return row === 0;
}

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "sqlite" }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [admin(), tanstackStartCookies()],

  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const firstUser = await isFirstUser();

          return {
            data: {
              ...user,
              role: firstUser ? "admin" : "user",
            },
          };
        },
      },
    },
  },
});
