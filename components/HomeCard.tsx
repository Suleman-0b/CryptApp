import { Text, View } from "react-native";
import React from "react";
import { Card } from "react-native-ui-lib";
import AntDesign from "@expo/vector-icons/AntDesign";
import PropTypes from "prop-types";

export default function HomeCard(props) {
  const { card, userDent, userCash, userInvestment } = props;
  return (
    <View>
      <Card style={card} onPress={() => console.log("pressed")}>
        <Text className="text-xl font-bold">{userDent}</Text>
        <Text className="p-1 font-bold text-4xl">{userCash}</Text>
        <View className=" justify-around flex-row">
          <AntDesign name="caretup" size={10} color="black" />
          <Text className="font-bold text-xl">{userInvestment}</Text>
        </View>
      </Card>
    </View>
  );
}
HomeCard.propTypes = {
  card: PropTypes.object.isRequired,
  userDent: PropTypes.string.isRequired,
  userCash: PropTypes.string.isRequired,
  userInvestment: PropTypes.string.isRequired,
};
