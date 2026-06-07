import { useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { Colors, Spacing, Radius } from "../styles/theme";
import { Button, Input, Card } from "../components/UI";

const STEPS = ["Details", "Confirm", "Processing", "Complete"];

export default function MpesaScreen({ navigation }) {
  const [step, setStep] = useState(0);
  const [phone, setPhone] = useState("0712 345 678");
  const amount = 9200;

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
      setTimeout(() => setStep(3), 2000);
    } else if (step < 3) {
      setStep(step + 1);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff" }} contentContainerStyle={{ padding: Spacing.md }}>
      {/* Progress */}
      <View style={styles.progress}>
        {STEPS.map((s, i) => (
          <View key={s} style={{ flex: 1, alignItems: "center" }}>
            <View style={[styles.stepCircle, i <= step && styles.stepCircleActive]}>
              <Text style={[styles.stepNum, i <= step && { color: "#fff" }]}>{i < step ? "✓" : i + 1}</Text>
            </View>
            <Text style={[styles.stepLabel, i <= step && { color: Colors.green }]}>{s}</Text>
            {i < STEPS.length - 1 && <View style={[styles.stepLine, i < step && styles.stepLineActive]} />}
          </View>
        ))}
      </View>

      {/* Order summary */}
      <View style={styles.orderSummary}>
        <Text style={styles.orderRef}>Order #SK-2024-0472</Text>
        <Text style={styles.orderTitle}>🍅 Tomatoes · 100 KG</Text>
        <View style={styles.orderAmountRow}>
          <Text style={styles.orderAmountLabel}>Total Amount</Text>
          <Text style={styles.orderAmount}>KES {amount.toLocaleString()}</Text>
        </View>
      </View>

      {/* Step 0 */}
      {step === 0 && (
        <View>
          <View style={styles.mpesaHeader}>
            <View style={styles.mpesaLogo}><Text style={{ fontSize: 22 }}>📱</Text></View>
            <View>
              <Text style={styles.mpesaTitle}>M-PESA</Text>
              <Text style={styles.mpesaSub}>Safaricom · Secure Payment</Text>
            </View>
          </View>
          <Input label="M-Pesa Phone Number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
          <Text style={styles.hint}>A push notification will be sent to <Text style={{ fontWeight: "600" }}>{phone}</Text> to confirm payment of <Text style={{ color: Colors.green, fontWeight: "600" }}>KES {amount.toLocaleString()}</Text>.</Text>
          <Button title="Send M-Pesa Request" onPress={handleNext} />
        </View>
      )}

      {/* Step 1 */}
      {step === 1 && (
        <View>
          <Card>
            {[["Recipient", "ShambaKonnect Ltd"], ["Account Ref", "SK-2024-0472"], ["Phone", phone], ["Amount", `KES ${amount.toLocaleString()}`]].map(([k, v]) => (
              <View key={k} style={styles.confirmRow}>
                <Text style={styles.confirmLabel}>{k}</Text>
                <Text style={styles.confirmVal}>{v}</Text>
              </View>
            ))}
          </Card>
          <Text style={styles.hint}>Check your phone for the M-Pesa PIN prompt then tap confirm.</Text>
          <Button title="Confirm Payment" onPress={handleNext} />
        </View>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <View style={styles.centerBlock}>
          <Text style={{ fontSize: 52, marginBottom: 14 }}>⏳</Text>
          <Text style={styles.processingTitle}>Processing Payment</Text>
          <Text style={styles.processingDesc}>Waiting for M-Pesa confirmation...</Text>
        </View>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <View style={styles.centerBlock}>
          <View style={styles.successCircle}><Text style={{ fontSize: 36 }}>✅</Text></View>
          <Text style={styles.successTitle}>Payment Successful!</Text>
          <Text style={styles.successDesc}>Your order has been confirmed and the farmer notified.</Text>
          <Card style={{ width: "100%", marginTop: 16 }}>
            <Text style={styles.confirmLabel}>Transaction ID</Text>
            <Text style={[styles.confirmVal, { color: Colors.greenDark, fontSize: 14 }]}>QHG4K2P8WX</Text>
            <View style={[styles.confirmRow, { marginTop: 8 }]}>
              <Text style={styles.confirmLabel}>Amount Paid</Text>
              <Text style={[styles.confirmVal, { color: Colors.green }]}>KES {amount.toLocaleString()}</Text>
            </View>
          </Card>
          <Button title="Track My Order" onPress={() => navigation.navigate("Tracking")} style={{ marginTop: 16, width: "100%" }} />
          <Button title="Back to Dashboard" variant="outline" onPress={() => navigation.navigate("MainTabs")} style={{ width: "100%" }} />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  progress: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  stepCircle: { width: 26, height: 26, borderRadius: 13, backgroundColor: Colors.gray200, alignItems: "center", justifyContent: "center" },
  stepCircleActive: { backgroundColor: Colors.green },
  stepNum: { fontSize: 11, fontWeight: "700", color: Colors.gray400 },
  stepLabel: { fontSize: 9, color: Colors.gray400, marginTop: 3, textAlign: "center" },
  stepLine: { position: "absolute", top: 13, right: -"50%", width: "100%", height: 2, backgroundColor: Colors.gray200, zIndex: -1 },
  stepLineActive: { backgroundColor: Colors.green },
  orderSummary: { backgroundColor: Colors.greenLight, borderRadius: Radius.md, padding: 12, marginBottom: 16 },
  orderRef: { fontSize: 10, color: Colors.gray600 },
  orderTitle: { fontSize: 13, fontWeight: "700", color: Colors.greenDark, marginTop: 2 },
  orderAmountRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 8 },
  orderAmountLabel: { fontSize: 11, color: Colors.gray600 },
  orderAmount: { fontSize: 16, fontWeight: "700", color: Colors.green },
  mpesaHeader: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 16 },
  mpesaLogo: { width: 44, height: 44, backgroundColor: "#00A651", borderRadius: Radius.md, alignItems: "center", justifyContent: "center" },
  mpesaTitle: { fontSize: 14, fontWeight: "700", color: "#00A651" },
  mpesaSub: { fontSize: 10, color: Colors.gray400 },
  hint: { fontSize: 11, color: Colors.gray500, marginBottom: 14, lineHeight: 17 },
  confirmRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 5 },
  confirmLabel: { fontSize: 11, color: Colors.gray400 },
  confirmVal: { fontSize: 12, fontWeight: "600", color: Colors.gray800 },
  centerBlock: { alignItems: "center", paddingVertical: 30 },
  processingTitle: { fontSize: 16, fontWeight: "700", color: Colors.greenDark },
  processingDesc: { fontSize: 12, color: Colors.gray400, marginTop: 6 },
  successCircle: { width: 72, height: 72, borderRadius: 36, backgroundColor: Colors.greenLight, alignItems: "center", justifyContent: "center", marginBottom: 12 },
  successTitle: { fontSize: 20, fontWeight: "700", color: Colors.greenDark },
  successDesc: { fontSize: 12, color: Colors.gray400, marginTop: 6, textAlign: "center" },
});
