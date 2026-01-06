import React from 'react';
import useSettingState from '../../../../hooks/useSettingState';
import { Switch, ColorPicker, Box, Text } from '@mantine/core';

const NAME = 'Custom Chat Themes';
const DESCRIPTION = 'Customize the appearance of your chats. (Experimental)';

function CustomChatThemes() {
  const [enabled, setEnabled] = useSettingState('CUSTOM_THEME_ENABLED');
  const [color, setColor] = useSettingState('CUSTOM_THEME_COLOR');

  return (
    <Box>
      <Switch
        label={NAME}
        description={DESCRIPTION}
        checked={enabled}
        onChange={(event) => setEnabled(event.currentTarget.checked)}
      />
      {enabled && (
        <Box mt="md">
          <Text size="sm" fw={500}>
            Primary Color
          </Text>
          <ColorPicker
            format="hex"
            value={color || '#7950f2'}
            onChange={setColor}
            withPicker={true}
            swatches={[
              '#25262b',
              '#868e96',
              '#fa5252',
              '#e64980',
              '#be4bdb',
              '#7950f2',
              '#4c6ef5',
              '#228be6',
              '#15aabf',
              '#12b886',
              '#40c057',
              '#82c91e',
              '#fab005',
              '#fd7e14',
            ]}
          />
        </Box>
      )}
    </Box>
  );
}

export default {
  name: NAME,
  description: DESCRIPTION,
  component: CustomChatThemes,
  category: 'v2 Features',
  tags: ['theme', 'color', 'custom', 'style', 'css'],
};
