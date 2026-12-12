import React from "react";
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";

const games = [
  { title: "Slots", subtitle: "Reel game collection" },
  { title: "Blackjack", subtitle: "Classic table game" },
  { title: "Roulette", subtitle: "Wheel game collection" },
  { title: "Video poker", subtitle: "Poker variants" },
];

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#090a0e" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View style={styles.logo}><Text style={styles.logoText}>LV</Text></View>
          <Text style={styles.brand}>LUCKY<Text style={styles.gold}>VAULT</Text></Text>
          <Text style={styles.preview}>MI PREVIEW</Text>
        </View>
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>THE CASINO EXPERIENCE, REIMAGINED</Text>
          <Text style={styles.title}>Every moment.{"\n"}<Text style={styles.gold}>More possibility.</Text></Text>
          <Text style={styles.body}>A premium casino platform foundation designed around transparency, security, and player protection.</Text>
        </View>
        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>Michigan launch: regulatory approval required</Text>
          <Text style={styles.noticeBody}>Real-money deposits, wagering, and withdrawals are disabled. Launch requires an eligible Michigan casino operator partner, applicable MGCB licenses and approvals, certified games, and approved geolocation. Ohio is blocked.</Text>
        </View>
        <Text style={styles.sectionTitle}>GAME COLLECTION</Text>
        {games.map((game, index) => (
          <View style={styles.game} key={game.title}>
            <Text style={styles.number}>0{index + 1}</Text>
            <View style={styles.gameCopy}>
              <Text style={styles.gameTitle}>{game.title}</Text>
              <Text style={styles.gameSubtitle}>{game.subtitle}</Text>
            </View>
            <Text style={styles.status}>IN DEVELOPMENT</Text>
          </View>
        ))}
        <Text style={styles.footer}>LUCKYVAULT CASINO · MICHIGAN PREVIEW{"\n"}Not accepting wagers or deposits.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#090a0e" },
  container: { padding: 22, paddingBottom: 44 },
  header: { flexDirection: "row", alignItems: "center", borderBottomWidth: 1, borderBottomColor: "#252630", paddingBottom: 18 },
  logo: { width: 36, height: 36, borderWidth: 1, borderColor: "#d8b66b", alignItems: "center", justifyContent: "center", marginRight: 10 },
  logoText: { color: "#d8b66b", fontSize: 14, fontWeight: "700" },
  brand: { color: "#f5f2eb", fontWeight: "800", letterSpacing: 2, fontSize: 14 },
  gold: { color: "#d8b66b" },
  preview: { color: "#91c9a8", borderWidth: 1, borderColor: "#385343", padding: 7, fontSize: 9, marginLeft: "auto", letterSpacing: 1 },
  hero: { paddingTop: 54, paddingBottom: 34 },
  eyebrow: { color: "#d8b66b", letterSpacing: 1.5, fontSize: 10, fontWeight: "700" },
  title: { color: "#f5f2eb", fontSize: 43, lineHeight: 49, fontWeight: "700", marginTop: 20 },
  body: { color: "#a5a7b0", fontSize: 14, lineHeight: 23, marginTop: 18 },
  notice: { borderWidth: 1, borderColor: "#6e5a32", backgroundColor: "#17150f", padding: 16 },
  noticeTitle: { color: "#e6c77e", fontWeight: "700", fontSize: 13 },
  noticeBody: { color: "#b8b4a8", fontSize: 12, lineHeight: 19, marginTop: 7 },
  sectionTitle: { color: "#d8b66b", fontWeight: "700", letterSpacing: 2, fontSize: 10, marginTop: 42, marginBottom: 14 },
  game: { backgroundColor: "#14161d", borderWidth: 1, borderColor: "#292b34", padding: 16, marginBottom: 10, flexDirection: "row", alignItems: "center" },
  number: { color: "#d8b66b", fontSize: 11, marginRight: 15 },
  gameCopy: { flex: 1 },
  gameTitle: { color: "#f5f2eb", fontSize: 17, fontWeight: "600" },
  gameSubtitle: { color: "#9699a2", fontSize: 11, marginTop: 4 },
  status: { color: "#91c9a8", fontSize: 8, letterSpacing: 1 },
  footer: { color: "#777b85", fontSize: 9, lineHeight: 17, letterSpacing: 1, marginTop: 35, textAlign: "center" }
});
