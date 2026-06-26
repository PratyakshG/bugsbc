import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { client } from "../db";
// import { MongoClient } from "mongodb";

// const client = new MongoClient(process.env.MONGODB_URI!);
const db = client.db("bugsbc");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
});
