import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DetailsScreen } from '../../features/posts/ui/DetailsScreen';
import { PostsScreen } from '../../features/posts/ui/PostsScreen';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Posts" component={PostsScreen} options={{ title: 'Posts' }} />
      <Stack.Screen
        name="PostDetails"
        component={DetailsScreen}
        options={{ title: 'Post details' }}
      />
    </Stack.Navigator>
  );
}
