(function () {
    const title = document.querySelector("title")?.textContent || null;
    const url = location.href;

    if (!title) return;

    chrome.storage.local.set({
      [url]: {
        title,
        timestamp: Date.now()
      }
    });
})();
