import { useState } from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { Colors, Spacing, Radius } from "../styles/theme";
import { Button, Input } from "../components/UI";

export default function LoginScreen({ navigation }) {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    // TODO: replace with supabase.auth.signIn()
    setTimeout(() => {
      setLoading(false);
      navigation.replace("MainTabs");
    }, 1000);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.header}>
        <Text style={styles.headerEmoji}>🌱</Text>
        <Text style={styles.headerTitle}>ShambaKonnect</Text>
      </View>
      <View style={styles.form}>
        <Text style={styles.formTitle}>Welcome back</Text>
        <Text style={styles.formSub}>Sign in to your account</Text>
        <Input label="Phone Number" value={phone} onChangeText={setPhone} placeholder="+254 7XX XXX XXX" keyboardType="phone-pad" />
        <Input label="Password" value={password} onChangeText={setPassword} placeholder="Enter password" secureTextEntry />
        <Button title="Login" onPress={handleLogin} loading={loading} style={{ marginTop: 8 }} />
        <TouchableOpacity onPress={() => navigation.navigate("Register")} style={styles.linkWrap}>
          <Text style={styles.link}>Create a new account</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.linkWrap}>
          <Text style={[styles.link, { color: Colors.gray400 }]}>Forgot password?</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: { flexGrow: 1 },
  header: { backgroundColor: Colors.green, padding: Spacing.xl, paddingTop: 60, flexDirection: "row", alignItems: "center", gap: 10 },
  headerEmoji: { fontSize: 22 },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "700" },
  form: { padding: Spacing.lg, paddingTop: Spacing.xl },
  formTitle: { fontSize: 22, fontWeight: "700", color: Colors.greenDark, marginBottom: 4 },
  formSub: { fontSize: 13, color: Colors.gray400, marginBottom: 20 },
  linkWrap: { alignItems: "center", marginTop: 12 },
  link: { fontSize: 13, color: Colors.green, textDecorationLine: "underline" },
});
