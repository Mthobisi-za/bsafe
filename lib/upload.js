import { decode } from 'base64-arraybuffer';
import { supabase } from './supabase';

// 📤 Upload profile image to Supabase Storage
export async function uploadProfileImage(image, userId) {
    const base64WithoutPrefix = image.base64;
    const filePath = `${userId}/profile.jpg`; // use only JPG
    const { data, error } = await supabase
        .storage
        .from('profile') // your bucket name
        .upload(filePath, decode(base64WithoutPrefix), {
            contentType: 'image/jpeg',
            upsert: true, // replace if already exists
        });

    return { data, error };
}