import * as ImagePicker from 'expo-image-picker';

// 📸 Pick an image from gallery
export async function pickImageFromLibrary() {
    const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1,
        base64: true,
    });

    if (!result.canceled) {
        return result.assets[0];
    }

    return null;
}