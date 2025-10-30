import { useEffect, useState } from "react";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import * as Location from "expo-location";
import { sendNotificationToAll } from "./SendNotification";
import { supabase } from "./supabase";

// Configure foreground notification behavior
Notifications.setNotificationHandler({
    handleNotification: async() => ({
        shouldShowBanner: true, // replaces shouldShowAlert
        shouldShowList: true, // show in notification center
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});

// Ask for notification permissions
export async function registerForPushNotificationsAsync() {
    if (Device.isDevice) {
        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;

        if (existingStatus !== "granted") {
            const { status } = await Notifications.requestPermissionsAsync();
            finalStatus = status;
        }

        if (finalStatus !== "granted") {
            alert("Failed to get push token!");
            return null;
        }

        return true;
    } else {
        alert("Must use a physical device for push notifications");
        return null;
    }
}

// 🔹 Combined logic: fetch location & send as notification
export async function notifyWithLocation() {
    // Get location
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
        alert("Permission to access location was denied");
        return;
    }

    let loc = await Location.getCurrentPositionAsync({});
    const address = `Lat: ${loc.coords.latitude}, Lng: ${loc.coords.longitude}`;

    // Store in Supabase & send notification
    await supabase.from("notifications").insert([
        { title: "Help Needed!", body: "User is requesting help", address }
    ]);

    await sendNotificationToAll({
        title: "🚨 Help Needed!",
        body: address,
    });
}

export function useNotificationListener() {
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        // Foreground listener
        const subscription = Notifications.addNotificationReceivedListener(notification => {
            const data = notification.request.content;

            // Save notification in state
            setNotifications(prev => [{
                    id: notification.request.identifier,
                    title: data.title,
                    address: data.body, // or custom data
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                },
                ...prev, // newest on top
            ]);
        });

        return () => subscription.remove();
    }, []);

    return notifications;
}