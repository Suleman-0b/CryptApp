import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

const HOLDINGS = [
  { id: "btc", name: "Bitcoin", symbol: "BTC", amount: "0.215 BTC", value: "$13,420.50", change: "+3.42%" },
  { id: "eth", name: "Ethereum", symbol: "ETH", amount: "1.85 ETH", value: "$4,812.10", change: "+1.89%" },
  { id: "sol", name: "Solana", symbol: "SOL", amount: "12.4 SOL", value: "$1,680.42", change: "-0.74%" },
  { id: "usdt", name: "Tether", symbol: "USDT", amount: "650.00 USDT", value: "$650.00", change: "+0.01%" },
];

const ACTIONS = [
  { id: "deposit", label: "Deposit", icon: "arrow-down-outline" as const },
  { id: "withdraw", label: "Withdraw", icon: "arrow-up-outline" as const },
  { id: "swap", label: "Swap", icon: "swap-horizontal-outline" as const },
];

export default function WalletScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text className="text-3xl font-bold mb-4">Wallet</Text>

        <View style={styles.balanceCard}>
          <Text className="text-base text-gray-700 font-medium">
            Total Balance
          </Text>
          <Text className="text-4xl font-bold mt-1">$20,563.02</Text>
          <Text className="text-sm font-semibold mt-1" style={{ color: "#15803D" }}>
            +$1,694.12 (8.98%) this week
          </Text>
        </View>

        <View style={styles.actionsRow}>
          {ACTIONS.map((action) => (
            <TouchableOpacity key={action.id} style={styles.actionButton}>
              <Ionicons name={action.icon} size={22} color="#1a1818" />
              <Text className="font-semibold mt-1">{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text className="text-xl font-bold mt-6 mb-3">Assets</Text>
        <View style={styles.assetsList}>
          {HOLDINGS.map((asset) => {
            const isPositive = asset.change.startsWith("+");
            return (
              <View key={asset.id} style={styles.assetRow}>
                <View>
                  <Text className="font-bold text-base">{asset.name}</Text>
                  <Text className="text-gray-600 text-sm">{asset.amount}</Text>
                </View>
                <View style={{ alignItems: "flex-end" }}>
                  <Text className="font-bold text-base">{asset.value}</Text>
                  <Text
                    className="text-sm font-medium"
                    style={{ color: isPositive ? "#15803D" : "#DC2626" }}
                  >
                    {asset.change}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#faf5f5",
  },
  content: {
    padding: 20,
    paddingBottom: 32,
  },
  balanceCard: {
    backgroundColor: "#d6d0d0",
    borderRadius: 24,
    padding: 24,
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    elevation: 2,
  },
  assetsList: {
    gap: 10,
  },
  assetRow: {
    backgroundColor: "#d6d0d0",
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});

