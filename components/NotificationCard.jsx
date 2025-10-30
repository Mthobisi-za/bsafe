import React, {useState} from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { WebView } from 'react-native-webview';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';

export const NotificationCard = ({ title, address, time, onPress }) => {
  const [hidden, setHidden] = useState(true);
    const router = useRouter();
    // console.log(address.split(','))
    function onPress() {
      router.navigate({ 
        pathname: '/webviewurl',
        params: {
          lat: (address.split(',')[0]).replace('Lat: ', ''),
          long: (address.split(',')[1]).replace('Lng: ', ''),
        },
      });
    }
  return (
    <View>
      <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>{title}</Text>
        <Image source={require('../assets/images/Up-Left.png')} style={styles.arrowIcon} />
      </View>

      <View style={styles.bodyRow}>
        <Image source={require('../assets/images/location.png')} style={styles.locationIcon} />
        <View style={{ flex: 1 }}>
          <Text style={styles.address}>{address}</Text>
        </View>
        <Text style={styles.time}>{time}</Text>
      </View>
    </TouchableOpacity>
    
    </View>
    
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    color: '#333',
    fontWeight: '600',
    flex: 1,
    flexWrap: 'wrap',
  },
  arrowIcon: {
    width: 14,
    height: 14,
    tintColor: '#90C8C0',
    marginLeft: 8,
  },
  bodyRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    width: 20,
    height: 20,
    tintColor: '#EB5757',
    marginRight: 8,
  },
  address: {
    fontSize: 14,
    color: '#666',
    flexShrink: 1,
  },
  time: {
    fontSize: 12,
    color: '#999',
    marginLeft: 12,
  },
});
