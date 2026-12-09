import { useState } from "react";
import { Text } from "react-native";
import { Link, router } from "expo-router";
import AuthShell from "../../components/AuthShell";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { useAuth } from "../../context/AuthContext";
import { colors } from "../../theme";

export default function Register() {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async () => {
    if (!name.trim() || !email.trim() || !password) return setError("Please fill in all fields.");
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    setLoading(true);
    setError("");
    try {
      await register(name.trim(), email.trim(), password);
      // Account created (no session yet): send the user to the login page.
      router.replace({ pathname: "/login", params: { registered: "1" } });
    } catch (e) {
      setError(e?.message || "Could not create account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create account"
      subtitle="Start tracking where your money goes"
      footer={
        <Text style={{ color: colors.muted }}>
          Already have an account?{" "}
          <Link href="/login" style={{ color: colors.primary, fontWeight: "700" }}>
            Log in
          </Link>
        </Text>
      }
    >
      <Input icon="user" placeholder="Full name" value={name} onChangeText={setName} />
      <Input icon="mail" placeholder="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <Input icon="lock" placeholder="Password (min 8 characters)" secureTextEntry value={password} onChangeText={setPassword} />
      {error ? <Text style={{ color: colors.expense }}>{error}</Text> : null}
      <Button title="Sign up" onPress={onSubmit} loading={loading} />
    </AuthShell>
  );
}
