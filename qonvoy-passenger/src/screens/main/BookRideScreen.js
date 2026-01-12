// src/screens/main/BookRideScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS } from '../../theme';
import Button from '../../components/common/Button';
import ServiceTierCard from '../../components/ride/ServiceTierCard';
import { getDistanceMatrix } from '../../services/api/maps';
import { calculateFare, formatCurrency } from '../../config/pricing';
import { createRide } from '../../services/api/rides';
import { useAuth } from '../../context/AuthContext';

const BookRideScreen = ({ route, navigation }) => {
  const { user } = useAuth();
  const [pickup, setPickup] = useState(route.params?.pickup || null);
  const [destination, setDestination] = useState(route.params?.destination || null);
  const [selectedService, setSelectedService] = useState('STANDARD');
  const [fares, setFares] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    if (route.params?.pickup) setPickup(route.params.pickup);
    if (route.params?.destination) setDestination(route.params.destination);
  }, [route.params]);

  useEffect(() => {
    if (pickup && destination) {
      calculateRoute();
    }
  }, [pickup, destination]);

  const calculateRoute = async () => {
    setLoading(true);
    
    try {
      const result = await getDistanceMatrix(
        pickup.coordinates,
        destination.coordinates
      );

      if (result.success) {
        setRouteInfo(result);
        
        const standardFare = calculateFare(
          parseFloat(result.distance.km),
          result.duration.minutes,
          'STANDARD'
        );
        
        const premiumFare = calculateFare(
          parseFloat(result.distance.km),
          result.duration.minutes,
          'PREMIUM'
        );
        
        setFares({
          STANDARD: standardFare,
          PREMIUM: premiumFare,
        });
      } else {
        Alert.alert('Error', 'Could not calculate route. Please try again.');
      }
    } catch (error) {
      console.error('Route calculation error:', error);
      Alert.alert('Error', 'Failed to calculate route.');
    } finally {
      setLoading(false);
    }
  };

  const handleBookRide = async () => {
    if (!pickup || !destination) {
      Alert.alert('Missing Information', 'Please select pickup and destination locations.');
      return;
    }

    if (!fares) {
      Alert.alert('Error', 'Fare calculation in progress. Please wait.');
      return;
    }

    setBooking(true);

    try {
      const rideData = {
        pickup: {
          address: pickup.address,
          name: pickup.name,
          coordinates: pickup.coordinates,
        },
        destination: {
          address: destination.address,
          name: destination.name,
          coordinates: destination.coordinates,
        },
        serviceType: selectedService,
        fare: fares[selectedService],
        distance: routeInfo.distance,
        duration: routeInfo.duration,
        paymentMethod: 'card',
        preferences: {},
      };

      const result = await createRide(rideData);

      if (result.success) {
        Alert.alert(
          'Ride Booked!',
          'Finding a driver for you...',
          [
            {
              text: 'OK',
              onPress: () => {
                navigation.navigate('RideRequest', {
                  rideId: result.rideId,
                  ride: result.ride,
                });
              },
            },
          ]
        );
      } else {
        Alert.alert('Booking Failed', result.error);
      }
    } catch (error) {
      console.error('Booking error:', error);
      Alert.alert('Error', 'Failed to book ride. Please try again.');
    } finally {
      setBooking(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Book a Ride</Text>
        </View>

        <View style={styles.section}>
          <TouchableOpacity
            style={styles.locationCard}
            onPress={() =>
              navigation.navigate('SearchLocation', {
                locationType: 'pickup',
                currentLocation: null,
              })
            }
          >
            <Text style={styles.locationIcon}>📍</Text>
            <View style={styles.locationInfo}>
              <Text style={styles.locationLabel}>Pickup Location</Text>
              <Text style={styles.locationText} numberOfLines={1}>
                {pickup?.address || 'Select pickup location'}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.locationCard}
            onPress={() =>
              navigation.navigate('SearchLocation', {
                locationType: 'destination',
                currentLocation: pickup?.coordinates,
              })
            }
          >
            <Text style={styles.locationIcon}>🎯</Text>
            <View style={styles.locationInfo}>
              <Text style={styles.locationLabel}>Destination</Text>
              <Text style={styles.locationText} numberOfLines={1}>
                {destination?.address || 'Where to?'}
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {routeInfo && (
          <View style={styles.routeInfo}>
            <View style={styles.routeItem}>
              <Text style={styles.routeLabel}>Distance</Text>
              <Text style={styles.routeValue}>{routeInfo.distance.text}</Text>
            </View>
            <View style={styles.routeItem}>
              <Text style={styles.routeLabel}>Est. Time</Text>
              <Text style={styles.routeValue}>{routeInfo.duration.text}</Text>
            </View>
          </View>
        )}

        {fares && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Choose Service</Text>
            
            <ServiceTierCard
              serviceType="STANDARD"
              fare={fares.STANDARD}
              selected={selectedService}
              onPress={setSelectedService}
            />
            
            <ServiceTierCard
              serviceType="PREMIUM"
              fare={fares.PREMIUM}
              selected={selectedService}
              onPress={setSelectedService}
            />
          </View>
        )}

        {fares && (
          <View style={styles.fareBreakdown}>
            <Text style={styles.sectionTitle}>Fare Breakdown</Text>
            <View style={styles.fareRow}>
              <Text style={styles.fareLabel}>Base Fare</Text>
              <Text style={styles.fareValue}>
                {formatCurrency(fares[selectedService].baseFare)}
              </Text>
            </View>
            <View style={styles.fareRow}>
              <Text style={styles.fareLabel}>
                Distance ({fares[selectedService].distanceKm} km)
              </Text>
              <Text style={styles.fareValue}>
                {formatCurrency(fares[selectedService].distanceFare)}
              </Text>
            </View>
            <View style={styles.fareRow}>
              <Text style={styles.fareLabel}>Booking Fee</Text>
              <Text style={styles.fareValue}>
                {formatCurrency(fares[selectedService].bookingFee)}
              </Text>
            </View>
            <View style={[styles.fareRow, styles.fareTotal]}>
              <Text style={styles.fareTotalLabel}>Total</Text>
              <Text style={styles.fareTotalValue}>
                {formatCurrency(fares[selectedService].total)}
              </Text>
            </View>
          </View>
        )}

        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={COLORS.gold} />
            <Text style={styles.loadingText}>Calculating route...</Text>
          </View>
        )}
      </ScrollView>

      {fares && (
        <View style={styles.footer}>
          <Button
            title={booking ? 'Booking...' : `Book ${selectedService === 'PREMIUM' ? 'CEO' : ''} Ride`}
            onPress={handleBookRide}
            loading={booking}
            disabled={!pickup || !destination || loading}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backText: {
    fontSize: TYPOGRAPHY.sizes.md,
    color: COLORS.gold,
    fontWeight: TYPOGRAPHY.weights.semibold,
    marginRight: SPACING.md,
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.sizes.xl,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.white,
  },
  section: {
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.white,
    marginBottom: SPACING.md,
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.charcoal,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  locationIcon: {
    fontSize: 24,
    marginRight: SPACING.md,
  },
  locationInfo: {
    flex: 1,
  },
  locationLabel: {
    fontSize: TYPOGRAPHY.sizes.xs,
    color: COLORS.gray,
    marginBottom: 4,
  },
  locationText: {
    fontSize: TYPOGRAPHY.sizes.md,
    color: COLORS.white,
  },
  routeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: COLORS.charcoal,
    marginHorizontal: SPACING.lg,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.lg,
  },
  routeItem: {
    alignItems: 'center',
  },
  routeLabel: {
    fontSize: TYPOGRAPHY.sizes.xs,
    color: COLORS.gray,
    marginBottom: 4,
  },
  routeValue: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.gold,
  },
  fareBreakdown: {
    backgroundColor: COLORS.charcoal,
    marginHorizontal: SPACING.lg,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.lg,
  },
  fareRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm,
  },
  fareLabel: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.gray,
  },
  fareValue: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.white,
  },
  fareTotal: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginTop: SPACING.sm,
    paddingTop: SPACING.md,
  },
  fareTotalLabel: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.white,
  },
  fareTotalValue: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.gold,
  },
  loadingContainer: {
    alignItems: 'center',
    padding: SPACING.xl,
  },
  loadingText: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.gray,
    marginTop: SPACING.md,
  },
  footer: {
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.black,
  },
});

export default BookRideScreen;