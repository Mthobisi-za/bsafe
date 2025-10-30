import * as Notifications from "expo-notifications";
import Constants from "expo-constants";
import { supabase } from "./supabase";
import { Alert, Platform } from 'react-native';

export async function registerForPushNotifications() {
    let token;

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
    }

    if (finalStatus !== "granted") {
        if (Platform.OS == 'web') {
            Alert.alert("Permission denied", "Cannot get push notifications token");
        } else {
            alert("Failed to get push token!");
        }
        console.log(Platform.OS)
        return;
    }

    // Get Expo push token
    token = (await Notifications.getExpoPushTokenAsync({
        projectId: Constants.expoConfig.extra.eas.projectId, // required for EAS projects
    })).data;

    console.log("Expo Push Token:", token);

    // Save token to Supabase (if not already stored)
    const { error } = await supabase.from("device_tokens").upsert({ token }, { onConflict: "token" });

    if (error) console.error("Error saving token:", error);

    return token;
}