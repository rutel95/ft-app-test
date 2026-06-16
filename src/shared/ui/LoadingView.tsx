import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

type LoadingViewProps = {
  label?: string;
};

export function LoadingView({ label = 'Loading...' }: LoadingViewProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  label: {
    marginTop: 12,
  },
});
