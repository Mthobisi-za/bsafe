import { supabase } from "./supabase";
export async function PrevNotifications() {
    const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error fetching notifications:", error);
        return [];
    }
    // console.log(data)
    return data;
}