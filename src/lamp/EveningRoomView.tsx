import { Canvas, Path, Rect } from '@shopify/react-native-skia';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { lampColors } from '../theme/lampColors';
import { lampBodyPath, lampPath, letterMPath, poolPath, windowPanePath } from './lampPath';
import type { LampFixture } from './lampTypes';

const EVENING_HEIGHT = 420;

function cornerLayout(width: number, height: number): Record<LampFixture['corner'], { x: number; y: number }> {
  const inset = 64;
  return {
    'north-window': { x: inset, y: 118 },
    'east-wall': { x: width - inset, y: 118 },
    'south-door': { x: width - inset, y: height - 78 },
    'west-hearth': { x: inset, y: height - 78 },
  };
}

function hearthPath(x: number, y: number, w: number, h: number) {
  return lampPath((b) => {
    b.moveTo(x, y + h);
    b.lineTo(x, y + 10);
    b.lineTo(x + 10, y);
    b.lineTo(x + w - 10, y);
    b.lineTo(x + w, y + 10);
    b.lineTo(x + w, y + h);
    b.close();
  });
}

type Props = {
  fixtures: readonly LampFixture[];
};

export function EveningRoomView({ fixtures }: Props) {
  const { width: screenWidth } = useWindowDimensions();
  const width = Math.max(320, screenWidth);
  const height = EVENING_HEIGHT;
  const corners = cornerLayout(width, height);
  const evening = fixtures.filter((fixture) => fixture.watch === 'evening');
  const mark = letterMPath(width / 2 - 11, 16, 22);
  const pane = windowPanePath(width / 2 - 58, 80, 116, 56);
  const hearth = hearthPath(40, height - 118, 72, 42);

  return (
    <View style={[styles.wrap, { width, height }]}>
      <Canvas style={{ width, height }}>
        <Rect x={0} y={0} width={width} height={height} color={lampColors.field} />
        <Path path={mark} color={lampColors.mark} />
        <Rect x={22} y={68} width={width - 44} height={height - 92} color={lampColors.wall} />
        <Rect x={34} y={148} width={width - 68} height={height - 186} color={lampColors.floor} />
        <Path path={pane} color={lampColors.nightSky} />
        <Path path={hearth} color={lampColors.accent} />
        {evening.map((fixture) => {
          const at = corners[fixture.corner];
          return (
            <Path
              key={`pool-${fixture.id}`}
              path={poolPath(at.x, at.y + 24, 52, 26)}
              color={lampColors.poolCore}
            />
          );
        })}
        {fixtures.map((fixture) => {
          const at = corners[fixture.corner];
          const on = fixture.watch === 'evening';
          return (
            <Path
              key={fixture.id}
              path={lampBodyPath(at.x, at.y, on ? 32 : 24)}
              color={on ? lampColors.warm : '#5A3030'}
            />
          );
        })}
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignSelf: 'center',
  },
});
