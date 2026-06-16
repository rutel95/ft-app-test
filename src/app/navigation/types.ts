import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Posts: undefined;
  PostDetails: {
    postId: number;
  };
};

export type PostsScreenProps = NativeStackScreenProps<RootStackParamList, 'Posts'>;
export type PostDetailsScreenProps = NativeStackScreenProps<RootStackParamList, 'PostDetails'>;
