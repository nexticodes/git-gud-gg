import type { DefaultSession } from "next-auth";

// Add the user id (populated in the session callback) to the session type.
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
    } & DefaultSession["user"];
  }
}
