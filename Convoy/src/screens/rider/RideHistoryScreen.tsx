// src/screens/rider/RideHistoryScreen.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Screen, Card, Loading } from '../../components';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';
import { useAppDispatch, useAppSelector } from '../../store';
import { getRideHistory } from '../../store/slices/rideSlice';
import { Ride, RideType, RideStatus } from '../../types';

export const RideHistoryScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { rideHistory, isLoading } = useAppSelector((state: { ride: any; }) => state.ride);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadRideHistory();
  }, []);

  const loadRideHistory = async () => {
    try {
      await dispatch(getRideHistory()).unwrap();
    } catch (error) {
      console.error('Failed to load ride history:', error);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadRideHistory();
    setRefreshing(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-NG', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-NG', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status: RideStatus) => {
    switch (status) {
      case RideStatus.COMPLETED:
        return Colors.success;
      case RideStatus.CANCELLED:
        return Colors.error;
      case RideStatus.IN_PROGRESS:
        return Colors.info;
      default:
        return Colors.warning;
    }
  };

  const renderRideItem = ({ item }: { item: Ride }) => (
    <TouchableOpacity
      style={styles.rideCard}
      onPress={() => {
        // Navigate to ride details
        console.log('View ride details:', item.id);
      }}
    >
      <Card style={styles.card}>
        <View style={styles.rideHeader}>
          <View style={styles.rideTypeContainer}>
            <Icon
              name={item.type === RideType.CEO ? 'star' : 'car'}
              size={20}
              color={item.type === RideType.CEO ? Colors.gold : Colors.primary}
            />
            <Text
              style={[
                styles.rideType,
                item.type === RideType.CEO && styles.ceoRideType,
              ]}
            >
              {item.type === RideType.CEO ? 'CEO Convoy' : 'Standard Convoy'}
            </Text>
          </View>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: getStatusColor(item.status) + '20' },
            ]}
          >
            <Text
              style={[
                styles.statusText,
                { color: getStatusColor(item.status) },
              ]}
            >
              {item.status}
            </Text>
          </View>
        </View>

        <View style={styles.locationContainer}>
          <View style={styles.locationRow}>
            <View style={styles.locationDot} />
            <Text style={styles.locationText} numberOfLines={1}>
              {item.pickupLocation.address || 'Pickup Location'}
            </Text>
          </View>
          <View style={styles.locationLine} />
          <View style={styles.locationRow}>
            <Icon name="location" size={16} color={Colors.error} />
            <Text style={styles.locationText} numberOfLines={1}>
              {item.dropoffLocation.address || 'Dropoff Location'}
            </Text>
          </View>
        </View>

        <View style={styles.rideFooter}>
          <View style={styles.dateTime}>
            <Icon name="calendar-outline" size={14} color={Colors.textSecondary} />
            <Text style={styles.dateTimeText}>
              {formatDate(item.completedAt || item.requestedAt)}
            </Text>
            <Icon name="time-outline" size={14} color={Colors.textSecondary} />
            <Text style={styles.dateTimeText}>
              {formatTime(item.completedAt || item.requestedAt)}
            </Text>
          </View>
          <Text style={styles.fare}>₦{item.actualFare || item.estimatedFare}</Text>
        </View>
      </Card>
    </TouchableOpacity>
  );

  if (isLoading && !refreshing) {
    return <Loading message="Loading ride history..." />;
  }

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Ride History</Text>
        <Text style={styles.subtitle}>{rideHistory.length} rides</Text>
      </View>

      {rideHistory.length === 0 ? (
        <View style={styles.emptyState}>
          <Icon name="car-outline" size={80} color={Colors.gray300} />
          <Text style={styles.emptyTitle}>No Rides Yet</Text>
          <Text style={styles.emptyText}>
            Your ride history will appear here once you book your first ride.
          </Text>
        </View>
      ) : (
        <FlatList
          data={rideHistory}
          renderItem={renderRideItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={[Colors.primary]}
            />
          }
        />
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: Typography.fontSize['3xl'],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
  },
  subtitle: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  listContent: {
    paddingBottom: Spacing.xl,
  },
  rideCard: {
    marginBottom: Spacing.md,
  },
  card: {
    padding: Spacing.md,
  },
  rideHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  rideTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rideType: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.primary,
    marginLeft: Spacing.xs,
  },
  ceoRideType: {
    color: Colors.gold,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  statusText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.semiBold,
    textTransform: 'capitalize',
  },
  locationContainer: {
    marginBottom: Spacing.md,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
    marginRight: Spacing.sm,
  },
  locationLine: {
    width: 2,
    height: 20,
    backgroundColor: Colors.border,
    marginLeft: 3,
    marginVertical: 4,
  },
  locationText: {
    flex: 1,
    fontSize: Typography.fontSize.sm,
    color: Colors.text,
  },
  rideFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  dateTime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dateTimeText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    marginLeft: 2,
    marginRight: Spacing.sm,
  },
  fare: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  emptyTitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.text,
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  emptyText: {
    fontSize: Typography.fontSize.base,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: Typography.lineHeight.relaxed * Typography.fontSize.base,
  },
});