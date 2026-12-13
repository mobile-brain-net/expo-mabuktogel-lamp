import { Skia } from '@shopify/react-native-skia';

export type BuiltLampPath = ReturnType<ReturnType<typeof Skia.PathBuilder.Make>['build']>;

export function lampPath(draw: (builder: ReturnType<typeof Skia.PathBuilder.Make>) => void): BuiltLampPath {
  const builder = Skia.PathBuilder.Make();
  draw(builder);
  return builder.build();
}

export function letterMPath(x: number, y: number, size: number): BuiltLampPath {
  const sx = (u: number) => x + (u / 100) * size;
  const sy = (u: number) => y + (u / 100) * size;
  return lampPath((b) => {
    b.moveTo(sx(8), sy(92));
    b.lineTo(sx(8), sy(8));
    b.lineTo(sx(28), sy(8));
    b.lineTo(sx(50), sy(52));
    b.lineTo(sx(72), sy(8));
    b.lineTo(sx(92), sy(8));
    b.lineTo(sx(92), sy(92));
    b.lineTo(sx(74), sy(92));
    b.lineTo(sx(74), sy(40));
    b.lineTo(sx(56), sy(78));
    b.lineTo(sx(44), sy(78));
    b.lineTo(sx(26), sy(40));
    b.lineTo(sx(26), sy(92));
    b.close();
  });
}

export function lampBodyPath(cx: number, cy: number, size: number): BuiltLampPath {
  const half = size / 2;
  return lampPath((b) => {
    b.moveTo(cx - half * 0.35, cy + half);
    b.lineTo(cx - half * 0.18, cy + half * 0.15);
    b.lineTo(cx - half * 0.55, cy - half * 0.15);
    b.lineTo(cx - half * 0.2, cy - half);
    b.lineTo(cx + half * 0.2, cy - half);
    b.lineTo(cx + half * 0.55, cy - half * 0.15);
    b.lineTo(cx + half * 0.18, cy + half * 0.15);
    b.lineTo(cx + half * 0.35, cy + half);
    b.close();
  });
}

export function poolPath(cx: number, cy: number, rx: number, ry: number): BuiltLampPath {
  return lampPath((b) => {
    b.moveTo(cx, cy - ry);
    b.quadTo(cx + rx, cy - ry, cx + rx, cy);
    b.quadTo(cx + rx, cy + ry, cx, cy + ry);
    b.quadTo(cx - rx, cy + ry, cx - rx, cy);
    b.quadTo(cx - rx, cy - ry, cx, cy - ry);
    b.close();
  });
}

export function windowPanePath(x: number, y: number, w: number, h: number): BuiltLampPath {
  return lampPath((b) => {
    b.moveTo(x, y + h);
    b.lineTo(x, y + 6);
    b.lineTo(x + 6, y);
    b.lineTo(x + w - 6, y);
    b.lineTo(x + w, y + 6);
    b.lineTo(x + w, y + h);
    b.close();
  });
}
