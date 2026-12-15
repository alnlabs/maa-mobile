import { StyleSheet, Text, View } from "react-native";
import { LABEL_DEFAULTS } from "@society/contract";

const SOCIETY = "RV Uddiipta";

export default function HomePreview() {
  return (
    <View style={styles.root}>
      <Text style={styles.society}>{SOCIETY}</Text>
      <Text style={styles.eyebrow}>Resident</Text>
      <Text style={styles.title}>{LABEL_DEFAULTS.nav_home}</Text>
      <View style={styles.attention}>
        <Text style={styles.attentionLabel}>Attention</Text>
        <Text style={styles.muted}>No pending visitor approvals yet.</Text>
      </View>
      <View style={styles.row}>
        {[
          LABEL_DEFAULTS.action_add_visitor,
          LABEL_DEFAULTS.action_raise_request,
          LABEL_DEFAULTS.nav_notices,
          LABEL_DEFAULTS.nav_dues,
        ].map((label) => (
          <View key={label} style={styles.tile}>
            <Text style={styles.tileText}>{label}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.powered}>Powered by MAA Community · ALN Labs</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, padding: 20, backgroundColor: "#f8fafc", gap: 12 },
  society: { fontSize: 20, fontWeight: "700", color: "#0f172a", marginTop: 36 },
  eyebrow: { fontSize: 12, color: "#64748b", fontWeight: "600" },
  title: { fontSize: 28, fontWeight: "700", color: "#0f172a" },
  attention: {
    backgroundColor: "rgba(5,150,105,0.1)",
    borderRadius: 16,
    padding: 16,
    gap: 6,
  },
  attentionLabel: { fontSize: 12, fontWeight: "700", color: "#047857" },
  muted: { fontSize: 14, color: "#475569" },
  row: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  tile: {
    width: "47%",
    minHeight: 88,
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(15,23,42,0.12)",
    padding: 14,
    justifyContent: "flex-end",
  },
  tileText: { fontWeight: "700", color: "#0f172a" },
  powered: { marginTop: "auto", fontSize: 12, color: "#94a3b8", textAlign: "center" },
});
