import {useHeaderHeight} from '@react-navigation/elements';
import {useNavigation, type StaticScreenProps} from '@react-navigation/native';
import React, {useCallback, useEffect} from 'react';
import {ActivityIndicator, Animated, Text, View} from 'react-native';
import {useAndroidHeaderFade} from '../../hooks/useAndroidHeaderFade';
import {useAppDispatch, useAppSelector} from '../../store/hooks';
import {
  fetchPostsIfNeeded,
  selectPostsListError,
  selectPostsListHasMore,
  selectPostsListStatus,
  selectSortedPosts,
} from '../../store/postsSlice';
import type {PostEntity} from '../../types/post';
import PostListItem from './PostListItem';
import PostsListFooter from './PostsListFooter';
import {styles} from './styles';

type Props = StaticScreenProps<undefined>;

function PostsScreen(_props: Props) {
  const dispatch = useAppDispatch();
  const navigation = useNavigation();
  const headerHeight = useHeaderHeight();
  const {onScroll, overlay} = useAndroidHeaderFade(styles.container.backgroundColor, headerHeight);
  const posts = useAppSelector(selectSortedPosts);
  const status = useAppSelector(selectPostsListStatus);
  const error = useAppSelector(selectPostsListError);
  const hasMore = useAppSelector(selectPostsListHasMore);

  useEffect(() => {
    dispatch(fetchPostsIfNeeded());
  }, [dispatch]);

  const handleLoadMore = useCallback(() => {
    dispatch(fetchPostsIfNeeded());
  }, [dispatch]);

  const handleOpenDetails = useCallback(
    (postId: number) => {
      navigation.navigate('Details', {postId});
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({item}: {item: PostEntity}) => <PostListItem post={item} onPress={handleOpenDetails} />,
    [handleOpenDetails],
  );

  if (status === 'loading' && posts.length === 0) {
    return (
      <View style={[styles.centered, {paddingTop: headerHeight}]}>
        <ActivityIndicator size="large" color="#3f51b5" />
      </View>
    );
  }

  if (status === 'failed' && posts.length === 0) {
    return (
      <View style={[styles.centered, {paddingTop: headerHeight}]}>
        <Text style={styles.errorText}>{error ?? 'Something went wrong while loading posts'}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Animated.FlatList
        data={posts}
        keyExtractor={item => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={[styles.listContent, {paddingTop: headerHeight + 12}]}
        onScroll={onScroll}
        scrollEventThrottle={16}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={<PostsListFooter visible={hasMore && status === 'loading' && posts.length > 0} />}
      />
      {overlay}
    </View>
  );
}

export default PostsScreen;
