import { Image, StyleSheet, Platform, View, ImageBackground, Dimensions, ScrollView, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useRouter } from 'expo-router';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {supabase} from'../lib/supabase';
import { useEffect } from 'react';
import {registerForPushNotifications} from '../lib/RegiSterPush'
export default function HomeScreen() {
  const router = useRouter();
  registerForPushNotifications();



 
  
  // call unsubscribe to remove the callback
  
    useEffect(()=>{
      const { data } = supabase.auth.onAuthStateChange((event, session) => {
        console.log( session)
      
        if (event === 'INITIAL_SESSION') {
          // handle initial session
          console.log(event)
        } else if (event === 'SIGNED_IN') {
          // handle sign in event
          console.log(event)
        } else if (event === 'SIGNED_OUT') {
          // handle sign out event
          console.log(event)
        } else if (event === 'PASSWORD_RECOVERY') {
          // handle password recovery event
          console.log(event)
        } else if (event === 'TOKEN_REFRESHED') {
          // handle token refreshed event
          console.log(event)
        } else if (event === 'USER_UPDATED') {
          // handle user updated event
          console.log(event)
        }
    
        if(session !== null && session.user.id){
          router.navigate({
            pathname: '/(tabs)',
            params: {
              id: session.user.id,
              name: session.user.user_metadata.username
            },
          });
        }
      })
    },[]);
  
  return (
   <ImageBackground style={styles.bg} source={require('../assets/images/bg.png')} resizeMode='cover'>
      <View style={{flex:1, alignItems: 'center', justifyContent: 'center'}}>
        
          <Image style={{maxWidth: '90%'}} source={require('../assets/images/Help_illustrator.png')}></Image>
          <View style={styles.spacer}></View>
          <Text style={[styles.fontBig, {textAlign:'center'}]}>Get Help whenever you are in trouble</Text>
          <View style={styles.spacer}></View>
          <Text style={styles.txt}>Join the community, in ending </Text>
          <Text style={styles.txt}>crime in your area.</Text>
          <View style={styles.spacer}></View>
          <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}  colors={['#3D8D7A', '#A3D1C6']} >
             <TouchableOpacity onPress={()=>{router.navigate('/signup')}} style={styles.btn}>
              <Text style={styles.btntxt}>Get Started</Text>
            </TouchableOpacity>
          </LinearGradient>
      </View>
   </ImageBackground>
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
    minHeight:15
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
