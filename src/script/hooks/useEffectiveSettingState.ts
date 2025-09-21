import useSettingState from './useSettingState';
import { SettingId, BitmojiPresence } from '../lib/constants';

const STEALTH_OVERRIDES: Partial<Record<SettingId, any>> = {
  ALWAYS_PRESENT: true,
  BITMOJI_PRESENCE: BitmojiPresence.HIDE,
  PREVENT_STORY_READ_RECEIPTS: true,
  PREVENT_TYPING: true,
  PREVENT_TYPING_NOTIFICATION: true,
};

const AFFECTED_BY_STEALTH: SettingId[] = [
  'ALWAYS_PRESENT',
  'BITMOJI_PRESENCE',
  'PREVENT_STORY_READ_RECEIPTS',
  'PREVENT_TYPING',
  'PREVENT_TYPING_NOTIFICATION',
];

export default function useEffectiveSettingState<T extends SettingId>(key: T) {
  const [realValue, setRealValue] = useSettingState(key);
  const [stealthModeEnabled] = useSettingState('STEALTH_MODE');

  const isAffected = AFFECTED_BY_STEALTH.includes(key);

  if (stealthModeEnabled && isAffected) {
    const overrideValue = STEALTH_OVERRIDES[key];
    // Return the override value, but the original setter
    return [overrideValue, setRealValue] as const;
  }

  return [realValue, setRealValue] as const;
}
