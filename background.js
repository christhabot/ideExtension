const ONE_DAY = 24 * 60 * 60 * 1000;

function cleanOldEntries() {
  chrome.storage.local.get(null, all => {
    const now = Date.now();
    const kills = {};

    for (const [key, value] of Object.entries(all)) {
      if (value.timestamp && (now - value.timestamp > ONE_DAY)) {
        kills[key] = null;
      }
    }

    if (Object.keys(kills).length > 0) {
      chrome.storage.local.remove(Object.keys(kills));
    }
  });
}

chrome.runtime.onMessageExternal.addListener((message, sender, sendResponse) => {
    cleanOldEntries();

    if (message.type === "getAtCoderTitle" && message.url) {
        chrome.storage.local.get([message.url], data => {
            const entry = data[message.url];
            sendResponse({ title: entry?.title || null });
        });
        return true;
    }
});
