import "react-native-url-polyfill/auto";
import { Client, Account, Databases, ID, Query, Permission, Role } from "react-native-appwrite";

export const client = new Client()
  .setEndpoint("https://sgp.cloud.appwrite.io/v1")
  .setProject("6b02dbf70011872006f8")
  .setPlatform("com.samaresh.moneypocket");

export const account = new Account(client);
export const databases = new Databases(client);

export const DB_ID = process.env.EXPO_PUBLIC_APPWRITE_DB_ID;
export const TX_COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_TX_COLLECTION_ID;

export { ID, Query, Permission, Role };