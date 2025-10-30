import { Image, StyleSheet, Platform, View, ImageBackground, Dimensions, ScrollView, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams } from 'expo-router';
import { supabase } from '../../lib/supabase';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import NotificationsHeader from '@/components/Notification';
import { NotificationCard } from '@/components/NotificationCard';
import {
    registerForPushNotificationsAsync,
  notifyWithLocation,
  useNotificationListener
} from "../../lib/notifications";
import {PrevNotifications} from '../../lib/PrevNotifications'


export default function HomeScreen() {
  const notifications = useNotificationListener();
  const { name, id } = useLocalSearchParams();
  const [profileImage, setProfileImage] = useState('');
  const [uploading, setUploading] = useState(false);
   const [notificationsNew, setNotificationsNew] = useState<Notification[]>([]);
  PrevNotifications()
  console.log(name);
  console.log(id);


  const pickImageAndUpload = async () => {

    const checkImageExists = async () => {
      if (!id) return false;

      const filePath = `${id}.png`; // adjust if you use a different folder or naming
      const { data, error } = await supabase.storage.from('profile').createSignedUrl(filePath, 60);

      if (data?.signedUrl) {
      setProfileImage(data.signedUrl); 
      return data.signedUrl
      } else {
        setProfileImage('');
        return false
      }
      
    };
    if(await checkImageExists() === false){
try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1,
      });

      if (!result.canceled) {
        const imageUri = result.assets[0].uri;

        setUploading(true);

        // Upload to Supabase Storage
        const fileName = `${id}.jpg`;

        const response = await fetch(imageUri);
        // const blob = await response.blob();
        const arrayBuffer = await response.arrayBuffer(); // ✅ works in RN
        const uint8Array = new Uint8Array(arrayBuffer);

        const { data, error } = await supabase
          .storage
          .from('profile') // make sure you have this storage bucket
          .upload(fileName, uint8Array, {
            cacheControl: '3600',
            upsert: false,
          });

        if (error) {
          console.error('Upload error:', error);
          setUploading(false);
          return;
        }

        // Get the public URL
        const { data: publicUrlData } = supabase
          .storage
          .from('profile')
          .getPublicUrl(fileName);

        const publicUrl = publicUrlData.publicUrl;
        setProfileImage(publicUrl);

        // Update user metadata
        const { data: updateData, error: updateError } = await supabase.auth.updateUser({
          data: {
            profile_image: publicUrl,
          },
        });

        if (updateError) {
          console.error('Metadata update error:', updateError);
        }

        console.log('Profile image uploaded:', publicUrl);
      }
    } catch (e) {
      console.error('Image picking error:', e);
    } finally {
      setUploading(false);
    }
    }else{
      return await checkImageExists();
    }
    
  };
  useEffect(()=>{
    const checkImageExists = async () => {
      if (!id) return false;

      const { data: publicUrlData } = supabase
      .storage
      .from('profile')
      .getPublicUrl(`${id}.jpg`);

    const publicUrl = publicUrlData.publicUrl;
    setProfileImage(publicUrl);
    console.log(publicUrl)
      
    };
     checkImageExists();
     registerForPushNotificationsAsync();

     const fetchNotifications = async () => {
      const data = await PrevNotifications();
      setNotificationsNew(data as Notification[]);
    };

    fetchNotifications();
  }, [profileImage])


  return (
    <ScrollView style={{backgroundColor: '#E3E3E3'}}>

    
   <ImageBackground style={{width: Dimensions.get('window').width,height: Dimensions.get('window').height/2, display: 'flex', flexDirection: 'column', justifyContent:'center', alignItems: 'center'}} source={require('../../assets/images/bgd.png')} resizeMode='cover'>
      
   {profileImage !== '' ? (
          <Image style={{width:100, height: 100, borderRadius: 50}} source={{ uri: profileImage }} />
        ) : (
          <TouchableOpacity onPress={pickImageAndUpload} style={{backgroundColor: '#A3D1C6',display: 'flex', flexDirection: 'column', justifyContent:'center', alignItems: 'center', padding:20, borderRadius: 100}}>
            <Image style={{width:100, height: 100}} source={require('../../assets/images/upload.png')} />
            <Text style={{fontWeight: 'light'}}>{uploading ? 'Uploading...' : 'Upload Pic'}</Text>
          </TouchableOpacity>
        )}
      <View style={{minHeight: 10}}></View>
      <Text>Welcome {name}</Text>
      <View style={{minHeight: 10}}></View>
      <View style={{minHeight: 20}}>
          <TouchableOpacity onPress={() => notifyWithLocation()} style={{backgroundColor: '#3D8D7A', display: 'flex', flexDirection: 'column', justifyContent:'center', alignItems: 'center', padding:20, borderRadius: 100, width: Dimensions.get('window').width - 40}}>
            <Text style={{color: '#FFFFFF', fontWeight: 'light', fontSize: 20}}>HELP</Text>
          </TouchableOpacity>
      </View>
   </ImageBackground>
   <View style={{flex:1, alignItems: 'center', justifyContent: 'center'}}>
   <NotificationsHeader notificationCount={0} />
    <View style={{minHeight: 10}}></View>
    <ScrollView style={{width: Dimensions.get('window').width - 20}}>
      {notifications.map((n) => (
        <NotificationCard
          key={n.id}
          title={n.title}
          address={n.address}
          time={n.time}
          onPress={() => console.log("Clicked:", n.title)}
        />
      ))}
      { notificationsNew.map((n) => (
        <NotificationCard
          key={n.id}
          title={n.title}
          address={n.address}
          time={n.time}
          onPress={() => console.log("Clicked:", n.title)}
        />
      ))}
      
      {/* <NotificationCard 
        title="Mthobisi Needs Your Help!"
        address="51 sinthumule street, Meadowlands"
        time="09:55"
        onPress={() => console.log('Notification clicked')}
      /> */}
      
      
    </ScrollView>
        
        
          {/* <LinearGradient  colors={['#3D8D7A', '#A3D1C6']} >
             <TouchableOpacity style={styles.btn}>
              <Text style={styles.btntxt}>Get started</Text>
            </TouchableOpacity>
          </LinearGradient> */}
         
      </View>
   </ScrollView>
  );
}

const styles = StyleSheet.create({
  bg: {
   width: Dimensions.get('window').width,
   height: Dimensions.get('window').height
  },
  fontBig: {
   fontSize: 20
  },
  spacer:{
    minHeight:10
  },
  txt:{
    fontSize:16, 
    textAlign:'center'
  },
  btn:{
    width: 'auto',
    height: 50,
    paddingRight: 50,
    paddingLeft: 50,
    display: 'flex',
    justifyContent: 'center'
  },
  btntxt:{
      color: '#FFFFFF',
      fontSize: 20
  }
});
