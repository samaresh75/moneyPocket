import { Alert } from "react-native";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../context/AuthContext";
import { addTransaction, deleteTransaction, getAllTransactions } from "../lib/api";
import { EMPTY } from "../utils/format";

export function useTransactions() {
  const { user } = useAuth();
  const query = useQuery({
    queryKey: ["transactions", user?.$id],
    queryFn: () => getAllTransactions(user.$id),
    enabled: !!user,
  });
  return { ...query, transactions: query.data ?? EMPTY };
}

export function useAddTransaction() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload) => addTransaction(user.$id, payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["transactions"] }),
  });
}

export function useConfirmDelete() {
  const qc = useQueryClient();
  const del = useMutation({
    mutationFn: (id) => deleteTransaction(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["transactions"] }),
  });
  return (tx) =>
    Alert.alert("Delete transaction?", `${tx.note || tx.category} • ₹${tx.amount}`, [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => del.mutate(tx.$id) },
    ]);
}
