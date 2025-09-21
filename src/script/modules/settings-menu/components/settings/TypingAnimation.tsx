import React from 'react';
import { Switch } from '@mantine/core';
import useEffectiveSettingState from '../../../../hooks/useEffectiveSettingState';
import useSettingState from '../../../../hooks/useSettingState';

const NAME = 'Actively Typing Animation';
const DESCRIPTION = 'Let others know when you are typing.';

function TypingAnimation() {
  const [realValue, setEnabled] = useSettingState('PREVENT_TYPING');
  const [effectiveValue] = useEffectiveSettingState('PREVENT_TYPING');
  const [hideBitmoji] = useSettingState('HIDE_BITMOJI');
  const [stealthModeEnabled] = useSettingState('STEALTH_MODE');
  return (
    <Switch
      disabled={hideBitmoji || stealthModeEnabled}
      label={NAME}
      description={DESCRIPTION}
      checked={!effectiveValue}
      onChange={() => setEnabled(!realValue)}
    />
  );
}

export default {
  name: NAME,
  description: DESCRIPTION,
  component: TypingAnimation,
  category: 'General',
};
