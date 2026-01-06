import React from 'react';
import useSettingState from '../../../../hooks/useSettingState';
import { Switch } from '@mantine/core';

const NAME = 'Display All Premium Badges';
const DESCRIPTION = 'Show the premium badge for all Snapchat+ subscribers, regardless of their display settings.';

function PremiumBadges() {
  const [enabled, setEnabled] = useSettingState('SHOW_ALL_PREMIUM_BADGES');
  return <Switch label={NAME} description={DESCRIPTION} checked={enabled} onChange={() => setEnabled(!enabled)} />;
}

export default {
  name: NAME,
  description: DESCRIPTION,
  component: PremiumBadges,
  category: 'v2 Features',
};
