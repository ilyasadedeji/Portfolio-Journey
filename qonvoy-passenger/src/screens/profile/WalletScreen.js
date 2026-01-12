// src/screens/profile/WalletScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS } from '../../theme';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import { formatCurrency } from '../../config/pricing';

const WalletScreen = ({ navigation }) => {
  const { user, updateUserProfile } = useAuth();
  const [showTopUp, setShowTopUp] = useState(false);
  const [amount, setAmount] = useState('');

  const quickAmounts = [1000, 2000, 5000, 10000];

  const transactions = [
    {
      id: '1',
      type: 'topup',
      amount: 5000,
      description: 'Wallet Top-up',
      date: new Date('2025-01-10'),
      status: 'completed',
    },
    {
      id: '2',
      type: 'ride',
      amount: -2500,
      description: 'Premium Ride to Maitama',
      date: new Date('2025-01-09'),
      status: 'completed',
    },
  ];

  const handleTopUp = () => {
    const topUpAmount = parseInt(amount);
    
    if (!topUpAmount || topUpAmount < 500) {
      Alert.alert('Invalid Amount', 'Minimum top-up amount is ₦500');
      return;
    }

    Alert.alert(
      'Top Up Wallet',
      `Add ${formatCurrency(topUpAmount)} to your wallet?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: async () => {
            // TODO: Integrate Paystack payment
            const newBalance = (user?.wallet?.balance || 0) + topUpAmount;
            await updateUserProfile({
              wallet: {
                balance: newBalance,
                currency: 'NGN',
              },
            });
            
            Alert.alert('Success', 'Wallet topped up successfully!');
            setShowTopUp(false);
            setAmount('');
          },
        },
      ]
    );
  };

  const TransactionItem = ({ transaction }) => (
    <View style={styles.transactionItem}>
      <View style={styles.transactionIcon}>
        <Text style={styles.transactionIconText}>
          {transaction.type === 'topup' ? '💰' : '🚗'}
        </Text>
      </View>
      
      <View style={styles.transactionInfo}>
        <Text style={styles.transactionTitle}>{transaction.description}</Text>
        <Text style={styles.transactionDate}>
          {transaction.date.toLocaleDateString()}
        </Text>
      </View>

      <Text
        style={[
          styles.transactionAmount,
          transaction.amount > 0 ? styles.positive : styles.negative,
        ]}
      >
        {transaction.amount > 0 ? '+' : ''}
        {formatCurrency(Math.abs(transaction.amount))}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Wallet</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Balance Card */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Available Balance</Text>
          <Text style={styles.balanceAmount}>
            {formatCurrency(user?.wallet?.balance || 0)}
          </Text>
          <TouchableOpacity
            style={styles.topUpButton}
            onPress={() => setShowTopUp(true)}
          >
            <Text style={styles.topUpButtonText}>+ Top Up</Text>
          </TouchableOpacity>
        </View>

        {/* Top Up Modal */}
        {showTopUp && (
          <View style={styles.topUpCard}>
            <Text style={styles.topUpTitle}>Top Up Wallet</Text>
            
            <TextInput
              style={styles.amountInput}
              placeholder="Enter amount"
              placeholderTextColor={COLORS.gray}
              keyboardType="number-pad"
              value={amount}
              onChangeText={setAmount}
            />

            <View style={styles.quickAmountsContainer}>
              {quickAmounts.map((quickAmount) => (
                <TouchableOpacity
                  key={quickAmount}
                  style={styles.quickAmountButton}
                  onPress={() => setAmount(quickAmount.toString())}
                >
                  <Text style={styles.quickAmountText}>
                    {formatCurrency(quickAmount)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.topUpActions}>
              <Button
                title="Cancel"
                onPress={() => {
                  setShowTopUp(false);
                  setAmount('');
                }}
                variant="outline"
                style={{ flex: 1, marginRight: SPACING.sm }}
              />
              <Button
                title="Proceed"
                onPress={handleTopUp}
                style={{ flex: 1 }}
              />
            </View>
          </View>
        )}

        {/* Transactions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          
          {transactions.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>📋</Text>
              <Text style={styles.emptyText}>No transactions yet</Text>
            </View>
          ) : (
            transactions.map(transaction => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))
          )}
        </View>

        {/* Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>💡 About Wallet</Text>
          <Text style={styles.infoText}>
            • Your wallet balance can be used for all rides{'\n'}
            • Top up instantly using cards or bank transfer{'\n'}
            • Get instant refunds for cancelled rides{'\n'}
            • Minimum top-up: ₦500
          </Text>
        </View>
      </ScrollView>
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
  balanceCard: {
    backgroundColor: COLORS.gold,
    margin: SPACING.lg,
    padding: SPACING.xl,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  balanceLabel: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.black,
    marginBottom: SPACING.xs,
  },
  balanceAmount: {
    fontSize: 40,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.black,
    marginBottom: SPACING.md,
  },
  topUpButton: {
    backgroundColor: COLORS.black,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
  },
  topUpButtonText: {
    color: COLORS.gold,
    fontWeight: TYPOGRAPHY.weights.bold,
    fontSize: TYPOGRAPHY.sizes.md,
  },
  topUpCard: {
    backgroundColor: COLORS.charcoal,
    margin: SPACING.lg,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
  },
  topUpTitle: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.white,
    marginBottom: SPACING.md,
  },
  amountInput: {
    backgroundColor: COLORS.black,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    fontSize: TYPOGRAPHY.sizes.xl,
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  quickAmountsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  quickAmountButton: {
    backgroundColor: COLORS.black,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.sm,
    width: '48%',
    alignItems: 'center',
  },
  quickAmountText: {
    color: COLORS.white,
    fontWeight: TYPOGRAPHY.weights.semibold,
  },
  topUpActions: {
    flexDirection: 'row',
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
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.charcoal,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.black,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  transactionIconText: {
    fontSize: 20,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: TYPOGRAPHY.sizes.md,
    color: COLORS.white,
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: TYPOGRAPHY.sizes.xs,
    color: COLORS.gray,
  },
  transactionAmount: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: TYPOGRAPHY.weights.bold,
  },
  positive: {
    color: COLORS.success,
  },
  negative: {
    color: COLORS.white,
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
    lineHeight: 22,
  },
});

export default WalletScreen;