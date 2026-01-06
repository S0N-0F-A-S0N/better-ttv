import { describe, it, expect, vi, beforeEach } from 'vitest';
import { processMessagingUpdate, handleIncomingMessage } from './logic';
import * as settings from '../../lib/settings';
import * as snapchat from '../../utils/snapchat';

// Mock dependencies
vi.mock('../../lib/settings');
vi.mock('../../utils/snapchat');

const mockSendMessage = vi.fn();
const mockGetConversationManager = vi.fn(() => ({
  sendMessageWithContent: mockSendMessage,
}));

const mockGetState = vi.fn(() => ({
  messaging: {
    client: {
      getConversationManager: mockGetConversationManager,
    },
  },
}));

(snapchat.getSnapchatStore as vi.Mock).mockReturnValue({
  getState: mockGetState,
});

describe('Auto-Reply Logic', () => {
  let recentlyReplied: Map<string, number>;

  beforeEach(() => {
    vi.clearAllMocks();
    recentlyReplied = new Map();
    (settings.default.getSetting as vi.Mock).mockReturnValue('Test auto-reply');
  });

  const selfId = 'user-self';
  const friendId = 'user-friend';

  const createMockConversation = (id: string, latestMessageId: string, senderId: string) => ({
    id,
    latestMessage: {
      id: latestMessageId,
      senderId,
      type: 'text',
    },
  });

  it('should not reply if there are no new messages', () => {
    const conv1 = createMockConversation('conv1', 'msg1', friendId);
    const previousConversations = [conv1];
    const currentConversations = [conv1];

    processMessagingUpdate(previousConversations, currentConversations, selfId, recentlyReplied);

    expect(mockGetConversationManager).not.toHaveBeenCalled();
    expect(mockSendMessage).not.toHaveBeenCalled();
  });

  it('should reply to a new incoming message', () => {
    const conv1 = createMockConversation('conv1', 'msg1', friendId);
    const previousConversations = [conv1];
    const currentConversations = [createMockConversation('conv1', 'msg2', friendId)];

    processMessagingUpdate(previousConversations, currentConversations, selfId, recentlyReplied);

    expect(mockGetConversationManager).toHaveBeenCalledWith('conv1');
    expect(mockSendMessage).toHaveBeenCalledTimes(1);
  });

  it('should not reply to a new message sent by self', () => {
    const conv1 = createMockConversation('conv1', 'msg1', friendId);
    const previousConversations = [conv1];
    const currentConversations = [createMockConversation('conv1', 'msg2', selfId)];

    processMessagingUpdate(previousConversations, currentConversations, selfId, recentlyReplied);

    expect(mockGetConversationManager).not.toHaveBeenCalled();
  });

  it('should not reply if message is not text', () => {
    const conv1 = createMockConversation('conv1', 'msg1', friendId);
    const previousConversations = [conv1];
    const currentConversations = [
      {
        ...createMockConversation('conv1', 'msg2', friendId),
        latestMessage: { ...createMockConversation('conv1', 'msg2', friendId).latestMessage, type: 'sticker' },
      },
    ];

    processMessagingUpdate(previousConversations, currentConversations, selfId, recentlyReplied);

    expect(mockGetConversationManager).not.toHaveBeenCalled();
  });

  it('should handle multiple new messages correctly', () => {
    const conv1_old = createMockConversation('conv1', 'msg1', friendId);
    const conv2_old = createMockConversation('conv2', 'msgA', friendId);
    const previousConversations = [conv1_old, conv2_old];

    const conv1_new = createMockConversation('conv1', 'msg2', friendId);
    const conv2_new = createMockConversation('conv2', 'msgB', friendId);
    const currentConversations = [conv1_new, conv2_new];

    processMessagingUpdate(previousConversations, currentConversations, selfId, recentlyReplied);

    expect(mockSendMessage).toHaveBeenCalledTimes(2);
  });
});
