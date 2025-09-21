import React from 'react';
import { Switch } from '@mantine/core';
import useEffectiveSettingState from '../../../../hooks/useEffectiveSettingState';
import useSettingState from '../../../../hooks/useSettingState';

const NAME = 'Prevent Story View Receipts';
const DESCRIPTION = "Don't let others know you have viewed their story.";

function StoryReadReceipts() {
  const [realValue, setEnabled] = useSettingState('PREVENT_STORY_READ_RECEIPTS');
  const [effectiveValue] = useEffectiveSettingState('PREVENT_STORY_READ_RECEIPTS');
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
  component: StoryReadReceipts,
  category: 'General',
};
