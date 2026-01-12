// src/screens/main/SearchLocationScreen.js
import React, { useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import Constants from 'expo-constants';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../../theme';
import { getPlaceDetails } from '../../services/api/maps';

const GOOGLE_MAPS_API_KEY = Constants.expoConfig?.extra?.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;

const SearchLocationScreen = ({ route, navigation }) => {
  const { locationType, currentLocation } = route.params;
  const [loading, setLoading] = useState(false);
  const autocompleteRef = useRef(null);

  const handlePlaceSelect = async (data, details) => {
    setLoading(true);
    
    try {
      const placeDetails = await getPlaceDetails(data.place_id);
      
      if (placeDetails.success) {
        navigation.navigate('BookRide', {
          [locationType]: {
            address: placeDetails.address,
            name: details.name || placeDetails.name,
            coordinates: placeDetails.coordinates,
            placeId: data.place_id,
          },
        });
      }
    } catch (error) {
      console.error('Error selecting place:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {locationType === 'pickup' ? 'Pickup Location' : 'Destination'}
        </Text>
      </View>

      <GooglePlacesAutocomplete
        ref={autocompleteRef}
        placeholder={
          locationType === 'pickup'
            ? 'Search pickup location...'
            : 'Where to?'
        }
        minLength={2}
        autoFocus={true}
        returnKeyType={'search'}
        fetchDetails={true}
        onPress={handlePlaceSelect}
        query={{
          key: GOOGLE_MAPS_API_KEY,
          language: 'en',
          components: 'country:ng',
          location: currentLocation
            ? `${currentLocation.latitude},${currentLocation.longitude}`
            : '9.0765,7.3986',
          radius: 50000,
        }}
        styles={{
          container: styles.autocompleteContainer,
          textInputContainer: styles.textInputContainer,
          textInput: styles.textInput,
          listView: styles.listView,
          row: styles.row,
          description: styles.description,
        }}
        enablePoweredByContainer={false}
        debounce={300}
      />

      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={COLORS.gold} />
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
  backButton: {
    padding: SPACING.sm,
    marginRight: SPACING.md,
  },
  backText: {
    fontSize: TYPOGRAPHY.sizes.md,
    color: COLORS.gold,
    fontWeight: TYPOGRAPHY.weights.semibold,
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.white,
  },
  autocompleteContainer: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },
  textInputContainer: {
    backgroundColor: COLORS.charcoal,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
  },
  textInput: {
    backgroundColor: COLORS.charcoal,
    color: COLORS.white,
    fontSize: TYPOGRAPHY.sizes.md,
    height: 50,
  },
  listView: {
    backgroundColor: COLORS.charcoal,
    borderRadius: BORDER_RADIUS.md,
    marginTop: SPACING.sm,
  },
  row: {
    backgroundColor: COLORS.charcoal,
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  description: {
    color: COLORS.white,
    fontSize: TYPOGRAPHY.sizes.sm,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SearchLocationScreen;