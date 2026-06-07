import { useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { Colors, Spacing, Radius } from "../styles/theme";
import { Button, Input, Card } from "../components/UI";

// ─── PLACE ORDER ─────────────────────────────────────────────
export function PlaceOrderScreen({ route, navigation }) {
  const crop = route.params?.crop || { name: "Tomatoes", emoji: "🍅", farmer: "John Mwangi", location: "Nyeri", price: 80, unit: "KG" };
  const [qty, setQty] = useState("100");
  const subtotal = Number(qty || 0) * crop.price;
  const transport = 1200;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff" }} contentContainerStyle={{ padding: Spacing.md }}>
      <View style={styles.infoBanner}>
        <Text style={styles.infoBannerTitle}>{crop.emoji} {crop.name}</Text>
        <Text style={styles.infoBannerSub}>{crop.farmer} · {crop.location} · KES {crop.price}/{crop.unit}</Text>
      </View>
      <Input label={`Quantity Required (${crop.unit})`} value={qty} onChangeText={setQty} keyboardType="numeric" />
      <Input label="Delivery Location" placeholder="e.g. Westlands, Nairobi" />
      <Input label="Preferred Delivery Date" placeholder="DD/MM/YYYY" />
      <Card style={styles.summaryCard}>
        <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Subtotal ({qty} {crop.unit})</Text><Text style={styles.summaryVal}>KES {subtotal.toLocaleString()}</Text></View>
        <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Transport estimate</Text><Text style={styles.summaryVal}>KES {transport.toLocaleString()}</Text></View>
        <View style={[styles.summaryRow, styles.summaryTotal]}><Text style={styles.summaryTotalLabel}>Total</Text><Text style={styles.summaryTotalVal}>KES {(subtotal + transport).toLocaleString()}</Text></View>
      </Card>
      <Button title="Pay with M-Pesa" onPress={() => navigation.navigate("Mpesa")} />
    </ScrollView>
  );
}

// ─── TRANSPORT ───────────────────────────────────────────────
const DRIVERS = [
  { id: "1", name: "James Kariuki",   vehicle: "Pickup",      capacity: "2 Tons",   rating: 4.8 },
  { id: "2", name: "Samuel Njoroge",  vehicle: "3-Ton Lorry", capacity: "3 Tons",   rating: 4.2 },
  { id: "3", name: "Wycliffe Omondi", vehicle: "Pickup",      capacity: "1.5 Tons", rating: 4.9 },
];
export function TransportScreen({ navigation }) {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: Colors.gray100 }} contentContainerStyle={{ padding: Spacing.md }}>
      <Text style={styles.sectionTitle}>Available Drivers Nearby</Text>
      {DRIVERS.map(d => (
        <Card key={d.id} style={{ flexDirection: "row", gap: 10 }}>
          <View style={styles.avatar}><Text style={{ fontSize: 20 }}>👤</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.driverName}>{d.name}</Text>
            <Text style={styles.driverMeta}>{d.vehicle} · {d.capacity}</Text>
            <Text style={{ color: Colors.amber, fontSize: 12 }}>{"★".repeat(Math.floor(d.rating))} <Text style={{ color: Colors.gray400 }}>{d.rating}</Text></Text>
            <Button title="Select Driver" onPress={() => navigation.navigate("Tracking")} style={{ marginTop: 8, padding: 7 }} />
          </View>
        </Card>
      ))}
    </ScrollView>
  );
}

// ─── TRACKING ────────────────────────────────────────────────
const STEPS = [
  { label: "Order received",  status: "done" },
  { label: "Driver assigned", status: "done" },
  { label: "Picked up",       status: "done" },
  { label: "In transit",      status: "active", note: " · Est. 45 min" },
  { label: "Delivered",       status: "pending" },
];
export function TrackingScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff" }} contentContainerStyle={{ padding: Spacing.md }}>
      <View style={styles.infoBanner}>
        <Text style={{ fontSize: 10, color: Colors.gray600 }}>Order #SK-2024-0472</Text>
        <Text style={styles.infoBannerTitle}>🍅 Tomatoes · 100 KG</Text>
        <Text style={styles.infoBannerSub}>Driver: James Kariuki · KAB 324T</Text>
      </View>
      {STEPS.map((step, i) => (
        <View key={step.label} style={styles.trackStep}>
          <View style={styles.trackLine}>
            <View style={[styles.trackDot, step.status === "done" && styles.trackDotDone, step.status === "active" && styles.trackDotActive]}>
              <Text style={{ fontSize: 10, color: step.status === "done" ? "#fff" : step.status === "active" ? Colors.green : Colors.gray400 }}>
                {step.status === "done" ? "✓" : step.status === "active" ? "🚛" : "○"}
              </Text>
            </View>
            {i < STEPS.length - 1 && <View style={[styles.trackConnector, step.status === "done" && styles.trackConnectorDone]} />}
          </View>
          <Text style={[styles.trackLabel, (step.status === "done" || step.status === "active") && styles.trackLabelDone]}>
            {step.label}{step.note && <Text style={{ color: Colors.gray400, fontWeight: "400" }}>{step.note}</Text>}
          </Text>
        </View>
      ))}
      <Card style={{ marginTop: 14 }}>
        <Text style={{ fontSize: 10, color: Colors.gray400 }}>Current location</Text>
        <Text style={{ fontSize: 12, fontWeight: "600", color: Colors.gray800, marginTop: 2 }}>📍 Thika Road, approaching Ruiru</Text>
      </Card>
    </ScrollView>
  );
}

// ─── NOTIFICATIONS ───────────────────────────────────────────
const NOTIFS = [
  { id: "1", icon: "📦", title: "New Order Received",  message: "Mary Njeri ordered 100 KG of Tomatoes.", time: "2 min ago",  unread: true },
  { id: "2", icon: "💰", title: "Payment Confirmed",   message: "KES 8,000 received via M-Pesa.",         time: "15 min ago", unread: true },
  { id: "3", icon: "🚛", title: "Driver Assigned",     message: "James Kariuki accepted your request.",   time: "1 hr ago",   unread: false },
  { id: "4", icon: "⭐", title: "New Rating",          message: "Grace Wanjiku rated you 5 stars.",       time: "Yesterday",  unread: false },
];
export function NotificationsScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: Colors.gray100 }} contentContainerStyle={{ padding: Spacing.md }}>
      {NOTIFS.map(n => (
        <View key={n.id} style={[styles.notifCard, n.unread && styles.notifUnread]}>
          <View style={styles.notifIcon}><Text style={{ fontSize: 20 }}>{n.icon}</Text></View>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <Text style={[styles.notifTitle, n.unread && { fontWeight: "700" }]}>{n.title}</Text>
              {n.unread && <View style={styles.unreadDot} />}
            </View>
            <Text style={styles.notifMsg}>{n.message}</Text>
            <Text style={styles.notifTime}>{n.time}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { fontSize: 11, fontWeight: "600", color: Colors.gray600, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 },
  infoBanner: { backgroundColor: Colors.greenLight, borderRadius: Radius.md, padding: "11px 13px", marginBottom: 14, padding: 12 },
  infoBannerTitle: { fontSize: 13, fontWeight: "700", color: Colors.greenDark, marginTop: 2 },
  infoBannerSub: { fontSize: 11, color: Colors.gray600, marginTop: 1 },
  summaryCard: { marginBottom: 13 },
  summaryRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 4 },
  summaryLabel: { fontSize: 11, color: Colors.gray600 },
  summaryVal: { fontSize: 11, color: Colors.gray600 },
  summaryTotal: { borderTopWidth: 1, borderTopColor: Colors.gray200, paddingTop: 6, marginTop: 4 },
  summaryTotalLabel: { fontSize: 12, fontWeight: "700", color: Colors.greenDark },
  summaryTotalVal: { fontSize: 12, fontWeight: "700", color: Colors.green },
  avatar: { width: 42, height: 42, borderRadius: 21, backgroundColor: Colors.greenLight, alignItems: "center", justifyContent: "center" },
  driverName: { fontSize: 13, fontWeight: "600", color: Colors.gray800 },
  driverMeta: { fontSize: 11, color: Colors.gray400, marginTop: 2 },
  trackStep: { flexDirection: "row", gap: 10, alignItems: "flex-start" },
  trackLine: { alignItems: "center" },
  trackDot: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: Colors.gray200, alignItems: "center", justifyContent: "center", backgroundColor: "#fff" },
  trackDotDone: { backgroundColor: Colors.green, borderColor: Colors.green },
  trackDotActive: { backgroundColor: Colors.greenLight, borderColor: Colors.green },
  trackConnector: { width: 2, height: 28, backgroundColor: Colors.gray200, marginVertical: 2 },
  trackConnectorDone: { backgroundColor: Colors.green },
  trackLabel: { fontSize: 12, color: Colors.gray400, paddingTop: 3, marginLeft: 4 },
  trackLabelDone: { color: Colors.green, fontWeight: "600" },
  notifCard: { backgroundColor: "#fff", borderRadius: Radius.lg, padding: 11, marginBottom: 8, borderWidth: 1, borderColor: Colors.gray200, flexDirection: "row", gap: 10 },
  notifUnread: { borderColor: Colors.greenAccent },
  notifIcon: { width: 38, height: 38, borderRadius: Radius.md, backgroundColor: Colors.greenLight, alignItems: "center", justifyContent: "center" },
  notifTitle: { fontSize: 12, fontWeight: "500", color: Colors.gray800 },
  notifMsg: { fontSize: 11, color: Colors.gray600, marginTop: 2, lineHeight: 16 },
  notifTime: { fontSize: 10, color: Colors.gray400, marginTop: 3 },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.green, marginTop: 3 },
});
