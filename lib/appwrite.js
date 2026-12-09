import "react-native-url-polyfill/auto";
import { Client, Account, Databases, ID, Query, Permission, Role } from "react-native-appwrite";

export const client = new Client()
  .setEndpoint("https://sgp.cloud.appwrite.io/v1")
  .setProject("6b02dbf70011872006f8")
  .setPlatform("com.samaresh.moneypocket");

export const account = new Account(client);
export const databases = new Databases(client);

export const DB_ID = "6b03ca63001388d77007";
export const TX_COLLECTION_ID = "6b03cae80038e00a1e61";

export { ID, Query, Permission, Role };