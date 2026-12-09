import React from "react";
import { Stack } from "expo-router";
import BackHambugger from "../../../components/BackHambugger";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Setting",
          headerShadowVisible: false,
          headerLargeTitle: true,
          headerStyle: {
            backgroundColor: "#faf5f5",
          },
        }}
      />
      <Stack.Screen
        name="notification"
        options={{
          title: "Notifications",
          headerShadowVisible: false,
          headerLargeTitle: true,
          headerStyle: {
            backgroundColor: "#faf5f5",
          },
          headerLeft: () => <BackHambugger />,
        }}
      />
      <Stack.Screen
        name="profile"
        options={{
          headerBlurEffect: "regular",
          headerTransparent: true,
          title: "Profile",
          headerShadowVisible: false,
          headerLargeTitle: true,
          headerStyle: {
            backgroundColor: "#faf5f5",
          },
          headerLeft: () => <BackHambugger />,
        }}
      />
      <Stack.Screen
        name="about"
        options={{
          title: "About",
          headerShadowVisible: false,
          headerLargeTitle: true,
          headerStyle: {
            backgroundColor: "#faf5f5",
          },
          headerLeft: () => <BackHambugger />,
        }}
      />
      <Stack.Screen
        name="privacy"
        options={{
          title: "Privacy",
          headerShadowVisible: false,
          headerLargeTitle: true,
          headerStyle: {
            backgroundColor: "#faf5f5",
          },
          headerLeft: () => <BackHambugger />,
        }}
      />
    </Stack>
  );
}
