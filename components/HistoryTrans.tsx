import { StyleSheet, Text, View } from "react-native";
import React from "react";
import TransactionHistory from "../assets/Data/TransactionHistory.json";

export default function HistoryTrans() {
  return (
    <View style={styles.wrapper}>
      <View className="justify-between flex-row mx-3 p-3 items-center">
        <Text className="font-bold text-3xl">Transactions</Text>
        <Text className="underline" style={styles.under}>
          See All
        </Text>
      </View>
      <View style={styles.list}>
        {TransactionHistory.map((item) => {
          const isIncoming = item.price.trim().startsWith("+");
          return (
            <View key={item.id} style={styles.Transaction} className="mx-3">
              <View className="justify-between flex-row mb-1">
                <Text className="font-bold text-base">{item.productName}</Text>
                <Text
                  className="font-bold text-base"
                  style={{ color: isIncoming ? "#15803D" : "#1F2937" }}
                >
                  {item.price}
                </Text>
              </View>
              <View className="justify-between flex-row">
                <Text className="text-gray-600">{item.status}</Text>
                <View className="flex-row">
                  <Text className="text-gray-600">
                    {item.Date} at {item.Time}
                  </Text>
                </View>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingBottom: 24,
  },
  list: {
    gap: 10,
  },
  Transaction: {
    backgroundColor: "#d6d0d0",
    borderRadius: 12,
    padding: 18,
  },
  under: {
    textDecorationLine: "underline",
  },
});
