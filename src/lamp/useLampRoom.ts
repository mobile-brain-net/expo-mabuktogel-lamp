import { useSyncExternalStore } from 'react';

import { eveningLampCount, getLampSnapshot, subscribeLampRoom, windowIsDay } from './lampStore';
import type { LampFixture, LampWatchRow } from './lampTypes';

export function useLampRoom(): {
  ready: boolean;
  fixtures: readonly LampFixture[];
  eveningFixtures: readonly LampFixture[];
  dayFixtures: readonly LampFixture[];
  rows: readonly LampWatchRow[];
  eveningCount: number;
  windowShowsDay: boolean;
} {
  const snapshot = useSyncExternalStore(subscribeLampRoom, getLampSnapshot, getLampSnapshot);
  const fixtures = snapshot.room.fixtures;
  const eveningFixtures = fixtures.filter((fixture) => fixture.watch === 'evening');
  const dayFixtures = fixtures.filter((fixture) => fixture.watch === 'day');

  return {
    ready: snapshot.ready,
    fixtures,
    eveningFixtures,
    dayFixtures,
    rows: snapshot.room.rows,
    eveningCount: eveningLampCount(snapshot.room),
    windowShowsDay: windowIsDay(snapshot.room),
  };
}
