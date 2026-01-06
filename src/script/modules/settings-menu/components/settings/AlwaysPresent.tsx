import React from 'react';
import { Switch } from '@mantine/core';
import useEffectiveSettingState from '../../../../hooks/useEffectiveSettingState';
import useSettingState from '../../../../hooks/useSettingState';

const NAME = 'Always Present';
const DESCRIPTION = "Bypass Snapchat's presence detection.";

function AlwaysPresent() {
  const [realValue, setEnabled] = useSettingState('ALWAYS_PRESENT');
  const [effectiveValue] = useEffectiveSettingState('ALWAYS_PRESENT');
  const [stealthModeEnabled] = useSettingState('STEALTH_MODE');

  return (
    <Switch
      label={NAME}
      description={DESCRIPTION}
      checked={effectiveValue}
      onChange={() => setEnabled(!realValue)}
      disabled={stealthModeEnabled}
    />
  );
}

export default {
  name: NAME,
  description: DESCRIPTION,
  component: AlwaysPresent,
  category: 'General',
};
