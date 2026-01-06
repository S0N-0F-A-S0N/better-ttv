import React from 'react';
import useSettingState from '../../../../hooks/useSettingState';
import { Switch } from '@mantine/core';

const NAME = 'Enhanced GIF Search';
const DESCRIPTION = 'Integrate a Giphy search engine directly into the chat input.';

function EnhancedGifSearch() {
  const [enabled, setEnabled] = useSettingState('ENHANCED_GIF_SEARCH_ENABLED');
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
  component: EnhancedGifSearch,
  category: 'v2 Features',
  tags: ['gif', 'giphy', 'tenor', 'image', 'search', 'chat'],
};
