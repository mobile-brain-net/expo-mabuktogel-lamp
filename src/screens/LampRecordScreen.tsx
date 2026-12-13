import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

import { renderLampRecordPage, useLampRoom } from '../lamp';
import { lampColors } from '../theme/lampColors';

export function LampRecordScreen() {
  const { fixtures, rows, windowShowsDay } = useLampRoom();
  const html = renderLampRecordPage({ fixtures, rows, windowShowsDay });

  return (
    <WebView
      source={{ html }}
      originWhitelist={['about:blank']}
      javaScriptEnabled={false}
      domStorageEnabled={false}
      setSupportMultipleWindows={false}
      allowFileAccess={false}
      onShouldStartLoadWithRequest={(request) => request.url === 'about:blank'}
      style={styles.page}
    />
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: lampColors.field,
  },
});
