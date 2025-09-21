import Patch from '../lib/patch';
import settings from '../lib/settings';

const STORY_READ_RECEIPT_REGEX = /\/readreceipt-indexer\/batchuploadreadreceipts/;
const FRIENDS_LIST_REGEX = /\/loq\/v1\/friends/;
const PROFILE_INFO_REGEX = /\/loq\/v1\/friend_info/;

const PROFILE_CONTAINER_SELECTOR = 'div[class*="FriendshipProfile_profileContainer__"]';

class WindowFetch extends Patch {
  private friendshipObserver: MutationObserver | null = null;

  constructor() {
    super('Window Fetch');
  }

  private performStatsInjection(container: Element, timestamp: number) {
    if (container.querySelector('.bettersnap-stats')) {
      return; // Already injected
    }
    const statsElement = document.createElement('div');
    statsElement.className = 'bettersnap-stats';
    const date = new Date(timestamp * 1000);
    const formattedDate = date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    statsElement.innerHTML = `
      <div style="padding: 10px; text-align: center; border-top: 1px solid #eee; margin-top: 10px;">
        <p style="font-weight: bold; margin: 0; color: #999; font-size: 12px; text-transform: uppercase;">Friendship Started</p>
        <p style="margin: 0; color: #000; font-size: 14px;">${formattedDate}</p>
      </div>
    `;
    container.appendChild(statsElement);
  }

  private injectFriendshipStats(timestamp: number) {
    if (this.friendshipObserver) {
      this.friendshipObserver.disconnect();
    }

    // Check if the element already exists
    const existingContainer = document.querySelector(PROFILE_CONTAINER_SELECTOR);
    if (existingContainer) {
      this.performStatsInjection(existingContainer, timestamp);
      return;
    }

    // If not, observe the DOM for it to appear
    this.friendshipObserver = new MutationObserver((mutations, obs) => {
      const profileContainer = document.querySelector(PROFILE_CONTAINER_SELECTOR);
      if (profileContainer) {
        this.performStatsInjection(profileContainer, timestamp);
        obs.disconnect();
      }
    });

    this.friendshipObserver.observe(document.body, { childList: true, subtree: true });
  }

  patch() {
    const self = this;
    window.fetch = new Proxy(window.fetch, {
      apply(target, thisArg, [request, ...rest]: [Request, AbortSignal]) {
        const result = Reflect.apply(target, thisArg, [request, ...rest]);
        const url = request.url;

        if (settings.getSetting('SHOW_ALL_PREMIUM_BADGES') && FRIENDS_LIST_REGEX.test(url)) {
          return result.then(async (response) => {
            if (!response.ok) return response;
            try {
              const json = await response.json();
              const friends = json.friends || json;
              if (Array.isArray(friends)) {
                friends.forEach((friend: any) => {
                  if (friend.plusSubscriberInfo && friend.plusSubscriberInfo.isSubscribed) {
                    friend.plusSubscriberInfo.badgeVisibility = 'ALWAYS_VISIBLE';
                  }
                });
              }
              const body = JSON.stringify(json);
              return new Response(body, {
                status: response.status,
                statusText: response.statusText,
                headers: response.headers,
              });
            } catch (e) {
              return response;
            }
          });
        }

        if (settings.getSetting('FRIENDSHIP_STATS_ENABLED') && PROFILE_INFO_REGEX.test(url)) {
          result.then(async (response) => {
            if (!response.ok) return;
            try {
              const data = await response.clone().json();
              if (data.friendship_created_timestamp) {
                self.injectFriendshipStats(data.friendship_created_timestamp);
              }
            } catch (e) {
              /* ignore */
            }
          });
        }

        if (settings.getSetting('PREVENT_STORY_READ_RECEIPTS') && STORY_READ_RECEIPT_REGEX.test(url)) {
          return new Promise((resolve) => resolve(new Response(null, { status: 200 })));
        }

        return result;
      },
    });
  }
}

export default new WindowFetch();
