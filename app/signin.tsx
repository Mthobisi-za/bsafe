import { Image, StyleSheet, Platform, View, ImageBackground, Dimensions, ScrollView, Text, TouchableOpacity, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import {supabase} from'../lib/supabase';

export default function SignupScreen({}) {
  const [hidden, setHidden] = useState(true);
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');


  let signinuser = async ()=>{
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });
      console.log(data);
      console.log(error);
      if (data.user !== null) {
        router.navigate('/(tabs)')
      }
    }

  return (
   <ImageBackground style={styles.bg} source={require('../assets/images/bg2.png')} resizeMode='cover'>
      <View style={{flex:1, alignItems: 'center', justifyContent: 'center'}}>
        
          {/* <View style={{minHeight: 100}}></View> */}
          <Text style={styles.fontBig}>Welcome Back</Text>
            <Image style={{width: 150, height: 150}} source={require('../assets/images/Help_illustrator.png')}></Image>
            <View style={styles.spacer}></View>
          <TextInput style={styles.input} placeholder='Email' placeholderTextColor='#CABCBC' onChangeText={setEmail}/>
          <View style={styles.spacer}></View>
         
          <View style={{display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', width :Dimensions.get('window').width - 60, backgroundColor: '#FFFFFF',borderRadius: 30,}}>
            <TextInput style={{width: Dimensions.get('window').width - 60, borderRadius: 30, backgroundColor: '#FFFFFF', borderBlockColor: '#FFFFFF', height: 60, paddingLeft: 20, fontWeight: 'light'}}  placeholder='Password' placeholderTextColor='#CABCBC'  secureTextEntry={hidden} onChangeText={setPassword}/>
            <TouchableOpacity onPress={() => setHidden(!hidden)} style={styles.toggle}>
              <Text>{hidden ? '👁️' : '🙈'}</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.spacer}></View>
          <View style={styles.spacer}></View>
          <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}  colors={['#3D8D7A', '#A3D1C6']} >
            <TouchableOpacity onPress={()=>{signinuser()}} style={styles.btn}>
              <Text style={styles.btntxt}>Login</Text>
            </TouchableOpacity>
          </LinearGradient>
          <View style={styles.spacer}></View>
          <View style={{display:'flex', flexDirection: 'row'}}>
            <Text>Don't have an account ?</Text> <TouchableOpacity onPress={()=>{ router.navigate('/signup')}}><Text style={styles.link}> Sign up</Text></TouchableOpacity> 
          </View>
          
        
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
   fontSize: 20,
   fontWeight: 'bold',
   textAlign: 'center',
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
  },
  input:{
    width: Dimensions.get('window').width - 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    borderBlockColor: '#FFFFFF',
    height: 60,
    paddingLeft: 20,
    fontWeight: 'light'
  },
  toggle: {
    padding: 8,
  },
  link:{
    color: '#3D8D7A',
    fontWeight: 'medium'
  }
});
