import { Canvas, Path, Rect } from '@shopify/react-native-skia';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { lampColors } from '../theme/lampColors';
import { lampBodyPath, letterMPath, poolPath, windowPanePath } from './lampPath';
import type { LampFixture } from './lampTypes';

export const PLAN_HEIGHT = 420;

export type CornerHit = {
  lampId: string;
  x: number;
  y: number;
  size: number;
};

function cornerLayout(width: number, height: number): Record<LampFixture['corner'], { x: number; y: number }> {
  const inset = 56;
  return {
    'north-window': { x: inset, y: 108 },
    'east-wall': { x: width - inset, y: 108 },
    'south-door': { x: width - inset, y: height - 88 },
    'west-hearth': { x: inset, y: height - 88 },
  };
}

type Props = {
  fixtures: readonly LampFixture[];
  windowShowsDay: boolean;
};

export function RoomPlanView({ fixtures, windowShowsDay }: Props) {
  const { width: screenWidth } = useWindowDimensions();
  const width = Math.max(320, screenWidth);
  const height = PLAN_HEIGHT;
  const corners = cornerLayout(width, height);
  const floor = { x: 28, y: 72, w: width - 56, h: height - 108 };
  const pane = windowPanePath(width / 2 - 54, 78, 108, 52);
  const mark = letterMPath(width / 2 - 11, 18, 22);
  const evening = fixtures.filter((fixture) => fixture.watch === 'evening');
  const sky = windowShowsDay ? lampColors.daySky : lampColors.nightSky;

  return (
    <View style={[styles.wrap, { width, height }]}>
      <Canvas style={{ width, height }}>
        <Rect x={0} y={0} width={width} height={height} color={lampColors.field} />
        <Path path={mark} color={lampColors.mark} />
        <Rect x={floor.x} y={floor.y} width={floor.w} height={floor.h} color={lampColors.wall} />
        <Rect x={floor.x + 10} y={floor.y + 64} width={floor.w - 20} height={floor.h - 74} color={lampColors.floor} />
        <Path path={pane} color={sky} />
        {evening.map((fixture) => {
          const at = corners[fixture.corner];
          return (
            <Path
              key={`pool-${fixture.id}`}
              path={poolPath(at.x, at.y + 28, 46, 22)}
              color={lampColors.pool}
            />
          );
        })}
        {fixtures.map((fixture) => {
          const at = corners[fixture.corner];
          const on = fixture.watch === 'evening';
          return (
            <Path
              key={fixture.id}
              path={lampBodyPath(at.x, at.y, 28)}
              color={on ? lampColors.warm : lampColors.mark}
            />
          );
        })}
      </Canvas>
    </View>
  );
}

export function roomPlanCornerHits(screenWidth: number, fixtures: readonly LampFixture[]): CornerHit[] {
  const width = Math.max(320, screenWidth);
  const corners = cornerLayout(width, PLAN_HEIGHT);
  return fixtures.map((fixture) => ({
    lampId: fixture.id,
    x: corners[fixture.corner].x,
    y: corners[fixture.corner].y,
    size: 56,
  }));
}

const styles = StyleSheet.create({
  wrap: {
    alignSelf: 'center',
  },
});
