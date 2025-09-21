import React from 'react';
import { Radio, Stack } from '@mantine/core';
import useSettingState from '../../../../hooks/useSettingState';
import useEffectiveSettingState from '../../../../hooks/useEffectiveSettingState';
import { BitmojiPresence } from '../../../../lib/constants';

const NAME = 'Bitmoji Presence';

const DEFAULT_NAME = 'Default';
const DEFAULT_DESCRIPTION = 'Do what Snapchat normally does.';

const HIDE_NAME = 'Invisible';
const HIDE_DESCRIPTION = 'Hide your bitmoji from chat.';

const MOBILE_NAME = 'Mobile';
const MOBILE_DESCRIPTION = 'Appear as if you are on mobile.';

function BitmojiSettings() {
  const [effectiveValue, setBitmojiPresence] = useEffectiveSettingState('BITMOJI_PRESENCE');
  const [stealthModeEnabled] = useSettingState('STEALTH_MODE');
  return (
    <Radio.Group label={NAME} value={effectiveValue} onChange={(value) => setBitmojiPresence(value as BitmojiPresence)}>
      <Stack>
        <Radio
          value={BitmojiPresence.DEFAULT}
          label={DEFAULT_NAME}
          description={DEFAULT_DESCRIPTION}
          disabled={stealthModeEnabled}
        />
        <Radio
          value={BitmojiPresence.MOBILE}
          label={MOBILE_NAME}
          description={MOBILE_DESCRIPTION}
          disabled={stealthModeEnabled}
        />
        <Radio
          value={BitmojiPresence.HIDE}
          label={HIDE_NAME}
          description={HIDE_DESCRIPTION}
          disabled={stealthModeEnabled}
        />
      </Stack>
    </Radio.Group>
  );
}

export default {
  name: [NAME, DEFAULT_NAME, HIDE_NAME],
  description: [DEFAULT_DESCRIPTION, HIDE_DESCRIPTION],
  component: BitmojiSettings,
  category: 'General',
};
