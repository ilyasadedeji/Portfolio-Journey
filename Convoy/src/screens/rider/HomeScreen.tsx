// src/screens/rider/HomeScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import Icon from 'react-native-vector-icons/Ionicons';
import * as Location from 'expo-location';
import { Screen, Button, Card } from '../../components';
import { Colors, Typography, Spacing, Config, BorderRadius } from '../../constants';
import { useAppSelector, useAppDispatch } from '../../store';
import { setCurrentLocation, setPickupLocation } from '../../store/slices/locationSlice';
import { RideType } from '../../types';

const { width, height } = Dimensions.get('window');

export const HomeScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { currentLocation, pickupLocation } = useAppSelector((state) => state.location);
  const [selectedRideType, setSelectedRideType] = useState<RideType>(RideType.STANDARD);
  const [showRideOptions, setShowRideOptions] = useState(false);

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    try {
      // Request permission
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Location permission is required');
        return;
      }

      // Get current position
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const coords = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };

      dispatch(setCurrentLocation(coords));
      dispatch(setPickupLocation(coords));
    } catch (error) {
      console.error(error);
      Alert.alert('Location Error', 'Unable to get your current location');
    }
  };

  const handleBookRide = () => {
    setShowRideOptions(true);
  };

  const handleSelectRideType = (type: RideType) => {
    setSelectedRideType(type);
    // Navigate to booking screen with selected type
    // navigation.navigate('BookRide', { rideType: type });
  };

  return (
    <Screen withPadding={false} backgroundColor={Colors.white}>
      <View style={styles.container}>
        {/* Map */}
        <MapView
          provider={PROVIDER_GOOGLE}
          style={styles.map}
          initialRegion={Config.INITIAL_REGION}
          region={
            currentLocation
              ? {
                  latitude: currentLocation.latitude,
                  longitude: currentLocation.longitude,
                  latitudeDelta: 0.0922,
                  longitudeDelta: 0.0421,
                }
              : undefined
          }
          showsUserLocation
          showsMyLocationButton={false}
        >
          {pickupLocation && (
            <Marker
              coordinate={pickupLocation}
              title="Pickup Location"
              pinColor={Colors.primary}
            />
          )}
        </MapView>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.greeting}>
            <Text style={styles.greetingText}>
              Good {getGreeting()}, {user?.firstName}
            </Text>
            <Text style={styles.subGreeting}>Where are you going?</Text>
          </View>
          <TouchableOpacity style={styles.menuButton}>
            <Icon name="menu" size={28} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        {/* My Location Button */}
        <TouchableOpacity
          style={styles.myLocationButton}
          onPress={getCurrentLocation}
        >
          <Icon name="locate" size={24} color={Colors.primary} />
        </TouchableOpacity>

        {/* Bottom Sheet - Ride Options */}
        {!showRideOptions ? (
          <View style={styles.bottomSheet}>
            <TouchableOpacity style={styles.searchBar}>
              <Icon name="search" size={20} color={Colors.gray400} />
              <Text style={styles.searchPlaceholder}>
                Where would you like to go?
              </Text>
            </TouchableOpacity>

            <View style={styles.quickActions}>
              <TouchableOpacity style={styles.quickAction}>
                <View style={styles.quickActionIcon}>
                  <Icon name="briefcase" size={20} color={Colors.primary} />
                </View>
                <Text style={styles.quickActionText}>Work</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.quickAction}>
                <View style={styles.quickActionIcon}>
                  <Icon name="home" size={20} color={Colors.primary} />
                </View>
                <Text style={styles.quickActionText}>Home</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.quickAction}>
                <View style={styles.quickActionIcon}>
                  <Icon name="time" size={20} color={Colors.primary} />
                </View>
                <Text style={styles.quickActionText}>Schedule</Text>
              </TouchableOpacity>
            </View>

            <Button
              title="Book a Ride"
              onPress={handleBookRide}
              variant="primary"
              fullWidth
            />
          </View>
        ) : (
          <View style={styles.bottomSheet}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Select Service</Text>
              <TouchableOpacity onPress={() => setShowRideOptions(false)}>
                <Icon name="close" size={24} color={Colors.gray600} />
              </TouchableOpacity>
            </View>

            {/* Standard Convoy */}
            <TouchableOpacity
              style={[
                styles.rideOption,
                selectedRideType === RideType.STANDARD && styles.selectedRideOption,
              ]}
              onPress={() => handleSelectRideType(RideType.STANDARD)}
            >
              <View style={styles.rideOptionLeft}>
                <Icon name="car" size={32} color={Colors.primary} />
                <View style={styles.rideOptionInfo}>
                  <Text style={styles.rideOptionName}>Standard Convoy</Text>
                  <Text style={styles.rideOptionDesc}>
                    Comfortable sedans • 4 seats
                  </Text>
                  <Text style={styles.rideOptionTime}>2 mins away</Text>
                </View>
              </View>
              <Text style={styles.rideOptionPrice}>₦{Config.BASE_FARE.standard}</Text>
            </TouchableOpacity>

            {/* CEO Convoy */}
            <TouchableOpacity
              style={[
                styles.rideOption,
                styles.ceoRideOption,
                selectedRideType === RideType.CEO && styles.selectedCeoRideOption,
              ]}
              onPress={() => handleSelectRideType(RideType.CEO)}
            >
              <View style={styles.rideOptionLeft}>
                <Icon name="car-sport" size={32} color={Colors.gold} />
                <View style={styles.rideOptionInfo}>
                  <View style={styles.ceoHeader}>
                    <Text style={styles.ceoRideOptionName}>CEO Convoy</Text>
                    <View style={styles.ceoBadge}>
                      <Icon name="star" size={12} color={Colors.gold} />
                      <Text style={styles.ceoBadgeText}>PREMIUM</Text>
                    </View>
                  </View>
                  <Text style={styles.rideOptionDesc}>
                    Luxury vehicles • Executive service
                  </Text>
                  <Text style={styles.rideOptionTime}>3 mins away</Text>
                </View>
              </View>
              <Text style={[styles.rideOptionPrice, styles.ceoPrice]}>
                ₦{Config.BASE_FARE.ceo}
              </Text>
            </TouchableOpacity>

            <Button
              title="Confirm Booking"
              onPress={() => {
                // Navigate to confirm booking screen
                Alert.alert('Success', 'Booking confirmed!');
              }}
              variant={selectedRideType === RideType.CEO ? 'ceo' : 'primary'}
              fullWidth
              style={{ marginTop: Spacing.md }}
            />
          </View>
        )}
      </View>
    </Screen>
  );
};

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Morning';
  if (hour < 17) return 'Afternoon';
  return 'Evening';
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width,
    height: height * 0.6,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    paddingTop: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
  },
  greeting: {
    flex: 1,
  },
  greetingText: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
  },
  subGreeting: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  menuButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  myLocationButton: {
    position: 'absolute',
    right: Spacing.md,
    top: height * 0.5,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    borderTopLeftRadius: BorderRadius['2xl'],
    borderTopRightRadius: BorderRadius['2xl'],
    padding: Spacing.lg,
    paddingBottom: Spacing.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.gray100,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
  },
  searchPlaceholder: {
    marginLeft: Spacing.sm,
    fontSize: Typography.fontSize.base,
    color: Colors.gray400,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: Spacing.xl,
  },
  quickAction: {
    alignItems: 'center',
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  quickActionText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  sheetTitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
  },
  rideOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    borderWidth: 2,
    borderColor: Colors.border,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
  },
  selectedRideOption: {
    borderColor: Colors.primary,
    backgroundColor: Colors.gray50,
  },
  ceoRideOption: {
    borderColor: Colors.goldLight,
    backgroundColor: Colors.gray50,
  },
  selectedCeoRideOption: {
    borderColor: Colors.gold,
    backgroundColor: '#FFF9E6',
  },
  rideOptionLeft: {
    flexDirection: 'row',
    flex: 1,
  },
  rideOptionInfo: {
    marginLeft: Spacing.md,
    flex: 1,
  },
  rideOptionName: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.primary,
  },
  ceoRideOptionName: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
  },
  ceoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  ceoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.goldLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 6,
  },
  ceoBadgeText: {
    fontSize: 10,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.gold,
    marginLeft: 2,
  },
  rideOptionDesc: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  rideOptionTime: {
    fontSize: Typography.fontSize.xs,
    color: Colors.secondary,
    marginTop: 4,
  },
  rideOptionPrice: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
  },
  ceoPrice: {
    color: Colors.gold,
  },
});