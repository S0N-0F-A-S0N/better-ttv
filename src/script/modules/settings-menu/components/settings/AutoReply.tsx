import React from 'react';
import useSettingState from '../../../../hooks/useSettingState';
import { Switch, Textarea, Box } from '@mantine/core';

const NAME = 'Auto-Reply / Away Message';
const DESCRIPTION = 'Automatically reply to incoming messages when enabled.';

function AutoReply() {
  const [enabled, setEnabled] = useSettingState('AUTO_REPLY_ENABLED');
  const [message, setMessage] = useSettingState('AUTO_REPLY_MESSAGE');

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
          <Textarea
            label="Away Message"
            placeholder="I'm away right now, I'll get back to you later!"
            value={message || ''}
            onChange={(event) => setMessage(event.currentTarget.value)}
            autosize
            minRows={2}
          />
        </Box>
      )}
    </Box>
  );
}

export default {
  name: NAME,
  description: DESCRIPTION,
  component: AutoReply,
  category: 'v2 Features',
  tags: ['chat', 'message', 'auto', 'reply', 'away'],
};
