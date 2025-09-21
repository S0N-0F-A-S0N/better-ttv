import React from 'react';
import ReactDOM from 'react-dom';
import settings from '../../lib/settings';
import Module from '../../lib/module';
import { logInfo } from '../../lib/debug';
import { getSnapchatStore } from '../../utils/snapchat';
import GifModal from './components/GifModal';

const CHAT_INPUT_BUTTON_BAR_SELECTOR = 'div[class*="ChatInput_chatInput__"] > div[class*="ChatInput_actions__"]';
const GIF_MODAL_CONTAINER_ID = 'bettersnap-gif-modal-container';

class GifSearch extends Module {
  private observer: MutationObserver | null = null;
  private modalOpen = false;

  constructor() {
    super('Enhanced GIF Search');
    this.init();
  }

  private init() {
    if (settings.getSetting('ENHANCED_GIF_SEARCH_ENABLED')) {
      this.observeChatInput();
    }
    settings.on('ENHANCED_GIF_SEARCH_ENABLED.setting:update', (value) => {
      if (value) {
        this.observeChatInput();
      } else {
        this.disconnectObserver();
      }
    });
  }

  private observeChatInput() {
    this.disconnectObserver();
    this.observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.addedNodes.length > 0) {
          const buttonBar = document.querySelector(CHAT_INPUT_BUTTON_BAR_SELECTOR);
          if (buttonBar && !buttonBar.querySelector('.bettersnap-gif-button')) {
            this.injectGifButton(buttonBar as HTMLElement);
          }
        }
      }
    });

    this.observer.observe(document.body, { childList: true, subtree: true });
  }

  private injectGifButton(buttonBar: HTMLElement) {
    logInfo('Injecting GIF button...');
    const gifButton = document.createElement('button');
    gifButton.className = 'bettersnap-gif-button';

    gifButton.style.background = 'transparent';
    gifButton.style.border = 'none';
    gifButton.style.padding = '0';
    gifButton.style.display = 'flex';
    gifButton.style.alignItems = 'center';
    gifButton.style.justifyContent = 'center';
    gifButton.style.cursor = 'pointer';
    gifButton.style.width = '32px';
    gifButton.style.height = '32px';

    gifButton.innerHTML = `
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#AEAEB2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 8V7c0-1.1.9-2 2-2h2c1.1 0 2 .9 2 2v1"></path>
        <path d="M12.5 12H14v-1h-1.5v1zm-2 0h1.5v-1H10.5v1zM8 12v1.5c0 .8.7 1.5 1.5 1.5h.5v-3h-2zm8 0v3h-2v-3h2z"></path>
        <path d="M4 7.5A2.5 2.5 0 016.5 5h11A2.5 2.5 0 0120 7.5v9a2.5 2.5 0 01-2.5 2.5h-11A2.5 2.5 0 014 16.5v-9z"></path>
      </svg>
    `;

    gifButton.onclick = () => this.toggleGifModal(true);

    buttonBar.insertBefore(gifButton, buttonBar.lastChild);
  }

  private toggleGifModal(show: boolean) {
    this.modalOpen = show;
    let modalContainer = document.getElementById(GIF_MODAL_CONTAINER_ID);
    if (show) {
      if (!modalContainer) {
        modalContainer = document.createElement('div');
        modalContainer.id = GIF_MODAL_CONTAINER_ID;
        document.body.appendChild(modalContainer);
      }
      ReactDOM.render(
        React.createElement(GifModal, {
          isOpen: this.modalOpen,
          onClose: () => this.toggleGifModal(false),
          onGifSelect: this.onGifSelect.bind(this),
        }),
        modalContainer,
      );
    } else if (modalContainer) {
      ReactDOM.unmountComponentAtNode(modalContainer);
      modalContainer.remove();
    }
  }

  private onGifSelect(gifUrl: string) {
    this.toggleGifModal(false);
    logInfo(`Selected GIF: ${gifUrl}`);

    const conversationIdMatch = window.location.pathname.match(/\/chat\/([^/]+)/);
    if (!conversationIdMatch || !conversationIdMatch[1]) {
      console.error('[BetterSnap] Could not determine active conversation ID from URL.');
      return;
    }
    const conversationId = conversationIdMatch[1];

    const store = getSnapchatStore();
    const conversationManager = store.getState().messaging.client.getConversationManager(conversationId);

    if (conversationManager) {
      const messagePayload = { content: gifUrl, contentType: 0, savePolicy: 2 };
      try {
        conversationManager.sendMessageWithContent(conversationId, messagePayload);
      } catch (e) {
        console.error('[BetterSnap] Sending GIF failed:', e);
      }
    }
  }

  private disconnectObserver() {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    document.querySelectorAll('.bettersnap-gif-button').forEach((btn) => btn.remove());
  }
}

export default new GifSearch();
