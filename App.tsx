import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { hydrateLampRoom } from './src/lamp/lampStore';
import { LampNavigator } from './src/navigation/LampNavigator';
import { lampColors } from './src/theme/lampColors';

export default function App() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let live = true;
    hydrateLampRoom().finally(() => {
      if (live) {
        setOpen(true);
      }
    });
    return () => {
      live = false;
    };
  }, []);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        {open ? (
          <LampNavigator />
        ) : (
          <View style={styles.boot}>
            <ActivityIndicator color={lampColors.warm} />
          </View>
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: lampColors.field,
  },
  boot: {
    flex: 1,
    backgroundColor: lampColors.field,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
