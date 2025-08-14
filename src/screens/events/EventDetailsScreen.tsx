import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
  Alert,
  Dimensions,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, DIMENSIONS } from '../../constants';
import { useI18n } from '../../hooks/useI18n';
import { useEvents } from '../../hooks/useEvents';
import { useEventDetails } from '../../hooks/useEventDetails';
import { EventItem } from '../../types';

const EventDetailsScreen: React.FC = () => {
  const route = useRoute();
  const { t } = useI18n();
  const { toggleFavorite } = useEvents();
  
  // Get event ID from route params
  const eventId = (route.params as any)?.event?.id;
  
  // Fetch event details using the hook
  const { data: event, isLoading, isError, error } = useEventDetails(eventId);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>{t('common.loading')}</Text>
      </View>
    );
  }

  if (isError || !event) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>
          {error?.message || 'Event not found'}
        </Text>
      </View>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatPrice = (price?: { min: number; max: number; currency: string }) => {
    if (!price) return 'Price not available';
    if (price.min === price.max) {
      return `${price.currency} ${price.min}`;
    }
    return `${price.currency} ${price.min} - ${price.max}`;
  };

  const handleFavoritePress = () => {
    toggleFavorite(event);
  };

  const handleOpenMaps = () => {
    const address = `${event.venue.address}, ${event.venue.city}, ${event.venue.country}`;
    const url = `https://maps.google.com/?q=${encodeURIComponent(address)}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Error', 'Could not open maps');
    });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Image
        source={{ uri: event.image || 'https://via.placeholder.com/400x250' }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>{event.name}</Text>
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={handleFavoritePress}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Icon 
              name={event.isFavorite ? 'favorite' : 'favorite-border'} 
              size={28} 
              color={event.isFavorite ? '#FF6B6B' : COLORS.textSecondary} 
            />
          </TouchableOpacity>
        </View>

        <View style={styles.categoryContainer}>
          <Text style={styles.category}>{event.category}</Text>
        </View>

        {event.description && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('event.description')}</Text>
            <Text style={styles.description}>{event.description}</Text>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('event.date')}</Text>
          <Text style={styles.sectionContent}>{formatDate(event.date)}</Text>
          {event.time && (
            <Text style={styles.sectionContent}>{event.time}</Text>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('event.venue')}</Text>
          <Text style={styles.venueName}>{event.venue.name}</Text>
          <Text style={styles.venueAddress}>{event.venue.address}</Text>
          <Text style={styles.venueCity}>
            {event.venue.city}, {event.venue.country}
          </Text>
        </View>

        {event.price && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('event.price')}</Text>
            <Text style={styles.price}>{formatPrice(event.price)}</Text>
          </View>
        )}

        {/* Map Preview */}
        {event.venue.latitude && event.venue.longitude && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Location</Text>
            <View style={styles.mapContainer}>
              <MapView
                style={styles.map}
                initialRegion={{
                  latitude: event.venue.latitude,
                  longitude: event.venue.longitude,
                  latitudeDelta: 0.01,
                  longitudeDelta: 0.01,
                }}
                scrollEnabled={false}
                zoomEnabled={false}
                rotateEnabled={false}
                pitchEnabled={false}
              >
                <Marker
                  coordinate={{
                    latitude: event.venue.latitude,
                    longitude: event.venue.longitude,
                  }}
                  title={event.venue.name}
                  description={event.venue.address}
                />
              </MapView>
              <TouchableOpacity
                style={styles.openMapsButton}
                onPress={handleOpenMaps}
              >
                <Icon name="open-in-new" size={20} color={COLORS.primary} />
                <Text style={styles.openMapsText}>Open in Maps</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  image: {
    width: '100%',
    height: 250,
  },
  content: {
    padding: DIMENSIONS.padding,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    flex: 1,
    marginRight: 16,
  },
  favoriteButton: {
    padding: 8,
  },
  categoryContainer: {
    marginBottom: 24,
  },
  category: {
    fontSize: 16,
    color: COLORS.primary,
    fontWeight: '600',
    backgroundColor: COLORS.primary + '20',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  sectionContent: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 24,
  },
  description: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 24,
  },
  venueName: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  venueAddress: {
    fontSize: 16,
    color: COLORS.text,
    marginBottom: 2,
  },
  venueCity: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginBottom: 12,
  },
  price: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.primary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: DIMENSIONS.padding,
  },
  loadingText: {
    fontSize: 18,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: DIMENSIONS.padding,
  },
  errorText: {
    fontSize: 18,
    color: COLORS.error,
    textAlign: 'center',
  },
  mapContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 8,
  },
  map: {
    width: '100%',
    height: 200,
  },
  openMapsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  openMapsText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default EventDetailsScreen; 