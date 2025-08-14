import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../constants';
import { EventItem } from '../types';
import { scale } from '../utils/responsive';

interface EventCardProps {
  item: EventItem;
  onPress: (event: EventItem) => void;
  onFavoritePress: (event: EventItem) => void;
  isRTL: boolean;
}

const EventCard: React.FC<EventCardProps> = ({
  item,
  onPress,
  onFavoritePress,
  isRTL,
}) => {
  const styles = createStyles(isRTL);

  return (
    <TouchableOpacity
      style={styles.eventCard}
      onPress={() => onPress(item)}
      activeOpacity={0.7}
    >
      <Image source={{ uri: item.image }} style={styles.eventImage} />
      
      <View style={styles.eventContent}>
        <View style={styles.eventHeader}>
          <Text style={styles.eventName} numberOfLines={2}>
            {item.name}
          </Text>
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => onFavoritePress(item)}
          >
            <Icon
              name={item.isFavorite ? 'favorite' : 'favorite-border'}
              size={24}
              color={item.isFavorite ? COLORS.error : COLORS.textSecondary}
            />
          </TouchableOpacity>
        </View>
        
        <View style={styles.eventDateContainer}>
          <Icon name="event" size={16} color={COLORS.primary} />
          <Text style={styles.eventDate}>
            {item.date} {item.time && `• ${item.time}`}
          </Text>
        </View>
        
        {item.price && (
          <View style={styles.eventPriceContainer}>
            <Icon name="attach-money" size={16} color={COLORS.primary} />
            <Text style={styles.eventPrice}>
              {item.price.min} - {item.price.max} {item.price.currency}
            </Text>
          </View>
        )}
        
        <View style={styles.eventCategoryContainer}>
          <Text style={styles.eventCategory}>{item.category}</Text>
        </View>
        
        <View style={styles.eventLocationContainer}>
          <Icon name="location-on" size={16} color={COLORS.primary} />
          <Text style={styles.eventLocation}>
            {item.venue.name}, {item.venue.city}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const createStyles = (isRTL: boolean) => StyleSheet.create({
  eventCard: {
    backgroundColor: COLORS.surface,
    borderRadius: scale(8),
    padding: scale(12),
    marginBottom: scale(8),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  eventImage: {
    width: '100%',
    height: scale(150),
    borderRadius: scale(8),
    marginBottom: scale(8),
  },
  eventContent: {
    flex: 1,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: scale(4),
  },
  eventName: {
    flex: 1,
    fontSize: scale(16),
    fontWeight: '600',
    color: COLORS.text,
    marginRight: isRTL ? 0 : scale(10),
    marginLeft: isRTL ? scale(10) : 0,
    textAlign: isRTL ? 'right' : 'left',
    alignSelf: 'flex-end',
    lineHeight: scale(20),
  },
  favoriteButton: {
    padding: scale(4),
    alignSelf: 'flex-start',
  },
  eventDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scale(8),
  },
  eventDate: {
    fontSize: scale(12),
    color: COLORS.textSecondary,
    marginLeft: isRTL ? 0 : scale(4),
    marginRight: isRTL ? scale(4) : 0,
    textAlign: isRTL ? 'right' : 'left',
  },
  eventLocationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventLocation: {
    fontSize: scale(12),
    color: COLORS.textSecondary,
    marginLeft: isRTL ? 0 : scale(4),
    marginRight: isRTL ? scale(4) : 0,
    textAlign: isRTL ? 'right' : 'left',
  },
  eventPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scale(8),
  },
  eventPrice: {
    fontSize: scale(12),
    color: COLORS.primary,
    fontWeight: '500',
    marginLeft: isRTL ? 0 : scale(4),
    marginRight: isRTL ? scale(4) : 0,
    textAlign: isRTL ? 'right' : 'left',
  },
  eventCategoryContainer: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
    paddingHorizontal: scale(8),
    paddingVertical: scale(4),
    borderRadius: scale(4),
    marginBottom: scale(8),
  },
  eventCategory: {
    fontSize: scale(10),
    color: '#FFFFFF',
    fontWeight: '500',
    textAlign: isRTL ? 'right' : 'left',
  },
});

export default EventCard; 