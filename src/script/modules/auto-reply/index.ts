import settings from '../../lib/settings';
import Module from '../../lib/module';
import { getSnapchatStore } from '../../utils/snapchat';
import { processMessagingUpdate } from './logic';

class AutoReply extends Module {
  private recentlyReplied: Map<string, number> = new Map();
  private previousConversations: any[] | null = null;
  private isFirstUpdate = true;

  constructor() {
    super('Auto Reply');
    const store = getSnapchatStore();
    store.subscribe((storeState: any) => storeState.messaging, this.onMessagingUpdate.bind(this));
  }

  private onMessagingUpdate() {
    const enabled = settings.getSetting('AUTO_REPLY_ENABLED');
    const message = settings.getSetting('AUTO_REPLY_MESSAGE');

    if (!enabled || !message) {
      this.previousConversations = null;
      this.isFirstUpdate = true;
      this.recentlyReplied.clear();
      return;
    }

    const store = getSnapchatStore();
    const messagingState = store.getState().messaging;
    const currentConversations = messagingState?.conversations;
    const selfId = messagingState?.userProfile?.id;

    if (!currentConversations || !selfId) {
      return;
    }

    // On the first run after being enabled, we just store the state and don't process.
    if (this.isFirstUpdate) {
      this.previousConversations = JSON.parse(JSON.stringify(currentConversations));
      this.isFirstUpdate = false;
      return;
    }

    processMessagingUpdate(this.previousConversations, currentConversations, selfId, this.recentlyReplied);

    // Always update the previous state with a deep copy for the next comparison.
    this.previousConversations = JSON.parse(JSON.stringify(currentConversations));
  }
}

export default new AutoReply();
