import { lampColors } from '../theme/lampColors';
import type { LampFixture, LampWatchRow } from './lampTypes';

function escapeLampPage(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function renderLampRecordPage(input: {
  fixtures: readonly LampFixture[];
  rows: readonly LampWatchRow[];
  windowShowsDay: boolean;
}): string {
  const lampLines = input.fixtures
    .map((fixture) => {
      const watch = fixture.watch === 'evening' ? 'Evening' : 'Day';
      return `<li><span>${escapeLampPage(fixture.cornerLabel)} · ${escapeLampPage(fixture.lampName)}</span><em>${escapeLampPage(watch)}</em></li>`;
    })
    .join('');

  const rowLines =
    input.rows.length === 0
      ? '<p class="empty">No watch changes recorded yet.</p>'
      : `<ul>${input.rows
          .slice(0, 24)
          .map((row) => {
            const watch = row.watch === 'evening' ? 'Evening' : 'Day';
            return `<li><span>${escapeLampPage(row.cornerLabel)} · ${escapeLampPage(row.lampName)}</span><em>${escapeLampPage(watch)}</em></li>`;
          })
          .join('')}</ul>`;

  const windowLine = input.windowShowsDay
    ? 'The window still shows day. No evening lamp is on.'
    : 'The window is dark. Light sits only under evening lamps.';

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  body { margin: 0; padding: 24px 20px 48px; background: ${lampColors.field}; color: ${lampColors.mark}; font-family: sans-serif; }
  h1 { font-size: 28px; margin: 0 0 8px; }
  .lead { color: ${lampColors.warm}; font-size: 16px; line-height: 1.4; margin: 0 0 6px; }
  h2 { font-size: 13px; letter-spacing: 0.4px; text-transform: uppercase; color: ${lampColors.accent}; margin: 22px 0 0; }
  ul { list-style: none; padding: 0; margin: 0; }
  li { padding: 10px 0; border-top: 1px solid rgba(224,112,32,0.35); font-size: 17px; }
  em { font-style: normal; display: block; margin-top: 2px; color: ${lampColors.warm}; font-size: 13px; }
  .empty { color: ${lampColors.warm}; }
</style>
</head>
<body>
  <h1>Lamp record</h1>
  <p class="lead">${escapeLampPage(windowLine)}</p>
  <h2>Each lamp</h2>
  <ul>${lampLines}</ul>
  <h2>Watch changes</h2>
  ${rowLines}
</body>
</html>`;
}
