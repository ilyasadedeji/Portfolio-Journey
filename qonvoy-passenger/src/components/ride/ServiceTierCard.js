// src/components/ride/ServiceTierCard.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS } from '../../theme';
import { SERVICE_FEATURES, formatCurrency } from '../../config/pricing';

const ServiceTierCard = ({ serviceType, fare, selected, onPress }) => {
  const features = SERVICE_FEATURES[serviceType];
  const isSelected = selected === serviceType;

  return (
    <TouchableOpacity
      style={[
        styles.card,
        isSelected && styles.cardSelected,
      ]}
      onPress={() => onPress(serviceType)}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.icon}>{features.icon}</Text>
          <View style={{ flex: 1 }}>
            <Text style={[styles.name, isSelected && styles.nameSelected]}>
              {features.name}
            </Text>
            <Text style={styles.description}>{features.description}</Text>
          </View>
        </View>
        
        {fare && (
          <Text style={[styles.price, isSelected && styles.priceSelected]}>
            {formatCurrency(fare.total)}
          </Text>
        )}
      </View>

      <View style={styles.features}>
        {features.features.slice(0, 3).map((feature, index) => (
          <View key={index} style={styles.featureRow}>
            <Text style={styles.checkmark}>✓</Text>
            <Text style={styles.featureText}>{feature}</Text>
          </View>
        ))}
      </View>

      {isSelected && (
        <View style={styles.selectedBadge}>
          <Text style={styles.selectedText}>SELECTED</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.charcoal,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    borderWidth: 2,
    borderColor: 'transparent',
    ...SHADOWS.small,
  },
  cardSelected: {
    borderColor: COLORS.gold,
    backgroundColor: COLORS.black,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    fontSize: 40,
    marginRight: SPACING.md,
  },
  name: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.white,
  },
  nameSelected: {
    color: COLORS.gold,
  },
  description: {
    fontSize: TYPOGRAPHY.sizes.xs,
    color: COLORS.gray,
    marginTop: 2,
  },
  price: {
    fontSize: TYPOGRAPHY.sizes.xl,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.white,
  },
  priceSelected: {
    color: COLORS.gold,
  },
  features: {
    marginTop: SPACING.sm,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  checkmark: {
    fontSize: TYPOGRAPHY.sizes.md,
    color: COLORS.gold,
    marginRight: SPACING.sm,
  },
  featureText: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.gray,
    flex: 1,
  },
  selectedBadge: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    backgroundColor: COLORS.gold,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.sm,
  },
  selectedText: {
    fontSize: TYPOGRAPHY.sizes.xs,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.black,
  },
});

export default ServiceTierCard;