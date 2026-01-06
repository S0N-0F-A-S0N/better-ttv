import React from 'react';
import useSettingState from '../../../../hooks/useSettingState';
import { Switch, Box, Text } from '@mantine/core';

const NAME = 'Stealth Mode Package';
const DESCRIPTION =
  'Enable a bundle of privacy settings with one click. This will override the individual settings below.';

function StealthMode() {
  const [enabled, setEnabled] = useSettingState('STEALTH_MODE');

  return (
    <Box>
      <Switch
        label={NAME}
        description={DESCRIPTION}
        checked={enabled}
        onChange={(event) => setEnabled(event.currentTarget.checked)}
      />
      <Text size="xs" c="dimmed" mt="xs">
        Enables: Always Present, Invisible Bitmoji, No Story Read Receipts, No Typing Indicators.
      </Text>
    </Box>
  );
}

export default {
  name: NAME,
  description: DESCRIPTION,
  component: StealthMode,
  category: 'v2 Features',
};
