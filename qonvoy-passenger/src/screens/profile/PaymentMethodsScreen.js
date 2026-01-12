// src/screens/profile/PaymentMethodsScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS } from '../../theme';
import Button from '../../components/common/Button';

const PaymentMethodsScreen = ({ navigation }) => {
  const [cards, setCards] = useState([
    {
      id: '1',
      type: 'visa',
      last4: '4242',
      expiryMonth: '12',
      expiryYear: '25',
      isDefault: true,
    },
  ]);

  const handleAddCard = () => {
    Alert.alert(
      'Add Payment Method',
      'Payment integration with Paystack will be available in the next update.',
      [{ text: 'OK' }]
    );
  };

  const handleRemoveCard = (cardId) => {
    Alert.alert(
      'Remove Card',
      'Are you sure you want to remove this card?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            setCards(cards.filter(card => card.id !== cardId));
          },
        },
      ]
    );
  };

  const handleSetDefault = (cardId) => {
    setCards(cards.map(card => ({
      ...card,
      isDefault: card.id === cardId,
    })));
  };

  const CardItem = ({ card }) => (
    <View style={styles.cardItem}>
      <View style={styles.cardIcon}>
        <Text style={styles.cardIconText}>
          {card.type === 'visa' ? '💳' : '💳'}
        </Text>
      </View>
      
      <View style={styles.cardInfo}>
        <Text style={styles.cardNumber}>
          •••• •••• •••• {card.last4}
        </Text>
        <Text style={styles.cardExpiry}>
          Expires {card.expiryMonth}/{card.expiryYear}
        </Text>
      </View>

      {card.isDefault && (
        <View style={styles.defaultBadge}>
          <Text style={styles.defaultText}>DEFAULT</Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.cardMenu}
        onPress={() => {
          Alert.alert(
            'Card Options',
            'Choose an option',
            [
              {
                text: 'Set as Default',
                onPress: () => handleSetDefault(card.id),
              },
              {
                text: 'Remove Card',
                style: 'destructive',
                onPress: () => handleRemoveCard(card.id),
              },
              { text: 'Cancel', style: 'cancel' },
            ]
          );
        }}
      >
        <Text style={styles.menuDots}>⋮</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment Methods</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Saved Cards</Text>
          {cards.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>💳</Text>
              <Text style={styles.emptyText}>No payment methods added</Text>
            </View>
          ) : (
            cards.map(card => <CardItem key={card.id} card={card} />)
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Other Payment Options</Text>
          
          <TouchableOpacity style={styles.optionItem}>
            <Text style={styles.optionIcon}>💰</Text>
            <View style={styles.optionInfo}>
              <Text style={styles.optionTitle}>Qonvoy Wallet</Text>
              <Text style={styles.optionDescription}>
                Use your wallet balance
              </Text>
            </View>
            <Text style={styles.optionArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.optionItem}>
            <Text style={styles.optionIcon}>💵</Text>
            <View style={styles.optionInfo}>
              <Text style={styles.optionTitle}>Cash</Text>
              <Text style={styles.optionDescription}>
                Pay driver in cash (Standard only)
              </Text>
            </View>
            <Text style={styles.optionArrow}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>🔒 Secure Payments</Text>
          <Text style={styles.infoText}>
            All card information is encrypted and securely stored by Paystack,
            our payment partner. We never store your full card details.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Add Payment Method"
          onPress={handleAddCard}
          icon={<Text style={{ fontSize: 18 }}>+</Text>}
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
  content: {
    flex: 1,
  },
  section: {
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.white,
    marginBottom: SPACING.md,
  },
  cardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.charcoal,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.black,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  cardIconText: {
    fontSize: 20,
  },
  cardInfo: {
    flex: 1,
  },
  cardNumber: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.white,
    marginBottom: 4,
  },
  cardExpiry: {
    fontSize: TYPOGRAPHY.sizes.xs,
    color: COLORS.gray,
  },
  defaultBadge: {
    backgroundColor: COLORS.gold,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.sm,
    marginRight: SPACING.sm,
  },
  defaultText: {
    fontSize: TYPOGRAPHY.sizes.xs,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.black,
  },
  cardMenu: {
    padding: SPACING.sm,
  },
  menuDots: {
    fontSize: 20,
    color: COLORS.gray,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: SPACING.md,
  },
  emptyText: {
    fontSize: TYPOGRAPHY.sizes.md,
    color: COLORS.gray,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.charcoal,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  optionIcon: {
    fontSize: 24,
    marginRight: SPACING.md,
  },
  optionInfo: {
    flex: 1,
  },
  optionTitle: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.white,
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: TYPOGRAPHY.sizes.xs,
    color: COLORS.gray,
  },
  optionArrow: {
    fontSize: 24,
    color: COLORS.gray,
  },
  infoCard: {
    backgroundColor: COLORS.charcoal,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    margin: SPACING.lg,
  },
  infoTitle: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.white,
    marginBottom: SPACING.sm,
  },
  infoText: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.gray,
    lineHeight: 20,
  },
  footer: {
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
});

export default PaymentMethodsScreen;