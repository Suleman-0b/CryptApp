import { FlatList, StyleSheet, View, Text } from "react-native";
import React from "react";
import TransactionsList from "../assets/Data/TransactionsList.json";
import TransactionIcon from "./TransactionIcon";

export default function TransactionComp() {
  const { TransRow } = styles;
  return (
    <FlatList
      keyExtractor={(item) => item.id.toString()}
      data={TransactionsList}
      showsHorizontalScrollIndicator={false}
      scrollEnabled={true}
      horizontal={true}
      ItemSeparatorComponent={() => <View className="h-2.5" />}
      renderItem={({ item }) => (
        <View style={TransRow}>
          <TransactionIcon
            name={item.icon}
            backgroundColor={item.backgroundColor}
          />
          <Text className="font-medium">{item.Name}</Text>
          <Text className="font-bold text-xl">{item.Amount}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  TransRow: {
    backgroundColor: "#d6d0d0",
    margin: 25,
    borderRadius: 10,
    padding: 13,
    textAlign: "right",
  },
});
