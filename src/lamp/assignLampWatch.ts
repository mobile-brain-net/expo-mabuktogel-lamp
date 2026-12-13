import { assignLampWatch as writeLampWatch } from './lampStore';
import type { LampFixture, LampWatch } from './lampTypes';

export function assignLampWatch(lampId: string, watch: LampWatch): LampFixture | null {
  return writeLampWatch(lampId, watch);
}
