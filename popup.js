(function () {
  "use strict";
  const el = document.getElementById("p-toggle");
  const btn = document.getElementById("theme-btn");
  function applyTheme(t) {
    const dark = t === "dark";
    document.body.classList.toggle("dark", dark);
    document.body.classList.toggle("light", !dark);
    btn.textContent = dark ? "浅色" : "深色";
  }
  chrome.storage.sync.get({ deaiEnabled: false, deaiTheme: "light" }, (d) => {
    el.checked = !!d.deaiEnabled;
    applyTheme(d.deaiTheme);
  });
  el.addEventListener("change", () => chrome.storage.sync.set({ deaiEnabled: el.checked }));
  btn.addEventListener("click", () => {
    const next = document.body.classList.contains("dark") ? "light" : "dark";
    applyTheme(next);
    chrome.storage.sync.set({ deaiTheme: next });
  });
})();
