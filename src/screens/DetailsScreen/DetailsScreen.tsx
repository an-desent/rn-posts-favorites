import {useHeaderHeight} from '@react-navigation/elements';
import type {StaticScreenProps} from '@react-navigation/native';
import React, {useCallback, useEffect} from 'react';
import {ActivityIndicator, Animated, Image, Platform, Text, View} from 'react-native';
import {useAndroidHeaderFade} from '../../hooks/useAndroidHeaderFade';
import {useAppDispatch, useAppSelector} from '../../store/hooks';
import {fetchPostDetailsIfNeeded, selectPostById, toggleFavorite} from '../../store/postsSlice';
import FavoriteToggleButton from './FavoriteToggleButton';
import {styles} from './styles';

type Props = StaticScreenProps<{postId: number}>;

function DetailsScreen({route}: Props) {
  const {postId} = route.params;
  const dispatch = useAppDispatch();
  const headerHeight = useHeaderHeight();
  const {onScroll, overlay} = useAndroidHeaderFade(styles.container.backgroundColor, headerHeight);
  const post = useAppSelector(selectPostById(postId));

  const androidHeaderPadding = Platform.OS === 'android' ? headerHeight : 0;

  useEffect(() => {
    dispatch(fetchPostDetailsIfNeeded(postId));
  }, [dispatch, postId]);

  const handleToggleFavorite = useCallback(() => {
    dispatch(toggleFavorite(postId));
  }, [dispatch, postId]);

  if (!post) {
    return (
      <View style={[styles.centered, {paddingTop: androidHeaderPadding}]}>
        <ActivityIndicator size="large" color="#3f51b5" />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Animated.ScrollView
        contentContainerStyle={[styles.container, {paddingTop: styles.container.padding + androidHeaderPadding}]}
        contentInsetAdjustmentBehavior="automatic"
        onScroll={onScroll}
        scrollEventThrottle={16}>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.body}>{post.body}</Text>
        {post.detailImageUrl ? (
          <Image source={{uri: post.detailImageUrl}} style={styles.image} />
        ) : (
          <View style={styles.imagePlaceholder}>
            <ActivityIndicator color="#3f51b5" />
          </View>
        )}
        <FavoriteToggleButton isFavorite={post.isFavorite} onPress={handleToggleFavorite} />
      </Animated.ScrollView>
      {overlay}
    </View>
  );
}

export default DetailsScreen;
