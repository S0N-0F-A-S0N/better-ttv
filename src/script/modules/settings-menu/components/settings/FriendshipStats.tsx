import React from 'react';
import useSettingState from '../../../../hooks/useSettingState';
import { Switch } from '@mantine/core';

const NAME = 'Extended Friendship Stats';
const DESCRIPTION = 'Display more detailed statistics on friendship profiles.';

function FriendshipStats() {
  const [enabled, setEnabled] = useSettingState('FRIENDSHIP_STATS_ENABLED');
  return (
    <Switch
      label={NAME}
      description={DESCRIPTION}
      checked={enabled}
      onChange={(event) => setEnabled(event.currentTarget.checked)}
    />
  );
}

export default {
  name: NAME,
  description: DESCRIPTION,
  component: FriendshipStats,
  category: 'v2 Features',
  tags: ['friend', 'profile', 'stats', 'statistics', 'friendship'],
};
