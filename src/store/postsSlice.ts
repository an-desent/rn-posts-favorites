import {
  createAsyncThunk,
  createEntityAdapter,
  createSelector,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit';
import {fetchPostById, fetchPosts} from '../api/postsApi';
import {generateDetailImageUrl, generateThumbnailUrl} from '../services/fakeImageService';
import {generatePostBody, generatePostTitle} from '../services/fakeTextService';
import type {PostEntity} from '../types/post';
import type {RootState} from './index';

const postsAdapter = createEntityAdapter<PostEntity>();

const PAGE_SIZE = 10;

const initialState = postsAdapter.getInitialState({
  listStatus: 'idle' as 'idle' | 'loading' | 'succeeded' | 'failed',
  listError: null as string | null,
  listPage: 0,
  listHasMore: true,
  favoriteSequence: 0,
});

interface FetchPostsPageResult {
  posts: PostEntity[];
  page: number;
}

/** Loads the next page of posts; also used for "load more" on scroll. */
export const fetchPostsIfNeeded = createAsyncThunk<
  FetchPostsPageResult,
  void,
  {state: RootState}
>(
  'posts/fetchPostsIfNeeded',
  async (_, {getState}) => {
    const nextPage = (getState().posts.listPage ?? 0) + 1;
    const posts = await fetchPosts(nextPage, PAGE_SIZE);
    return {
      posts: posts.map(post => ({
        ...post,
        title: generatePostTitle(),
        body: generatePostBody(),
        thumbnailUrl: generateThumbnailUrl(),
        isFavorite: false,
      })),
      page: nextPage,
    };
  },
  {
    condition: (_, {getState}) => {
      const {listHasMore, listStatus} = getState().posts;
      return (listHasMore ?? true) && listStatus !== 'loading';
    },
  },
);

interface PostDetailsResult {
  id: number;
  detailImageUrl: string;
}

/** Loads a post's detail image; runs once per post. */
export const fetchPostDetailsIfNeeded = createAsyncThunk<
  PostDetailsResult,
  number,
  {state: RootState}
>(
  'posts/fetchPostDetailsIfNeeded',
  async postId => {
    await fetchPostById(postId);
    return {
      id: postId,
      detailImageUrl: generateDetailImageUrl(),
    };
  },
  {
    condition: (postId, {getState}) => {
      const entity = getState().posts.entities[postId];
      return entity?.detailImageUrl === undefined;
    },
  },
);

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<number>) {
      const entity = state.entities[action.payload];
      if (!entity) {
        return;
      }
      entity.isFavorite = !entity.isFavorite;
      if (entity.isFavorite) {
        state.favoriteSequence += 1;
        entity.favoritedAt = state.favoriteSequence;
      } else {
        entity.favoritedAt = undefined;
      }
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchPostsIfNeeded.pending, state => {
        state.listStatus = 'loading';
        state.listError = null;
      })
      .addCase(fetchPostsIfNeeded.fulfilled, (state, action) => {
        state.listStatus = 'succeeded';
        state.listPage = action.payload.page;
        state.listHasMore = action.payload.posts.length === PAGE_SIZE;
        postsAdapter.upsertMany(state, action.payload.posts);
      })
      .addCase(fetchPostsIfNeeded.rejected, (state, action) => {
        state.listStatus = 'failed';
        state.listError = action.error.message ?? 'Failed to load posts';
      })
      .addCase(fetchPostDetailsIfNeeded.fulfilled, (state, action) => {
        const entity = state.entities[action.payload.id];
        if (entity) {
          entity.detailImageUrl = action.payload.detailImageUrl;
        }
      });
  },
});

export const {toggleFavorite} = postsSlice.actions;
export default postsSlice.reducer;

const adapterSelectors = postsAdapter.getSelectors<RootState>(state => state.posts);

export const selectAllPosts = adapterSelectors.selectAll;
export const selectPostsListStatus = (state: RootState) => state.posts.listStatus;
export const selectPostsListError = (state: RootState) => state.posts.listError;
export const selectPostsListHasMore = (state: RootState) => state.posts.listHasMore;

export const selectPostById = (id: number) => (state: RootState) =>
  adapterSelectors.selectById(state, id);

/** Posts sorted with favorites on top, most recently favorited first. */
export const selectSortedPosts = createSelector(selectAllPosts, posts =>
  posts.filter((post): post is PostEntity => post != null).sort((a, b) => {
    if (a.isFavorite !== b.isFavorite) {
      return Number(b.isFavorite) - Number(a.isFavorite);
    }
    if (a.isFavorite) {
      return (b.favoritedAt ?? 0) - (a.favoritedAt ?? 0);
    }
    return 0;
  }),
);
