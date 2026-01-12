// src/screens/profile/PreferencesScreen.js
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
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../../theme';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';

const PreferencesScreen = ({ navigation }) => {
  const { user, updateUserProfile } = useAuth();
  const [temperature, setTemperature] = useState(user?.preferences?.temperature || 'cool');
  const [music, setMusic] = useState(user?.preferences?.music || 'none');
  const [conversation, setConversation] = useState(user?.preferences?.conversation || 'minimal');
  const [loading, setLoading] = useState(false);

  const PreferenceOption = ({ title, options, selected, onSelect }) => (
    <View style={styles.preferenceGroup}>
      <Text style={styles.preferenceTitle}>{title}</Text>
      <View style={styles.optionsContainer}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.optionButton,
              selected === option.value && styles.optionButtonSelected,
            ]}
            onPress={() => onSelect(option.value)}
          >
            <Text
              style={[
                styles.optionText,
                selected === option.value && styles.optionTextSelected,
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const handleSave = async () => {
    setLoading(true);

    try {
      const result = await updateUserProfile({
        preferences: {
          temperature,
          music,
          conversation,
        },
      });

      if (result.success) {
        Alert.alert('Success', 'Preferences saved successfully', [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]);
      } else {
        Alert.alert('Error', result.error);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to save preferences');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>CEO Preferences</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>⭐</Text>
          <Text style={styles.infoTitle}>Premium CEO Experience</Text>
          <Text style={styles.infoText}>
            Customize your ride experience. These preferences apply to Premium CEO rides only.
          </Text>
        </View>

        <PreferenceOption
          title="🌡️ Temperature Preference"
          options={[
            { value: 'cool', label: 'Cool (18-20°C)' },
            { value: 'moderate', label: 'Moderate (21-23°C)' },
            { value: 'warm', label: 'Warm (24-26°C)' },
          ]}
          selected={temperature}
          onSelect={setTemperature}
        />

        <PreferenceOption
          title="🎵 Music Preference"
          options={[
            { value: 'none', label: 'No Music' },
            { value: 'soft', label: 'Soft Background' },
            { value: 'jazz', label: 'Jazz' },
            { value: 'classical', label: 'Classical' },
          ]}
          selected={music}
          onSelect={setMusic}
        />

        <PreferenceOption
          title="💬 Conversation Level"
          options={[
            { value: 'none', label: 'Silent Ride' },
            { value: 'minimal', label: 'Minimal' },
            { value: 'friendly', label: 'Friendly Chat' },
          ]}
          selected={conversation}
          onSelect={setConversation}
        />

        <View style={styles.additionalPrefs}>
          <Text style={styles.sectionTitle}>Additional Preferences</Text>
          
          <View style={styles.prefItem}>
            <Text style={styles.prefIcon}>📰</Text>
            <View style={styles.prefInfo}>
              <Text style={styles.prefTitle}>Newspaper</Text>
              <Text style={styles.prefDescription}>
                Daily newspaper available in vehicle
              </Text>
            </View>
          </View>

          <View style={styles.prefItem}>
            <Text style={styles.prefIcon}>💧</Text>
            <View style={styles.prefInfo}>
              <Text style={styles.prefTitle}>Bottled Water</Text>
              <Text style={styles.prefDescription}>
                Complimentary bottled water
              </Text>
            </View>
          </View>

          <View style={styles.prefItem}>
            <Text style={styles.prefIcon}>🔌</Text>
            <View style={styles.prefInfo}>
              <Text style={styles.prefTitle}>Phone Charger</Text>
              <Text style={styles.prefDescription}>
                Multiple charging cables available
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Save Preferences"
          onPress={handleSave}
          loading={loading}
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
  infoCard: {
    backgroundColor: COLORS.charcoal,
    margin: SPACING.lg,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
  },
  infoIcon: {
    fontSize: 48,
    marginBottom: SPACING.sm,
  },
  infoTitle: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.gold,
    marginBottom: SPACING.xs,
  },
  infoText: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.gray,
    textAlign: 'center',
    lineHeight: 20,
  },
  preferenceGroup: {
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  preferenceTitle: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.white,
    marginBottom: SPACING.md,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  optionButton: {
    backgroundColor: COLORS.charcoal,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionButtonSelected: {
    backgroundColor: COLORS.black,
    borderColor: COLORS.gold,
  },
  optionText: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.gray,
  },
  optionTextSelected: {
    color: COLORS.gold,
    fontWeight: TYPOGRAPHY.weights.semibold,
  },
  additionalPrefs: {
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.white,
    marginBottom: SPACING.md,
  },
  prefItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.charcoal,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.sm,
  },
  prefIcon: {
    fontSize: 32,
    marginRight: SPACING.md,
  },
  prefInfo: {
    flex: 1,
  },
  prefTitle: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.white,
    marginBottom: 4,
  },
  prefDescription: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.gray,
    lineHeight: 18,
  },
  footer: {
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.black,
  },
});

export default PreferencesScreen;