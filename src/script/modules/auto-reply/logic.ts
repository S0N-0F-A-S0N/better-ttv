import { getSnapchatStore } from '../../utils/snapchat';
import settings from '../../lib/settings';

export const RECENTLY_REPLIED_COOLDOWN = 5 * 60 * 1000; // 5 minutes

export function handleIncomingMessage(
  conversationId: string,
  recentlyReplied: Map<string, number>,
  conversationManager: any,
) {
  const now = Date.now();
  const lastReplyTime = recentlyReplied.get(conversationId);

  if (lastReplyTime && now - lastReplyTime < RECENTLY_REPLIED_COOLDOWN) {
    return; // Don't reply if we've replied recently
  }

  const message = settings.getSetting('AUTO_REPLY_MESSAGE');

  if (conversationManager && message) {
    const messagePayload = {
      content: message,
      contentType: 0, // 0 for text
      savePolicy: 2, // 'SAVED'
    };

    try {
      conversationManager.sendMessageWithContent(conversationId, messagePayload);
      recentlyReplied.set(conversationId, now);
    } catch (e) {
      console.error('[BetterSnap] Auto-Reply failed:', e);
    }
  }
}

export function processMessagingUpdate(
  previousConversations: any[] | null,
  currentConversations: any[],
  selfId: string,
  recentlyReplied: Map<string, number>,
) {
  if (!previousConversations) {
    return;
  }

  const store = getSnapchatStore();
  const getConversationManager = store.getState().messaging.client.getConversationManager;

  for (const conv of currentConversations) {
    const prevConv = previousConversations.find((p: any) => p.id === conv.id);
    if (!prevConv || !conv.latestMessage || conv.latestMessage.id === prevConv.latestMessage?.id) {
      continue;
    }

    const latestMessage = conv.latestMessage;
    if (latestMessage.senderId !== selfId && latestMessage.type === 'text') {
      const convManager = getConversationManager(conv.id);
      handleIncomingMessage(conv.id, recentlyReplied, convManager);
    }
  }
}
