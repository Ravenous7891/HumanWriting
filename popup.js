(function () {
  "use strict";
  const el = document.getElementById("p-toggle");
  chrome.storage.sync.get({ deaiEnabled: false }, (d) => { el.checked = !!d.deaiEnabled; });
  el.addEventListener("change", () => chrome.storage.sync.set({ deaiEnabled: el.checked }));
})();
