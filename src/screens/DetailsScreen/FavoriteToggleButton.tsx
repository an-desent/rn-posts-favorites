import React from 'react';
import {Text, TouchableOpacity} from 'react-native';
import {styles} from './styles';

interface Props {
  isFavorite: boolean;
  onPress: () => void;
}

function FavoriteToggleButton({isFavorite, onPress}: Props) {
  return (
    <TouchableOpacity
      style={[styles.favoriteButton, isFavorite && styles.favoriteButtonActive]}
      activeOpacity={0.8}
      onPress={onPress}>
      <Text style={styles.favoriteButtonText}>
        {isFavorite ? 'Remove from favourite' : 'Add to favourite'}
      </Text>
    </TouchableOpacity>
  );
}

export default FavoriteToggleButton;
