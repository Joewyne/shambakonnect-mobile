import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { Colors, Spacing, Radius } from "../styles/theme";
import { Button, Card } from "../components/UI";

export default function CropDetailScreen({ route, navigation }) {
  const crop = route.params?.crop || { name: "Tomatoes", emoji: "🍅", farmer: "John Mwangi", location: "Nyeri", quantity: 500, unit: "KG", price: 80, description: "Fresh tomatoes from certified farm." };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={[styles.cropHero, { backgroundColor: "#c8e6c9" }]}>
        <Text style={{ fontSize: 56 }}>{crop.emoji}</Text>
      </View>
      <Text style={styles.cropName}>{crop.name}</Text>
      <Card style={styles.infoCard}>
        <View style={styles.infoGrid}>
          {[["Farmer", crop.farmer], ["Location", crop.location], ["Available", `${crop.quantity} ${crop.unit}`], ["Price", `KES ${crop.price}/${crop.unit}`]].map(([k, v]) => (
            <View key={k} style={styles.infoItem}>
              <Text style={styles.infoLabel}>{k}</Text>
              <Text style={[styles.infoValue, k === "Price" && { color: Colors.green }]}>{v}</Text>
            </View>
          ))}
        </View>
      </Card>
      <Text style={styles.desc}>{crop.description}</Text>
      <Button title="Order Now" onPress={() => navigation.navigate("PlaceOrder", { crop })} />
      <Button title="Request Transport" variant="outline" onPress={() => navigation.navigate("Transport")} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: { padding: Spacing.md },
  cropHero: { width: "100%", height: 120, borderRadius: Radius.lg, alignItems: "center", justifyContent: "center", marginBottom: 12 },
  cropName: { fontSize: 22, fontWeight: "700", color: Colors.greenDark, marginBottom: 10 },
  infoCard: { marginBottom: 12 },
  infoGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  infoItem: { width: "45%" },
  infoLabel: { fontSize: 10, color: Colors.gray400, marginBottom: 2 },
  infoValue: { fontSize: 13, fontWeight: "600", color: Colors.gray800 },
  desc: { fontSize: 12, color: Colors.gray600, lineHeight: 18, marginBottom: 14 },
});
