import React, { useState, useEffect } from "react";
import {
  ScrollView,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  View,
  Text,
} from "react-native";
import HomeCard from "../../components/HomeCard";
import TransactionComp from "../../components/TransactionComp";
import HistoryTrans from "../../components/HistoryTrans";

export default function TabOneScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container} className="flex-1">
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator animating={true} size="large" color="black" />
          <Text className="text-xl mt-3 font-medium">Loading...</Text>
        </View>
      ) : (
        <ScrollView contentInsetAdjustmentBehavior="automatic">
          <HomeCard
            card={styles.card}
            userDent="My Portfolio"
            userCash="$20,563.02"
            userInvestment="8.98% in the last 7 days"
          />
          <TransactionComp />
          <HistoryTrans />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#faf5f5",
  },
  card: {
    borderRadius: 30,
    width: "90%",
    padding: 30,
    margin: 20,
    backgroundColor: "#d6d0d0",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#faf5f5",
  },
});
