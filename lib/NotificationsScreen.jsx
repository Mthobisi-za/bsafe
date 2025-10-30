import React from "react";
import { ScrollView, View } from "react-native";
import { useNotificationListener } from "../lib/notifications";
import NotificationCard from "../components/NotificationCard";
import * as Location from "expo-location";

export default function NotificationsScreen() {
  const notifications = useNotificationListener();

  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      {notifications.map((n) => (
        <NotificationCard
          key={n.id}
          title={n.title}
          address={n.address}
          time={n.time}
          onPress={() => console.log("Clicked:", n.title)}
        />
      ))}
    </ScrollView>
  );
}
