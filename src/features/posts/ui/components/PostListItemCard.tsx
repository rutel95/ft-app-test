import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { PostListItem } from '../../domain/postTypes';

type PostListItemCardProps = {
  post: PostListItem;
  isFavorite: boolean;
  onPress: () => void;
};

export function PostListItemCard({ post, isFavorite, onPress }: PostListItemCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.card, isFavorite && styles.favoriteCard]}>
      <Image source={{ uri: post.image32 }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title}>
          {isFavorite ? '★ ' : ''}
          {post.title}
        </Text>
        <Text numberOfLines={2} style={styles.body}>
          {post.body}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  body: {
    color: '#475569',
    marginTop: 4,
  },
  card: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 12,
  },
  content: {
    flex: 1,
    marginLeft: 12,
  },
  favoriteCard: {
    backgroundColor: '#fffbeb',
    borderColor: '#f59e0b',
  },
  image: {
    borderRadius: 16,
    height: 32,
    width: 32,
  },
  title: {
    color: '#0f172a',
    fontSize: 16,
    fontWeight: '700',
  },
});
