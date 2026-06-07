import { View, ScrollView, StyleSheet } from "react-native";
import { Colors, Spacing } from "../styles/theme";
import { WelcomeBanner, SectionTitle, QuickCard, StatCard } from "../components/UI";

const ACTIONS = [
  { icon: "➕", label: "Post Crop",     screen: "PostCrop" },
  { icon: "📋", label: "My Listings",   screen: "Marketplace" },
  { icon: "📦", label: "Orders",        screen: "PlaceOrder" },
  { icon: "🚛", label: "Transport",     screen: "Transport" },
  { icon: "🔔", label: "Notifications", screen: "Notifications" },
  { icon: "⭐", label: "My Ratings",    screen: "Ratings" },
];

const STATS = [
  { value: "12",      label: "Total Listings" },
  { value: "4",       label: "Active Orders" },
  { value: "2",       label: "Pending Deliveries" },
  { value: "KES 48K", label: "Revenue" },
];

export default function FarmerDashboard({ navigation }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <WelcomeBanner name="Good morning, John! 👋" subtitle="Farmer · Nyeri County" />
      <SectionTitle>Quick Actions</SectionTitle>
      <View style={styles.grid}>
        {ACTIONS.map(a => (
          <View key={a.label} style={styles.gridItem}>
            <QuickCard icon={a.icon} label={a.label} onPress={() => navigation.navigate(a.screen)} />
          </View>
        ))}
      </View>
      <SectionTitle>Statistics</SectionTitle>
      <View style={styles.statGrid}>
        {STATS.map(s => (
          <View key={s.label} style={styles.statItem}>
            <StatCard value={s.value} label={s.label} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.gray100 },
  content: { padding: Spacing.md, paddingTop: Spacing.lg },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 14 },
  gridItem: { width: "48%" },
  statGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  statItem: { width: "48%" },
});
