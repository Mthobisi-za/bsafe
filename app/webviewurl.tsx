import React, {useState} from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions, Platform } from 'react-native';
import { WebView } from 'react-native-webview';
import Constants from 'expo-constants';
import { useRouter, useLocalSearchParams } from 'expo-router';

function CustomMap (){
  const { lat, long } = useLocalSearchParams();
   const mapUrl = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link 
          rel="stylesheet" 
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" 
        />
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
        <style>
          html, body, #map { height: 100%; margin: 0; padding: 0; }
        </style>
      </head>
      <body>
        <div id="map"></div>
        <script>
          const map = L.map('map').setView([${lat}, ${long}], 14);
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
          }).addTo(map);
          L.marker([${lat}, ${long}]).addTo(map);
        </script>
      </body>
    </html>
  `;
  return ( <iframe
          srcDoc={mapUrl}
          style={{
            width: '100%',
            height: '100%',
            border: 'none',
          }}
          allowFullScreen
          loading="lazy"
        />)
}


export default function WebViewUrl  ()  {
  const { lat, long } = useLocalSearchParams();
  // console.log(lat, long);
//   const [hidden, setHidden] = useState(true);
  return (
    <View style={{flex:1}}>
      {
        Platform.OS === 'web'? (<CustomMap/>):(<WebView
        style={{width: Dimensions.get('window').width, height: Dimensions.get('window').height, flex:1}}
        source={{ uri: `https://maps.google.com/?q=${lat},${long}` }}
      />)
      }
      
    </View>
    
  );
};