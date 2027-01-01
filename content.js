(function () {
  "use strict";

  const TOGGLE_ID = "deai-toggle";
  let enabled = false;

  function notifyMain() {
    window.postMessage({ type: "HUMANWORD_STATE", enabled: enabled }, "*");
  }

  function renderToggle() {
    const el = document.getElementById(TOGGLE_ID);
    if (!el) return;
    el.classList.toggle("on", enabled);
    el.classList.toggle("off", !enabled);
    el.querySelector(".deai-state").textContent = enabled ? "开" : "关";
  }

  function buildToggle() {
    let el = document.getElementById(TOGGLE_ID);
    if (el) return el;
    el = document.createElement("div");
    el.id = TOGGLE_ID;
    el.className = "off";
    el.setAttribute("role", "button");
    el.tabIndex = 0;
    el.innerHTML = '<span>HumanWriting</span><span class="deai-state">关</span>';
    el.addEventListener("click", () => {
      enabled = !enabled;
      chrome.storage.sync.set({ deaiEnabled: enabled });
      renderToggle();
      notifyMain();
    });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); el.click(); }
    });
    (document.body || document.documentElement).appendChild(el);
    return el;
  }

  chrome.storage.sync.get({ deaiEnabled: false }, (d) => {
    enabled = !!d.deaiEnabled;
    renderToggle();
    notifyMain();
  });
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "sync" && changes.deaiEnabled) {
      enabled = !!changes.deaiEnabled.newValue;
      renderToggle();
      notifyMain();
    }
  });

  window.addEventListener("load", notifyMain);
  setTimeout(notifyMain, 300);

  try { console.log("[HumanWriting] 扩展脚本已加载: " + location.host + " | 开关状态: " + (enabled ? "开" : "关")); } catch (e) {}
  buildToggle();
  renderToggle();
})();
