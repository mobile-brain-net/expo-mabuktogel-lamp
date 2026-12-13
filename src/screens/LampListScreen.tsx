import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { assignLampWatch, useLampRoom } from '../lamp';
import type { LampStackParamList } from '../navigation/LampNavigator';
import { lampColors } from '../theme/lampColors';

type Props = NativeStackScreenProps<LampStackParamList, 'LampList'>;

export function LampListScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { fixtures } = useLampRoom();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 28, paddingHorizontal: 20, paddingTop: 12 }}
    >
      <Text style={styles.lead}>Corner, lamp, and whether it is for day or evening.</Text>
      {fixtures.map((fixture) => (
        <View key={fixture.id} style={styles.row}>
          <Text style={styles.corner}>{fixture.cornerLabel}</Text>
          <Text style={styles.lamp}>{fixture.lampName}</Text>
          <Text style={styles.watch}>{fixture.watch === 'evening' ? 'Evening' : 'Day'}</Text>
          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              onPress={() => assignLampWatch(fixture.id, 'day')}
              style={[styles.pick, fixture.watch === 'day' ? styles.pickOn : styles.pickOff]}
            >
              <Text style={[styles.pickText, fixture.watch === 'day' ? styles.pickTextOn : styles.pickTextOff]}>
                Day
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => assignLampWatch(fixture.id, 'evening')}
              style={[styles.pick, fixture.watch === 'evening' ? styles.pickOn : styles.pickOff]}
            >
              <Text
                style={[styles.pickText, fixture.watch === 'evening' ? styles.pickTextOn : styles.pickTextOff]}
              >
                Evening
              </Text>
            </Pressable>
          </View>
        </View>
      ))}
      <Pressable
        accessibilityRole="button"
        onPress={() => navigation.navigate('EveningRoom')}
        style={styles.link}
      >
        <Text style={styles.linkLabel}>Open evening room</Text>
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
    marginBottom: 16,
  },
  row: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(224,112,32,0.35)',
    paddingVertical: 14,
  },
  corner: {
    color: lampColors.mark,
    fontSize: 18,
    fontWeight: '700',
  },
  lamp: {
    color: lampColors.mark,
    fontSize: 16,
    marginTop: 2,
  },
  watch: {
    color: lampColors.warm,
    fontSize: 14,
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  pick: {
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1.5,
  },
  pickOn: {
    backgroundColor: lampColors.warm,
    borderColor: lampColors.warm,
  },
  pickOff: {
    backgroundColor: 'transparent',
    borderColor: lampColors.accent,
  },
  pickText: {
    fontSize: 15,
    fontWeight: '700',
  },
  pickTextOn: {
    color: lampColors.field,
  },
  pickTextOff: {
    color: lampColors.mark,
  },
  link: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 18,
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
  },
  recordLabel: {
    color: lampColors.mark,
    fontSize: 16,
    fontWeight: '700',
  },
});
