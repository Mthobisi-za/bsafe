import 'react-native-url-polyfill/auto'
import { Image, StyleSheet, Platform, View, ImageBackground, Dimensions, ScrollView, Text, TouchableOpacity, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {supabase} from'../lib/supabase';




export default function SignupScreen({}) {

  const [profileImage, setProfileImage] = useState(null);

  
  // dynamic values
  const [hidden, setHidden] = useState(true);
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  // dynamic values
  const router = useRouter();
  let formStatus = ()=>{
    if(username !=='' && password !=='' && email !=='' && address !==''&& email.includes('@')){
      return true;
      }
      return false;
  }
 
  let createUser = async ()=>{
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
    });
    console.log(data);
    console.log(error);
    if(data.user !== null){
      const { data, error } = await supabase.auth.updateUser({
        data: { password, email, address, username }
      });
      if(data.user !== null){
        router.navigate('/(tabs)')
        console.log(data)
      }
    }
  }
  
  
  
  return (
   <ImageBackground style={styles.bg} source={require('../assets/images/bg2.png')} resizeMode='cover'>
      <View style={{flex:1, alignItems: 'center', justifyContent: 'center'}}>
        
          {/* <View style={{minHeight: 100}}></View> */}
          <Text style={styles.fontBig}>Welcome Onboard</Text>
          <Text style={styles.txt}>Let us connect you with your </Text>
          <Text style={styles.txt}> community</Text>
          <View style={styles.spacer}></View>
          <View style={styles.spacer}></View>
          <TextInput style={styles.input} value={username} onChangeText={setUsername} placeholder='Username' placeholderTextColor='#CABCBC'/>
          <View style={styles.spacer}></View>
          <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder='Email' placeholderTextColor='#CABCBC'/>
          <View style={styles.spacer}></View>
          <TextInput style={styles.input} value={address} onChangeText={setAddress} placeholder='Address' placeholderTextColor='#CABCBC'/>
          <View style={styles.spacer}></View>
          <View style={{display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', width :Dimensions.get('window').width - 60, backgroundColor: '#FFFFFF',borderRadius: 30,}}>
            <TextInput value={password} onChangeText={setPassword} style={{width: Dimensions.get('window').width - 60, borderRadius: 30, backgroundColor: '#FFFFFF', borderBlockColor: '#FFFFFF', height: 60, paddingLeft: 20, fontWeight: 'light'}}  placeholder='Password' placeholderTextColor='#CABCBC'  secureTextEntry={hidden}/>
            <TouchableOpacity onPress={() => setHidden(!hidden)} style={styles.toggle}>
              <Text>{hidden ? '👁️' : '🙈'}</Text>
            </TouchableOpacity>
          </View><View style={styles.spacer}></View>
          <View style={styles.spacer}></View>
          {
            formStatus() ? (<LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}  colors={['#3D8D7A', '#A3D1C6']} >
            <TouchableOpacity onPress={async()=>{await createUser()}} style={styles.btn}>
              <Text style={styles.btntxt}>Get Started</Text>
            </TouchableOpacity>
          </LinearGradient>):<View/>
          }
          
          <View style={styles.spacer}></View>
          <View style={{display:'flex', flexDirection: 'row'}}>
            <Text>Already have an account ?</Text> <TouchableOpacity onPress={()=>{router.navigate('/signin')}}><Text style={styles.link}> Sign in</Text></TouchableOpacity> 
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
  },
  uploadInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  }
  
});
