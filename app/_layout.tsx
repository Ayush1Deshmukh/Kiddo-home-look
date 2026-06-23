import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet, View, Platform } from 'react-native';

export default function RootLayout() {
  return (
    <View style={styles.webFrame}>
      <View style={styles.appContainer}>
        {/* GestureHandlerRootView MUST wrap the entire app for FlashList and gestures to work */}
        <GestureHandlerRootView style={styles.root}>
          <Stack screenOptions={{ headerShown: false }} />
        </GestureHandlerRootView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  webFrame: {
    flex: 1,
    backgroundColor: Platform.OS === 'web' ? '#e2e8f0' : '#fff',
    alignItems: Platform.OS === 'web' ? 'center' : 'stretch',
    justifyContent: Platform.OS === 'web' ? 'center' : 'flex-start',
  },
  appContainer: {
    flex: 1,
    width: '100%',
    maxWidth: Platform.OS === 'web' ? 414 : '100%',
    maxHeight: Platform.OS === 'web' ? 896 : '100%',
    backgroundColor: '#fff',
    overflow: 'hidden',
    ...(Platform.OS === 'web' ? {
      borderRadius: 40,
      borderWidth: 8,
      borderColor: '#111',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      marginVertical: 20,
    } : {}),
  },
  root: { flex: 1 },
});
