// src/screens/main/HomeScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Platform,
  Linking,
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import * as Location from 'expo-location';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, TYPOGRAPHY, SHADOWS, BORDER_RADIUS } from '../../theme';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';

// Default location: Abuja, Nigeria (Federal Secretariat area)
const DEFAULT_LOCATION = {
  latitude: 9.0765,
  longitude: 7.3986,
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};

const HomeScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [location, setLocation] = useState(null);
  const [mapRegion, setMapRegion] = useState(DEFAULT_LOCATION);
  const [loading, setLoading] = useState(true);
  const [locationPermission, setLocationPermission] = useState(false);

  useEffect(() => {
    requestLocationPermission();
  }, []);

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status === 'granted') {
        setLocationPermission(true);
        getCurrentLocation();
      } else {
        Alert.alert(
          'Location Permission',
          'Please enable location services to use Qonvoy',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Settings',
              onPress: () => {
                if (Platform.OS === 'ios') {
                  Linking.openURL('app-settings:');
                } else {
                  Linking.openSettings();
                }
              },
            },
          ]
        );
        setLoading(false);
      }
    } catch (error) {
      console.error('Error requesting location permission:', error);
      setLoading(false);
    }
  };

  const getCurrentLocation = async () => {
    try {
      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const { latitude, longitude } = currentLocation.coords;
      
      setLocation({ latitude, longitude });
      setMapRegion({
        latitude,
        longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    } catch (error) {
      console.error('Error getting location:', error);
      Alert.alert(
        'Location Error',
        'Could not get your location. Showing default location.',
      );
    } finally {
      setLoading(false);
    }
  };

  const centerOnUser = () => {
    if (location) {
      setMapRegion({
        ...location,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    } else {
      getCurrentLocation();
    }
  };

  /**
   * Navigate to booking flow
   */
  const handleBookRide = () => {
    if (!location) {
      Alert.alert(
        'Location Required',
        'Please enable location services to book a ride.',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Enable',
            onPress: requestLocationPermission,
          },
        ]
      );
      return;
    }

    navigation.navigate('BookRide', {
      currentLocation: location,
    });
  };

  /**
   * Quick action: Navigate to saved work location
   */
  const handleWorkLocation = () => {
    // TODO: Implement saved locations feature
    Alert.alert(
      'Coming Soon',
      'Saved locations feature will be available soon! You can save your frequently visited places for quick access.',
    );
  };

  /**
   * Quick action: Navigate to saved home location
   */
  const handleHomeLocation = () => {
    // TODO: Implement saved locations feature
    Alert.alert(
      'Coming Soon',
      'Saved locations feature will be available soon! You can save your frequently visited places for quick access.',
    );
  };

  /**
   * Quick action: View saved locations
   */
  const handleSavedLocations = () => {
    // TODO: Implement saved locations feature
    Alert.alert(
      'Coming Soon',
      'You can save your favorite locations here for quick booking.',
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Map View */}
      <MapView
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        region={mapRegion}
        showsUserLocation={locationPermission}
        showsMyLocationButton={false}
        onRegionChangeComplete={setMapRegion}
        customMapStyle={DARK_MAP_STYLE}
      >
        {location && (
          <Marker
            coordinate={location}
            title="Your Location"
            description="You are here"
          />
        )}
      </MapView>

      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>
              Hello, {user?.name || 'Guest'}!
            </Text>
            <Text style={styles.motto}>Move like a CEO</Text>
          </View>
          
          <TouchableOpacity 
            style={styles.walletButton}
            onPress={() => navigation.navigate('ProfileTab')}
          >
            <Text style={styles.walletText}>
              ₦{user?.wallet?.balance?.toLocaleString() || 0}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Center on Location Button */}
      <TouchableOpacity 
        style={styles.locationButton} 
        onPress={centerOnUser}
      >
        <Text style={styles.locationButtonText}>📍</Text>
      </TouchableOpacity>

      {/* Bottom Booking Card */}
      <View style={styles.bottomCard}>
        <Text style={styles.cardTitle}>Where to?</Text>
        <Text style={styles.cardSubtitle}>
          Choose your destination and service type
        </Text>
        
        <Button
          title="Book a Ride"
          onPress={handleBookRide}
          variant="primary"
          style={styles.bookButton}
        />

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.quickAction}
            onPress={handleWorkLocation}
          >
            <Text style={styles.quickActionIcon}>🏢</Text>
            <Text style={styles.quickActionText}>Work</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.quickAction}
            onPress={handleHomeLocation}
          >
            <Text style={styles.quickActionIcon}>🏠</Text>
            <Text style={styles.quickActionText}>Home</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.quickAction}
            onPress={handleSavedLocations}
          >
            <Text style={styles.quickActionIcon}>⭐</Text>
            <Text style={styles.quickActionText}>Saved</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

// Dark map style for professional look (optional)
const DARK_MAP_STYLE = [
  {
    elementType: 'geometry',
    stylers: [{ color: '#1a1a1a' }],
  },
  {
    elementType: 'labels.text.fill',
    stylers: [{ color: '#8C8C8C' }],
  },
  {
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#0B0B0B' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#2A2A2A' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#0B0B0B' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#0d1642' }],
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingTop: SPACING.md,
    paddingHorizontal: SPACING.lg,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.charcoal,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    ...SHADOWS.medium,
  },
  greeting: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.white,
  },
  motto: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.gold,
    marginTop: 2,
  },
  walletButton: {
    backgroundColor: COLORS.gold,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
  },
  walletText: {
    color: COLORS.black,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontSize: TYPOGRAPHY.sizes.md,
  },
  locationButton: {
    position: 'absolute',
    right: SPACING.lg,
    top: 120,
    backgroundColor: COLORS.charcoal,
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  locationButtonText: {
    fontSize: 24,
  },
  bottomCard: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.charcoal,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    padding: SPACING.lg,
    paddingBottom: Platform.OS === 'ios' ? SPACING.xl : SPACING.lg,
    ...SHADOWS.large,
  },
  cardTitle: {
    fontSize: TYPOGRAPHY.sizes.xl,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.white,
    marginBottom: SPACING.xs,
  },
  cardSubtitle: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.gray,
    marginBottom: SPACING.lg,
  },
  bookButton: {
    marginBottom: SPACING.md,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  quickAction: {
    alignItems: 'center',
  },
  quickActionIcon: {
    fontSize: 32,
    marginBottom: SPACING.xs,
  },
  quickActionText: {
    fontSize: TYPOGRAPHY.sizes.xs,
    color: COLORS.gray,
  },
});

export default HomeScreen;