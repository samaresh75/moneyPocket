import { useState } from "react";
import { Text } from "react-native";
import { Link, useLocalSearchParams } from "expo-router";
import AuthShell from "../../components/AuthShell";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { useAuth } from "../../context/AuthContext";
import { colors } from "../../theme";

export default function Login() {
  const { login } = useAuth();
  const { registered } = useLocalSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async () => {
    if (!email.trim() || !password) return setError("Enter your email and password.");
    setLoading(true);
    setError("");
    try {
      await login(email.trim(), password);
    } catch (e) {
      setError(e?.message || "Login failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to continue tracking your expenses"
      footer={
        <Text style={{ color: colors.muted }}>
          New here?{" "}
          <Link href="/register" style={{ color: colors.primary, fontWeight: "700" }}>
            Create an account
          </Link>
        </Text>
      }
    >
      {registered ? (
        <Text style={{ color: colors.income, fontWeight: "600" }}>Account created. Please log in.</Text>
      ) : null}
      <Input icon="mail" placeholder="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <Input icon="lock" placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      {error ? <Text style={{ color: colors.expense }}>{error}</Text> : null}
      <Button title="Log in" onPress={onSubmit} loading={loading} />
    </AuthShell>
  );
}