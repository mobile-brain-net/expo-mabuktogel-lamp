import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  seedLampFixtures,
  seedLampRoom,
  type LampFixture,
  type LampRoom,
  type LampWatch,
  type LampWatchRow,
} from './lampTypes';

const STORAGE_KEY = 'mabuktogel.lamp.room.v1';

type LampSnapshot = {
  ready: boolean;
  room: LampRoom;
};

type Listener = () => void;

let room: LampRoom = seedLampRoom();
let ready = false;
let snapshot: LampSnapshot = { ready, room };
const listeners = new Set<Listener>();
let hydratePromise: Promise<void> | null = null;
let writeChain: Promise<void> = Promise.resolve();

function commit(next: LampRoom, isReady: boolean) {
  room = next;
  ready = isReady;
  snapshot = { ready, room };
  listeners.forEach((listener) => listener());
}

function persist() {
  const payload = JSON.stringify(room);
  writeChain = writeChain
    .then(() => AsyncStorage.setItem(STORAGE_KEY, payload))
    .then(() => undefined)
    .catch(() => undefined);
}

function makeRowId(): string {
  return `watch-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

function normalizeFixture(entry: unknown, fallback: LampFixture): LampFixture {
  if (!entry || typeof entry !== 'object') {
    return fallback;
  }
  const row = entry as Partial<LampFixture>;
  const watch: LampWatch = row.watch === 'evening' ? 'evening' : 'day';
  return {
    ...fallback,
    watch,
  };
}

function normalizeRoom(value: unknown): LampRoom {
  const seeded = seedLampRoom();
  if (!value || typeof value !== 'object') {
    return seeded;
  }
  const raw = value as Partial<LampRoom>;
  const fixtures = seedLampFixtures().map((fallback) => {
    const found = Array.isArray(raw.fixtures)
      ? raw.fixtures.find((item) => item && typeof item === 'object' && (item as LampFixture).id === fallback.id)
      : undefined;
    return normalizeFixture(found, fallback);
  });

  const rows: LampWatchRow[] = [];
  if (Array.isArray(raw.rows)) {
    for (const entry of raw.rows) {
      if (!entry || typeof entry !== 'object') {
        continue;
      }
      const row = entry as Partial<LampWatchRow>;
      if (
        typeof row.id !== 'string' ||
        typeof row.lampId !== 'string' ||
        typeof row.cornerLabel !== 'string' ||
        typeof row.lampName !== 'string' ||
        typeof row.at !== 'string' ||
        (row.watch !== 'day' && row.watch !== 'evening')
      ) {
        continue;
      }
      rows.push({
        id: row.id,
        lampId: row.lampId,
        cornerLabel: row.cornerLabel,
        lampName: row.lampName,
        watch: row.watch,
        at: row.at,
      });
    }
  }

  return { fixtures, rows };
}

export function subscribeLampRoom(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getLampSnapshot(): LampSnapshot {
  return snapshot;
}

export function hydrateLampRoom(): Promise<void> {
  if (!hydratePromise) {
    hydratePromise = loadLampRoom();
  }
  return hydratePromise;
}

async function loadLampRoom(): Promise<void> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      commit(seedLampRoom(), true);
      persist();
      return;
    }
    commit(normalizeRoom(JSON.parse(raw) as unknown), true);
  } catch {
    commit(seedLampRoom(), true);
  }
}

export function eveningLampCount(roomState: LampRoom): number {
  return roomState.fixtures.filter((fixture) => fixture.watch === 'evening').length;
}

export function windowIsDay(roomState: LampRoom): boolean {
  return eveningLampCount(roomState) === 0;
}

/** Put this lamp on the evening watch, or back on the day watch. Records a row. */
export function assignLampWatch(lampId: string, watch: LampWatch): LampFixture | null {
  const fixture = room.fixtures.find((row) => row.id === lampId);
  if (!fixture) {
    return null;
  }
  if (fixture.watch === watch) {
    return fixture;
  }

  const nextFixture: LampFixture = { ...fixture, watch };
  const row: LampWatchRow = {
    id: makeRowId(),
    lampId: fixture.id,
    cornerLabel: fixture.cornerLabel,
    lampName: fixture.lampName,
    watch,
    at: new Date().toISOString(),
  };
  commit(
    {
      fixtures: room.fixtures.map((item) => (item.id === lampId ? nextFixture : item)),
      rows: [row, ...room.rows],
    },
    ready,
  );
  persist();
  return nextFixture;
}

/** Every lamp back on day. The window shows day again. */
export function restoreLampDayWatches(): void {
  const fixtures = room.fixtures.map((fixture) => ({ ...fixture, watch: 'day' as const }));
  const changed = room.fixtures.filter((fixture) => fixture.watch === 'evening');
  const rows: LampWatchRow[] = changed.map((fixture) => ({
    id: makeRowId(),
    lampId: fixture.id,
    cornerLabel: fixture.cornerLabel,
    lampName: fixture.lampName,
    watch: 'day',
    at: new Date().toISOString(),
  }));
  commit(
    {
      fixtures,
      rows: [...rows, ...room.rows],
    },
    ready,
  );
  persist();
}
