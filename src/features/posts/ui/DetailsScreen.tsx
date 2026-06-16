import { useEffect } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import type { PostDetailsScreenProps } from '../../../app/navigation/types';
import { ErrorView } from '../../../shared/ui/ErrorView';
import { LoadingView } from '../../../shared/ui/LoadingView';
import { usePostsStore } from '../state/postsStore';

export function DetailsScreen({ route }: PostDetailsScreenProps) {
  const { postId } = route.params;
  const details = usePostsStore((state) => state.detailsById[postId]);
  const hasHydrated = usePostsStore((state) => state.hasHydrated);
  const isFavorite = usePostsStore((state) => Boolean(state.favoritesById[postId]));
  const isLoading = usePostsStore((state) => Boolean(state.loadingDetailsById[postId]));
  const error = usePostsStore((state) => state.error);
  const loadDetailsOnce = usePostsStore((state) => state.loadDetailsOnce);
  const toggleFavorite = usePostsStore((state) => state.toggleFavorite);

  useEffect(() => {
    if (hasHydrated) {
      loadDetailsOnce(postId);
    }
  }, [hasHydrated, loadDetailsOnce, postId]);

  if (!hasHydrated || (isLoading && !details)) {
    return <LoadingView label="Loading post details..." />;
  }

  if (!details && error) {
    return <ErrorView message={error} />;
  }

  if (!details) {
    return <LoadingView label="Preparing post details..." />;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: details.image300 }} style={styles.image} />
      <Text style={styles.title}>{details.title}</Text>
      <Text style={styles.body}>{details.body}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => toggleFavorite(postId)}
        style={[styles.favoriteButton, isFavorite && styles.favoriteButtonActive]}>
        <Text style={styles.favoriteButtonText}>
          {isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: {
    color: '#334155',
    fontSize: 17,
    lineHeight: 25,
    marginTop: 16,
  },
  container: {
    backgroundColor: '#ffffff',
    flexGrow: 1,
    padding: 20,
  },
  favoriteButton: {
    alignItems: 'center',
    backgroundColor: '#1d4ed8',
    borderRadius: 12,
    marginTop: 24,
    padding: 14,
  },
  favoriteButtonActive: {
    backgroundColor: '#b45309',
  },
  favoriteButtonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  image: {
    alignSelf: 'center',
    borderRadius: 16,
    height: 300,
    width: 300,
  },
  title: {
    color: '#0f172a',
    fontSize: 24,
    fontWeight: '800',
    marginTop: 24,
  },
});
