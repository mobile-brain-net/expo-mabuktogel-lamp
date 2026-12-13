import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EveningRoomView, useLampRoom } from '../lamp';
import type { LampStackParamList } from '../navigation/LampNavigator';
import { lampColors } from '../theme/lampColors';

type Props = NativeStackScreenProps<LampStackParamList, 'EveningRoom'>;

export function EveningRoomScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { fixtures, eveningCount } = useLampRoom();

  const lead =
    eveningCount === 0
      ? 'Evening in this room is dark. No lamp is on the evening watch, so the floor has no pool.'
      : `Evening. The window is dark. ${eveningCount} ${eveningCount === 1 ? 'pool sits' : 'pools sit'} on the floor.`;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}
    >
      <EveningRoomView fixtures={fixtures} />
      <Text style={styles.lead}>{lead}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => navigation.navigate('LampList')}
        style={styles.link}
      >
        <Text style={styles.linkLabel}>Open lamps list</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        onPress={() => navigation.navigate('LampRecord')}
        style={styles.record}
      >
        <Text style={styles.recordLabel}>Open lamp record</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: lampColors.field,
  },
  lead: {
    color: lampColors.warm,
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 8,
    marginBottom: 18,
  },
  link: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 10,
  },
  linkLabel: {
    color: lampColors.mark,
    fontSize: 16,
    fontWeight: '700',
  },
  record: {
    borderColor: lampColors.accent,
    borderWidth: 1.5,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginHorizontal: 20,
  },
  recordLabel: {
    color: lampColors.mark,
    fontSize: 16,
    fontWeight: '700',
  },
});
