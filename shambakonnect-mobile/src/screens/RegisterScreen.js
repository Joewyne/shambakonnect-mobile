import { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { Colors, Spacing, Radius } from "../styles/theme";
import { Button, Input } from "../components/UI";

const ROLES = [
  { id: "farmer", label: "Farmer", emoji: "🌾" },
  { id: "buyer", label: "Buyer", emoji: "🛒" },
  { id: "transporter", label: "Transporter", emoji: "🚛" },
];

export default function RegisterScreen({ navigation }) {
  const [role, setRole] = useState("farmer");
  const [form, setForm] = useState({ name: "", phone: "", location: "", password: "" });

  const handleRegister = () => navigation.replace("MainTabs");

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: Spacing.lg, paddingTop: 60 }} keyboardShouldPersistTaps="handled">
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 16 }}>
        <Text style={{ fontSize: 24, color: Colors.green }}>←</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.sub}>I am a...</Text>
      <View style={styles.roleGroup}>
        {ROLES.map(r => (
          <TouchableOpacity key={r.id} style={[styles.roleItem, role === r.id && styles.roleSelected]} onPress={() => setRole(r.id)}>
            <View style={[styles.radioDot, role === r.id && styles.radioDotSelected]}>
              {role === r.id && <View style={styles.radioInner} />}
            </View>
            <Text style={styles.roleEmoji}>{r.emoji}</Text>
            <Text style={styles.roleLabel}>{r.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Input label="Full Name" value={form.name} onChangeText={v => setForm({ ...form, name: v })} placeholder="John Mwangi" />
      <Input label="Phone Number" value={form.phone} onChangeText={v => setForm({ ...form, phone: v })} placeholder="+254 7XX XXX XXX" keyboardType="phone-pad" />
      <Input label="Location" value={form.location} onChangeText={v => setForm({ ...form, location: v })} placeholder="e.g. Nyeri, Kiambu..." />
      <Input label="Password" value={form.password} onChangeText={v => setForm({ ...form, password: v })} placeholder="Create password" secureTextEntry />
      <Button title="Register" onPress={handleRegister} style={{ marginTop: 8 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "700", color: Colors.greenDark, marginBottom: 16 },
  sub: { fontSize: 12, color: Colors.gray600, marginBottom: 10 },
  roleGroup: { gap: 8, marginBottom: 16 },
  roleItem: { flexDirection: "row", alignItems: "center", gap: 10, padding: 10, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.gray200, backgroundColor: "#fff" },
  roleSelected: { borderColor: Colors.green, backgroundColor: Colors.greenLight },
  radioDot: { width: 14, height: 14, borderRadius: 7, borderWidth: 2, borderColor: "#aaa", alignItems: "center", justifyContent: "center" },
  radioDotSelected: { borderColor: Colors.green },
  radioInner: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: Colors.green },
  roleEmoji: { fontSize: 16 },
  roleLabel: { fontSize: 13, color: Colors.gray800 },
});
