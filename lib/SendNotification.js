import * as Notifications from "expo-notifications";
import Constants from "expo-constants";
import { supabase } from "./supabase";
export async function sendNotificationToAll({ title, body }) {
    // Fetch tokens from Supabase
    const { data: tokens, error } = await supabase.from("device_tokens").select("token");

    if (error) {
        console.error("Error fetching tokens:", error);
        return;
    }

    // Send notification to each token
    const messages = tokens.map((t) => ({
        to: t.token,
        sound: "default",
        title,
        body,
    }));

    await fetch("https://exp.host/--/api/v2/push/send", {
        method: "POST",
        headers: {
            Accept: "application/json",
            "Accept-encoding": "gzip, deflate",
            "Content-Type": "application/json",
        },
        body: JSON.stringify(messages),
    });
}