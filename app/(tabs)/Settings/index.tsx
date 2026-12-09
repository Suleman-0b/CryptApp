import { StyleSheet, TouchableOpacity, Text, View, ScrollView } from "react-native";
import React from "react";
import Boxicon from "../../../components/BoxIcon";
import Ionicons from "@expo/vector-icons/Ionicons";
import accountdata from "../../../assets/Data/accountdata.json";
import { Link } from "expo-router";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

export default function Settings() {
  return (
    <View style={styles.container}>
      <ScrollView contentInsetAdjustmentBehavior="automatic">
        <View style={styles.iconContainer}>
          <FontAwesome6 name="user-large" size={88} color="black" />
          <Text className="pt-3 font-bold text-xl">Suleman Bababudan</Text>
          <Text className="font-medium text-base text-gray-600">Expert</Text>
        </View>
        <View style={styles.listContent}>
          {accountdata.map((item) => (
            <Link key={item.id} href={item.path as never} asChild>
              <TouchableOpacity style={styles.optionContainer}>
                <View style={styles.row}>
                  <View style={styles.rowLeft}>
                    <Boxicon
                      name={item.icon}
                      backgroundColor={item.backgroundColor}
                    />
                    <Text className="text-base font-medium ml-2">
                      {item.settingdata}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#374151" />
                </View>
              </TouchableOpacity>
            </Link>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#faf5f5",
  },
  optionContainer: {
    backgroundColor: "#fff",
    padding: 12,
    marginBottom: 12,
    marginHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    elevation: 2,
    borderRadius: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  listContent: {
    paddingVertical: 16,
  },
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 28,
    paddingBottom: 12,
  },
});