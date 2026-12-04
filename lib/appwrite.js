import "react-native-url-polyfill/auto";
import { Client, Account, Databases, ID, Query, Permission, Role } from "react-native-appwrite";

const client = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT || "https://cloud.appwrite.io/v1")
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID)
  .setPlatform(process.env.EXPO_PUBLIC_APPWRITE_PLATFORM); 

export const account = new Account(client);
export const databases = new Databases(client);

export const DB_ID = process.env.EXPO_PUBLIC_APPWRITE_DB_ID;
export const TX_COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_TX_COLLECTION_ID;

export { ID, Query, Permission, Role };
