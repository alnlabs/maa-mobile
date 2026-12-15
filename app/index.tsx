import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { LABEL_DEFAULTS } from "@society/contract";

export default function WelcomeScreen() {
  return (
    <View style={styles.root}>
      <Text style={styles.product}>MAA Community</Text>
      <Text style={styles.full}>My Apartment Association</Text>
      <Text style={styles.body}>
        After you join a society, that society’s name leads the app. MAA Community stays in the background.
      </Text>
      <Link href="/home" style={styles.link}>
        Preview {LABEL_DEFAULTS.nav_home}
      </Link>
      <Text style={styles.credit}>Developed by ALN Labs</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    backgroundColor: "#f8fafc",
    gap: 10,
  },
  product: { fontSize: 28, fontWeight: "700", color: "#0f172a" },
  full: { fontSize: 15, color: "#475569" },
  body: { fontSize: 16, color: "#475569", lineHeight: 24, marginTop: 8 },
  link: {
    marginTop: 20,
    alignSelf: "flex-start",
    backgroundColor: "#059669",
    color: "#fff",
    fontWeight: "700",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 999,
    overflow: "hidden",
  },
  credit: { marginTop: 28, fontSize: 12, color: "#94a3b8" },
});
