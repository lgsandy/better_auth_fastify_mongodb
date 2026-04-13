import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/better_auth_app";
export const client = new MongoClient(uri);
export const db = client.db();
