import { databases, DB_ID, TX_COLLECTION_ID, ID, Query, Permission, Role } from "./appwrite";

const PAGE = 100;

// Fetches every transaction of the user (paginated), newest first.
export async function getAllTransactions(userId) {
  let all = [];
  let cursor = null;
  while (true) {
    const queries = [Query.equal("userId", userId), Query.orderDesc("date"), Query.limit(PAGE)];
    if (cursor) queries.push(Query.cursorAfter(cursor));
    const res = await databases.listDocuments(DB_ID, TX_COLLECTION_ID, queries);
    all = all.concat(res.documents);
    if (res.documents.length < PAGE) break;
    cursor = res.documents[res.documents.length - 1].$id;
  }
  return all;
}

export function addTransaction(userId, { type, amount, category, note, date }) {
  return databases.createDocument(
    DB_ID,
    TX_COLLECTION_ID,
    ID.unique(),
    { userId, type, amount: Number(amount), category, note: note || "", date },
    [
      Permission.read(Role.user(userId)),
      Permission.update(Role.user(userId)),
      Permission.delete(Role.user(userId)),
    ]
  );
}

export function deleteTransaction(id) {
  return databases.deleteDocument(DB_ID, TX_COLLECTION_ID, id);
}
