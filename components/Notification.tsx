import { View, Text, StyleSheet, Image } from 'react-native';

export default function NotificationsHeader({ notificationCount }: { notificationCount: number }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notifications</Text>

      <View style={styles.iconContainer}>
        <Image
          source={require('../assets/images/bell.png')} // Replace with your bell icon
          style={styles.bellIcon}
        />
        {notificationCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{notificationCount}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#E3E3E3',
    padding: 10,
    gap: 10
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  iconContainer: {
    position: 'relative',
  },
  bellIcon: {
    width: 24,
    height: 24,
    tintColor: '#3D8D7A', // Optional: to match your color theme
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: 'red',
    borderRadius: 50,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
});
