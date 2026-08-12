import React from 'react';
import {Image, Text, TouchableOpacity, View} from 'react-native';
import type {PostEntity} from '../../types/post';
import {styles} from './styles';

interface Props {
  post: PostEntity;
  onPress: (id: number) => void;
}

function PostListItem({post, onPress}: Props) {
  return (
    <TouchableOpacity
      style={[styles.item, post.isFavorite && styles.itemFavorite]}
      activeOpacity={0.7}
      onPress={() => onPress(post.id)}>
      <View style={styles.itemTextContainer}>
        <Text style={styles.itemTitle} numberOfLines={2}>
          {post.title}
        </Text>
        <Text style={styles.itemBody} numberOfLines={3}>
          {post.body}
        </Text>
      </View>
      <Image source={{uri: post.thumbnailUrl}} style={styles.thumbnail} />
    </TouchableOpacity>
  );
}

export default React.memo(PostListItem);
