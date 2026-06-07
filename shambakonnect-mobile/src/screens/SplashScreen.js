import { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Colors } from "../styles/theme";

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const t = setTimeout(() => navigation.replace("Login"), 2500);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.logoCircle}><Text style={styles.logoEmoji}>🌱</Text></View>
      <Text style={styles.title}>ShambaKonnect</Text>
      <Text style={styles.subtitle}>Connecting Farmers, Buyers{"\n"}&amp; Transporters</Text>
      <View style={styles.dots}>
        <View style={[styles.dot, { animationDelay: "0s" }]} />
        <View style={[styles.dot, { animationDelay: "0.2s" }]} />
        <View style={[styles.dot, { animationDelay: "0.4s" }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.green, alignItems: "center", justifyContent: "center", gap: 8 },
  logoCircle: { width: 72, height: 72, borderRadius: 36, backgroundColor: Colors.greenLight, alignItems: "center", justifyContent: "center" },
  logoEmoji: { fontSize: 34 },
  title: { color: "#fff", fontSize: 26, fontWeight: "700", marginTop: 4 },
  subtitle: { color: Colors.greenAccent, fontSize: 13, textAlign: "center", lineHeight: 20, marginTop: 2 },
  dots: { flexDirection: "row", gap: 6, marginTop: 16 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.greenAccent, opacity: 0.6 },
});
