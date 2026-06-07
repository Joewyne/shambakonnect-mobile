import { View, Text, TouchableOpacity, TextInput, StyleSheet, ActivityIndicator } from "react-native";
import { Colors, Radius, Spacing } from "../styles/theme";

// ─── BUTTON ──────────────────────────────────────────────────
export function Button({ title, onPress, variant = "primary", disabled, loading, style }) {
  const isPrimary = variant === "primary";
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[styles.btn, isPrimary ? styles.btnPrimary : styles.btnOutline, disabled && styles.btnDisabled, style]}
      activeOpacity={0.8}
    >
      {loading
        ? <ActivityIndicator color={isPrimary ? "#fff" : Colors.green} size="small" />
        : <Text style={[styles.btnText, !isPrimary && styles.btnOutlineText]}>{title}</Text>
      }
    </TouchableOpacity>
  );
}

// ─── INPUT ───────────────────────────────────────────────────
export function Input({ label, ...props }) {
  return (
    <View style={styles.fieldWrap}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        style={styles.input}
        placeholderTextColor={Colors.gray400}
        {...props}
      />
    </View>
  );
}

// ─── CARD ────────────────────────────────────────────────────
export function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

// ─── BADGE ───────────────────────────────────────────────────
export function Badge({ label, color = Colors.green, bg = Colors.greenLight }) {
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.badgeText, { color }]}>{label}</Text>
    </View>
  );
}

// ─── SECTION TITLE ───────────────────────────────────────────
export function SectionTitle({ children }) {
  return <Text style={styles.sectionTitle}>{children}</Text>;
}

// ─── WELCOME BANNER ──────────────────────────────────────────
export function WelcomeBanner({ name, subtitle }) {
  return (
    <View style={styles.welcomeBanner}>
      <Text style={styles.welcomeName}>{name}</Text>
      <Text style={styles.welcomeSub}>{subtitle}</Text>
    </View>
  );
}

// ─── STAT CARD ───────────────────────────────────────────────
export function StatCard({ value, label }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

// ─── QUICK ACTION CARD ───────────────────────────────────────
export function QuickCard({ icon, label, onPress }) {
  return (
    <TouchableOpacity style={styles.quickCard} onPress={onPress} activeOpacity={0.7}>
      <Text style={styles.quickIcon}>{icon}</Text>
      <Text style={styles.quickLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

// ─── STARS ───────────────────────────────────────────────────
export function Stars({ rating, size = 13 }) {
  const full = Math.round(rating);
  return (
    <Text style={{ color: Colors.amber, fontSize: size }}>
      {"★".repeat(full)}{"☆".repeat(5 - full)}
    </Text>
  );
}

// ─── LIST ITEM ───────────────────────────────────────────────
export function ListItem({ icon, title, subtitle, badge, onPress }) {
  return (
    <TouchableOpacity style={styles.listItem} onPress={onPress} activeOpacity={0.7}>
      <Text style={styles.listIcon}>{icon}</Text>
      <View style={{ flex: 1 }}>
        <Text style={styles.listTitle}>{title}</Text>
        {subtitle && <Text style={styles.listSub}>{subtitle}</Text>}
      </View>
      {badge && <Badge label={badge} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    padding: 13,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  btnPrimary: { backgroundColor: Colors.green },
  btnOutline: { backgroundColor: "transparent", borderWidth: 1.5, borderColor: Colors.green },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: "#fff", fontSize: 14, fontWeight: "600" },
  btnOutlineText: { color: Colors.green },
  fieldWrap: { marginBottom: 11 },
  label: { fontSize: 11, color: Colors.gray600, marginBottom: 4, fontWeight: "500" },
  input: {
    borderWidth: 1, borderColor: Colors.gray200,
    borderRadius: Radius.md, padding: 10,
    fontSize: 13, color: Colors.gray800, backgroundColor: "#fff",
  },
  card: {
    backgroundColor: "#fff", borderRadius: Radius.lg,
    padding: Spacing.md, borderWidth: 1, borderColor: Colors.gray200,
    marginBottom: 10,
  },
  badge: {
    paddingHorizontal: 9, paddingVertical: 2,
    borderRadius: Radius.full,
  },
  badgeText: { fontSize: 10, fontWeight: "600" },
  sectionTitle: {
    fontSize: 11, fontWeight: "600", color: Colors.gray600,
    textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8,
  },
  welcomeBanner: {
    backgroundColor: Colors.green, borderRadius: Radius.lg,
    padding: Spacing.md, marginBottom: 14,
  },
  welcomeName: { fontSize: 16, fontWeight: "700", color: "#fff" },
  welcomeSub: { fontSize: 11, color: Colors.greenAccent, marginTop: 2 },
  statCard: {
    backgroundColor: "#fff", borderRadius: Radius.md,
    padding: 11, borderWidth: 1, borderColor: Colors.gray200, flex: 1,
  },
  statValue: { fontSize: 22, fontWeight: "700", color: Colors.green },
  statLabel: { fontSize: 10, color: Colors.gray400, marginTop: 2 },
  quickCard: {
    backgroundColor: "#fff", borderRadius: Radius.md, padding: 12,
    alignItems: "center", gap: 6, borderWidth: 1, borderColor: Colors.gray200, flex: 1,
  },
  quickIcon: { fontSize: 24 },
  quickLabel: { fontSize: 11, color: Colors.gray600, textAlign: "center" },
  listItem: {
    backgroundColor: "#fff", borderRadius: Radius.md,
    padding: 10, marginBottom: 8,
    borderWidth: 1, borderColor: Colors.gray200,
    flexDirection: "row", alignItems: "center", gap: 10,
  },
  listIcon: { fontSize: 18 },
  listTitle: { fontSize: 12, fontWeight: "600", color: Colors.gray800 },
  listSub: { fontSize: 10, color: Colors.gray400, marginTop: 1 },
});
