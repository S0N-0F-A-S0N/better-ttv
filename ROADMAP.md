# BetterSnap v2 Feature Roadmap

This document tracks the progress of new features planned for BetterSnap v2.

## Status Key
- ✅ **Done:** Implemented, tested, and refactored.
- ⚠️ **Implemented (with caveats):** Implemented, but relies on unstable methods (e.g., guessed API structures or CSS selectors) and may break with Snapchat updates.
- 💡 **Future Idea / Not Started:** Planned or considered, but not yet implemented.

---

## Phase 1: Client-Side Features

### Implemented Features

*   **🤫 "Stealth Mode" Package:** ✅ Done. A single switch that enables a bundle of privacy settings at once. The UI has been refactored to handle overrides gracefully without overwriting user's saved preferences.
*   **🤖 Auto-Reply / Away Messages:** ✅ Done. Automatically reply to incoming messages with a custom message. The core logic has been fixed and is covered by unit tests.
*   **😂 Enhanced GIF/Sticker Search:** ✅ Done. Integrates Giphy directly into the chat. The UX has been improved to use a built-in public API key instead of requiring users to provide their own.
*   **🎨 Custom Chat Themes:** ⚠️ Implemented (with caveats). Allows users to set a custom primary color for the chat UI. Relies on guessed CSS selectors, which may be fragile.
*   **📊 Friendship Stats:** ⚠️ Implemented (with caveats). Displays the "friendship started" date on friend profiles. Relies on intercepting network requests and injecting into the DOM, which may be fragile.
*   **⭐ Premium Badges:** ⚠️ Implemented (with caveats). Displays the "premium" badge on user profiles, regardless of their settings. Relies on a guessed structure for the friends list API response.

### Future Ideas / Not Started

*   **📍 Location Spoofing:** 💡 Future Idea. A map integration that would let you set a custom location on the Snap Map.
*   **👀 "Who Viewed My Profile":** 💡 Future Idea. A classic social media feature. Would likely require a server-side component.
*   **📅 "On This Day":** 💡 Future Idea. A feature that would show you your snaps and stories from the same day in previous years. Would require a server-side component.
*   **🗣️ Group Chat Power-Ups:** 💡 Future Idea. Enhance group chats with features like creating polls, @mentions, or pinning messages.
*   **📈 Snap Score Tracker:** 💡 Future Idea. A utility to track your friends' Snap Scores over time. Would require a server-side component.
*   **⌨️ Custom Hotkeys:** 💡 Future Idea. Create custom keyboard shortcuts for common actions.
*   **Advanced Search Filters:** 💡 Future Idea. Supercharge the chat search with filters for date ranges, specific senders, or media.
*   **📌 Pinned Conversations:** 💡 Future Idea. Pin your most important chats to the top of your conversation list.
*   **🌐 Inline Message Translator:** 💡 Future Idea. A simple button to translate messages from other languages directly within the chat window.
*   **🎨 "Remix" Snaps:** 💡 Future Idea. "Remix" your friends' snaps by adding your own text, doodles, or stickers.
*   **🎵 "Now Playing" Status:** 💡 Future Idea. Automatically share what you're listening to on Spotify or Apple Music as a status.
*   **🤖 AI-Powered "Smart Replies":** 💡 Future Idea. Get suggestions for quick replies to messages.
*   **✨ Custom "Friend Emojis":** 💡 Future Idea. Change the default friend emojis to any emoji you want.

---

## Phase 2: Server-Side & Advanced Features (Future)

These features would require a backend server component, increasing complexity.

*   **⏱️ Reliable Message Scheduler:** 💡 Future Idea. A server-backed scheduler to send messages even when the browser is closed.
*   **📥 Export Chat History:** 💡 Future Idea. A server-backed feature to save your chat history with a specific friend as a text or JSON file.
*   **🔄 Multi-Account Manager:** 💡 Future Idea. An easy way to switch between multiple Snapchat accounts.
*   **🕵️ "Un-send" without a Trace:** 💡 Future Idea. An experimental feature to delete a sent message without leaving a notification.
*   **🕰️ "Time Machine" for Stories:** 💡 Future Idea. An experimental, server-backed feature to access and display a friend's story after the 24-hour window.
*   **🔍 "Mutual Friends" Explorer:** 💡 Future Idea. A server-backed feature to see a list of mutual friends with someone.
