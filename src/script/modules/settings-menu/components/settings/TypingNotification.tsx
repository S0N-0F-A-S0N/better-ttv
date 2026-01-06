import React from 'react';
import { Switch } from '@mantine/core';
import useEffectiveSettingState from '../../../../hooks/useEffectiveSettingState';
import useSettingState from '../../../../hooks/useSettingState';

const NAME = 'Started Typing Notification';
const DESCRIPTION = 'Let others know when you are typing by push-notification.';

function TypingNotifcation() {
  const [realValue, setEnabled] = useSettingState('PREVENT_TYPING_NOTIFICATION');
  const [effectiveValue] = useEffectiveSettingState('PREVENT_TYPING_NOTIFICATION');
  const [stealthModeEnabled] = useSettingState('STEALTH_MODE');
  return (
    <Switch
      label={NAME}
      description={DESCRIPTION}
      checked={!effectiveValue}
      onChange={() => setEnabled(!realValue)}
      disabled={stealthModeEnabled}
    />
  );
}

export default {
  name: NAME,
  description: DESCRIPTION,
  component: TypingNotifcation,
  category: 'General',
};
