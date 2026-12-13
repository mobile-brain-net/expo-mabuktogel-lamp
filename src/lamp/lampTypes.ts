export type LampCorner = 'north-window' | 'east-wall' | 'south-door' | 'west-hearth';

export type LampWatch = 'day' | 'evening';

export type LampFixture = {
  id: string;
  corner: LampCorner;
  cornerLabel: string;
  lampName: string;
  watch: LampWatch;
};

export type LampWatchRow = {
  id: string;
  lampId: string;
  cornerLabel: string;
  lampName: string;
  watch: LampWatch;
  at: string;
};

export type LampRoom = {
  fixtures: LampFixture[];
  rows: LampWatchRow[];
};

export function lampCornerOrder(): LampCorner[] {
  return ['north-window', 'east-wall', 'south-door', 'west-hearth'];
}

export function seedLampFixtures(): LampFixture[] {
  return [
    {
      id: 'lamp-north-globe',
      corner: 'north-window',
      cornerLabel: 'North window',
      lampName: 'Paper globe',
      watch: 'day',
    },
    {
      id: 'lamp-east-arm',
      corner: 'east-wall',
      cornerLabel: 'East wall',
      lampName: 'Brass arm',
      watch: 'day',
    },
    {
      id: 'lamp-south-stem',
      corner: 'south-door',
      cornerLabel: 'South door',
      lampName: 'Floor stem',
      watch: 'day',
    },
    {
      id: 'lamp-west-shade',
      corner: 'west-hearth',
      cornerLabel: 'West hearth',
      lampName: 'Table shade',
      watch: 'day',
    },
  ];
}

export function seedLampRoom(): LampRoom {
  return {
    fixtures: seedLampFixtures(),
    rows: [],
  };
}
