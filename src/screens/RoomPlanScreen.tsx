import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  assignLampWatch,
  restoreLampDayWatches,
  RoomPlanView,
  roomPlanCornerHits,
  useLampRoom,
} from '../lamp';
import type { LampStackParamList } from '../navigation/LampNavigator';
import { lampColors } from '../theme/lampColors';

type Props = NativeStackScreenProps<LampStackParamList, 'RoomPlan'>;

export function RoomPlanScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { width: screenWidth } = useWindowDimensions();
  const { fixtures, eveningCount, windowShowsDay } = useLampRoom();
  const hits = roomPlanCornerHits(screenWidth, fixtures);

  const lead = windowShowsDay
    ? 'Day is in the window. Choose which lamps are for evening.'
    : `${eveningCount} evening ${eveningCount === 1 ? 'lamp' : 'lamps'}. Light on the floor only there. The window is dark.`;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}
    >
      <View>
        <RoomPlanView fixtures={fixtures} windowShowsDay={windowShowsDay} />
        {hits.map((hit) => {
          const fixture = fixtures.find((row) => row.id === hit.lampId);
          if (!fixture) {
            return null;
          }
          return (
            <Pressable
              key={hit.lampId}
              accessibilityRole="button"
              accessibilityLabel={`${fixture.cornerLabel}, ${fixture.lampName}, ${fixture.watch}`}
              onPress={() =>
                assignLampWatch(fixture.id, fixture.watch === 'evening' ? 'day' : 'evening')
              }
              style={[
                styles.hit,
                {
                  left: hit.x - hit.size / 2,
                  top: hit.y - hit.size / 2,
                  width: hit.size,
                  height: hit.size,
                },
              ]}
            />
          );
        })}
      </View>

      <View style={styles.content}>
        <Text style={styles.count}>
          {windowShowsDay ? 'Window: day' : 'Window: dark'}
        </Text>
        <Text style={styles.notice}>{lead}</Text>
        <Text style={styles.hint}>Tap a corner on the plan to put that lamp on evening, or back on day.</Text>

        <Pressable
          accessibilityRole="button"
          onPress={() => restoreLampDayWatches()}
          style={styles.ghost}
        >
          <Text style={styles.ghostLabel}>All lamps on day</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('LampList')}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Open lamps list</Text>
        </Pressable>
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
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: lampColors.field,
  },
  hit: {
    position: 'absolute',
  },
  content: {
    paddingHorizontal: 20,
  },
  count: {
    color: lampColors.mark,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 4,
  },
  notice: {
    color: lampColors.warm,
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 8,
  },
  hint: {
    color: lampColors.mark,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 18,
    opacity: 0.8,
  },
  ghost: {
    borderColor: lampColors.mark,
    borderWidth: 1.5,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 14,
  },
  ghostLabel: {
    color: lampColors.mark,
    fontSize: 16,
    fontWeight: '700',
  },
  link: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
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
