import { useState } from "react";
import { View, Text, FlatList, TextInput, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { Colors, Spacing, Radius } from "../styles/theme";
import { CROPS, CATEGORIES } from "../utils/data";

function CropCard({ crop, onPress }) {
  return (
    <TouchableOpacity style={styles.cropCard} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.cropImg, { backgroundColor: crop.id === "1" ? "#c8e6c9" : crop.id === "2" ? "#fff9c4" : "#f9fbe7" }]}>
        <Text style={{ fontSize: 30 }}>{crop.emoji}</Text>
      </View>
      <Text style={styles.cropName}>{crop.name}</Text>
      <Text style={styles.cropMeta}>👤 {crop.farmer}  📍 {crop.location}</Text>
      <View style={styles.cropRow}>
        <View>
          <Text style={styles.cropPrice}>KES {crop.price}/{crop.unit}</Text>
          <Text style={styles.cropQty}>{crop.quantity} {crop.unit} available</Text>
        </View>
        <TouchableOpacity style={styles.viewBtn} onPress={onPress}>
          <Text style={styles.viewBtnText}>View</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

export default function MarketplaceScreen({ navigation }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = CROPS.filter(c => {
    const matchCat = category === "All" || c.category === category;
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <View style={styles.container}>
      {/* Search bar */}
      <View style={styles.searchBar}>
        <Text>🔍</Text>
        <TextInput style={styles.searchInput} placeholder="Search crops..." value={search} onChangeText={setSearch} placeholderTextColor={Colors.gray400} />
      </View>
      {/* Filter chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips} contentContainerStyle={{ gap: 6, paddingHorizontal: Spacing.md }}>
        {CATEGORIES.map(c => (
          <TouchableOpacity key={c} style={[styles.chip, category === c && styles.chipActive]} onPress={() => setCategory(c)}>
            <Text style={[styles.chipText, category === c && styles.chipTextActive]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      {/* Crop list */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: Spacing.md, gap: 10 }}
        renderItem={({ item }) => (
          <CropCard crop={item} onPress={() => navigation.navigate("CropDetail", { crop: item })} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.gray100 },
  searchBar: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: Radius.full, margin: Spacing.md, marginBottom: 8, paddingHorizontal: 12, paddingVertical: 8, gap: 8, borderWidth: 1, borderColor: Colors.gray200 },
  searchInput: { flex: 1, fontSize: 13, color: Colors.gray800 },
  chips: { marginBottom: 4 },
  chip: { paddingHorizontal: 14, paddingVertical: 5, borderRadius: Radius.full, borderWidth: 1, borderColor: Colors.gray200, backgroundColor: "#fff" },
  chipActive: { backgroundColor: Colors.green, borderColor: Colors.green },
  chipText: { fontSize: 11, fontWeight: "500", color: Colors.gray600 },
  chipTextActive: { color: "#fff" },
  cropCard: { backgroundColor: "#fff", borderRadius: Radius.lg, padding: 12, borderWidth: 1, borderColor: Colors.gray200 },
  cropImg: { width: "100%", height: 70, borderRadius: Radius.md, marginBottom: 8, alignItems: "center", justifyContent: "center" },
  cropName: { fontSize: 14, fontWeight: "600", color: Colors.gray800 },
  cropMeta: { fontSize: 11, color: Colors.gray400, marginTop: 2 },
  cropRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 6 },
  cropPrice: { fontSize: 13, fontWeight: "600", color: Colors.green },
  cropQty: { fontSize: 10, color: Colors.gray400 },
  viewBtn: { backgroundColor: Colors.green, paddingHorizontal: 13, paddingVertical: 6, borderRadius: Radius.sm },
  viewBtnText: { color: "#fff", fontSize: 11, fontWeight: "600" },
});
