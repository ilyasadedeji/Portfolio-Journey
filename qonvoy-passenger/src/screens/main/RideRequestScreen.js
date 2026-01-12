// src/screens/main/RideRequestScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../../theme';
import Button from '../../components/common/Button';
import { cancelRide } from '../../services/api/rides';
import { formatCurrency } from '../../config/pricing';

const RideRequestScreen = ({ route, navigation }) => {
  const { rideId, ride } = route.params;
  const [searching, setSearching] = useState(true);
  const [countdown, setCountdown] = useState(30);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSearchTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const timeout = setTimeout(() => {
      handleSearchTimeout();
    }, 30000);

    return () => {
      clearInterval(timer);
      clearTimeout(timeout);
    };
  }, []);

  const handleSearchTimeout = () => {
    setSearching(false);
    Alert.alert(
      'No Drivers Available',
      'Unfortunately, no drivers are available right now. This feature will be active once we launch with drivers. Please try again later.',
      [
        {
          text: 'OK',
          onPress: () => navigation.navigate('MainTabs'),
        },
      ]
    );
  };

  const handleCancelRide = async () => {
    Alert.alert(
      'Cancel Ride?',
      'Are you sure you want to cancel this ride?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: async () => {
            const result = await cancelRide(rideId, 'Passenger cancelled', 'passenger');
            if (result.success) {
              navigation.navigate('MainTabs');
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.animationContainer}>
          <ActivityIndicator size="large" color={COLORS.gold} />
          <Text style={styles.searchingText}>Finding your driver...</Text>
          <Text style={styles.countdownText}>{countdown}s</Text>
        </View>

        <View style={styles.detailsCard}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Service</Text>
            <Text style={styles.detailValue}>
              {ride.serviceType === 'PREMIUM' ? '⭐ CEO Premium' : '🚗 Standard'}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>From</Text>
            <Text style={styles.detailValue} numberOfLines={2}>
              {ride.pickup.address}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>To</Text>
            <Text style={styles.detailValue} numberOfLines={2}>
              {ride.destination.address}
            </Text>
          </View>

          <View style={[styles.detailRow, styles.fareRow]}>
            <Text style={styles.fareLabel}>Fare</Text>
            <Text style={styles.fareValue}>
              {formatCurrency(ride.fare.amount)}
            </Text>
          </View>
        </View>

        <Text style={styles.infoText}>
          We're searching for the best {ride.serviceType === 'PREMIUM' ? 'executive chauffeur' : 'driver'} for you.
          This usually takes less than a minute.
        </Text>
      </View>

      <View style={styles.footer}>
        <Button
          title="Cancel Ride"
          onPress={handleCancelRide}
          variant="outline"
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  content: {
    flex: 1,
    padding: SPACING.xl,
    justifyContent: 'center',
  },
  animationContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  searchingText: {
    fontSize: TYPOGRAPHY.sizes.xl,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.white,
    marginTop: SPACING.lg,
  },
  countdownText: {
    fontSize: TYPOGRAPHY.sizes.md,
    color: COLORS.gray,
    marginTop: SPACING.sm,
  },
  detailsCard: {
    backgroundColor: COLORS.charcoal,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  detailLabel: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.gray,
    flex: 1,
  },
  detailValue: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.white,
    flex: 2,
    textAlign: 'right',
  },
  fareRow: {
    borderBottomWidth: 0,
    paddingTop: SPACING.md,
  },
  fareLabel: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.white,
  },
  fareValue: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.gold,
  },
  infoText: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.gray,
    textAlign: 'center',
    lineHeight: 20,
  },
  footer: {
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
});

export default RideRequestScreen;