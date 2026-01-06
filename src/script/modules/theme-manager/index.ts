import settings from '../../lib/settings';

const STYLE_ID = 'bettersnap-custom-theme';

class ThemeManager {
  private styleElement: HTMLStyleElement | null = null;

  constructor() {
    this.init();
  }

  private init() {
    // Listen for setting changes
    settings.onChange((key) => {
      if (key === 'CUSTOM_THEME_ENABLED' || key === 'CUSTOM_THEME_COLOR') {
        this.applyTheme();
      }
    });
    // Apply theme on initial load
    this.applyTheme();
  }

  private applyTheme() {
    const enabled = settings.getSetting('CUSTOM_THEME_ENABLED');
    const color = settings.getSetting('CUSTOM_THEME_COLOR');

    if (!this.styleElement) {
      this.styleElement = document.createElement('style');
      this.styleElement.id = STYLE_ID;
      document.head.appendChild(this.styleElement);
    }

    if (!enabled || !color) {
      this.styleElement.innerHTML = '';
      return;
    }

    // These selectors are guesses based on common web app structures.
    // They might need to be adjusted for the specific Snapchat Web UI.
    const css = `
      :root {
        --bettersnap-theme-color-1: ${color};
      }

      /* Change chat bubble color for sent messages */
      div[class*="ChatMessage_chatMessage__"][style*="flex-end"] div[class*="ChatMessage_chatMessageContentContainer__"] {
        background-color: var(--bettersnap-theme-color-1) !important;
      }

      /* Change color of the header */
      div[class*="Header_main__"] {
        background-color: var(--bettersnap-theme-color-1) !important;
      }

      /* Change color of send button */
      button[class*="SendButton_sendButton__"] {
        background-color: var(--bettersnap-theme-color-1) !important;
      }
    `;
    this.styleElement.innerHTML = css;
  }
}

export default new ThemeManager();
