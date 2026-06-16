import { useEffect } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import type { PostsScreenProps } from '../../../app/navigation/types';
import { ErrorView } from '../../../shared/ui/ErrorView';
import { LoadingView } from '../../../shared/ui/LoadingView';
import { selectFavoriteFirstPosts } from '../state/postsSelectors';
import { usePostsStore } from '../state/postsStore';
import { PostListItemCard } from './components/PostListItemCard';

export function PostsScreen({ navigation }: PostsScreenProps) {
  const posts = usePostsStore((state) => state.posts);
  const favoritesById = usePostsStore((state) => state.favoritesById);
  const postsCacheStatus = usePostsStore((state) => state.postsCacheStatus);
  const hasHydrated = usePostsStore((state) => state.hasHydrated);
  const loadingPosts = usePostsStore((state) => state.loadingPosts);
  const error = usePostsStore((state) => state.error);
  const loadPostsOnce = usePostsStore((state) => state.loadPostsOnce);
  const displayPosts = selectFavoriteFirstPosts(posts, favoritesById);

  useEffect(() => {
    if (hasHydrated) {
      loadPostsOnce();
    }
  }, [hasHydrated, loadPostsOnce]);

  if (!hasHydrated || (loadingPosts && postsCacheStatus !== 'ready')) {
    return <LoadingView label="Loading posts..." />;
  }

  if (postsCacheStatus === 'failed' && error) {
    return <ErrorView message={error} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={displayPosts}
        keyExtractor={(post) => String(post.id)}
        renderItem={({ item }) => (
          <PostListItemCard
            isFavorite={Boolean(favoritesById[item.id])}
            onPress={() => navigation.navigate('PostDetails', { postId: item.id })}
            post={item}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f8fafc',
    flex: 1,
  },
});
