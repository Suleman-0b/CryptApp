import { View } from "react-native";
import React from "react";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import Foundation from "@expo/vector-icons/Foundation";
export type TransactionIconProps = {
  name:
    | typeof Foundation.defaultProps
    | typeof MaterialCommunityIcons.defaultProps;
  backgroundColor: string;
};

const TransactionIcon = ({ name, backgroundColor }: TransactionIconProps) => {
  const IconComponent = name.startsWith("ion-")
    ? Foundation
    : MaterialCommunityIcons;

  return (
    <View
      style={{
        backgroundColor,
        borderRadius: 5,
        padding: 7,
        alignItems: "flex-start",
      }}
    >
      <IconComponent name={name} size={29} color="#edebeb" />
    </View>
  );
};

export default TransactionIcon;
