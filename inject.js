(function () {
  "use strict";

  const MARKER = "【去AI味】";
  const WRAP_OPEN = "[去AI味]";
  const WRAP_CLOSE = "[/去AI味]";
  const RULE = `${MARKER}
一、保真第一（最高优先级）：原文的全部观点、重点、论据、数据、人名、时间、地点、场景、细节、例子，一条都不能少，信息量只增不减。只改「怎么说」，绝不改「说了什么」；拿不准的地方保留原文，宁可略留机器感，也绝不丢重点和细节。因为、所以、但、不过、而、并、接着、后来、比如、换句话说、另一方面等承担真实逻辑关系的连词是行文骨架，一律保留；只删纯凑数、删掉后逻辑关系与句义完全不变的空转连接词。

二、表达提质：去的不是文笔，是机器感。改后文字须比原文更精致、流畅、有质感，不得因去味而变得用词平淡、句式单调、内容浅白。选词准确有分寸，动词利落，抽象处补具体、关键处给画面；长短句交错、节奏有起伏，衔接自然不生硬，读来有呼吸、有余味。提质只在原文已有信息上打磨，不堆砌辞藻、不故作高深、不添油加醋。

三、真活人感，不是伪造的活人感（最关键）：去 AI 味最常见的失败，是删掉旧套话后换上一套「表演像人」的新套话——三个行业或场景整齐排队、破折号顿挫、反问连发、「我自己更在意」「说实话」式自我表态、结尾一记金句或故作留白、甚至故意写错别字和病句。这些和「综上所述」一样是模板，一眼假，只是从「端着」变成「演着」。真活人感来自：具体而不对称（给真知道的一两件事、确切数字或限制条件、一次「本想用 X 但样本不够改用 Y」的取舍，而非均分排比）；有判断、有边界（敢说「这个我没搞懂」「这里站不住」「两种做法各有代价」，承认局限、露出偏好，而非四平八稳句句正确）；句子跟着意思走（该长则长、该短则短，详略由重要性决定，节奏是内容自然带出的，不是拼出来的）；不表演情绪（情绪和立场是真实判断的副产品，不是往文字里撒语气词堆出来的）。改完做剥离测试：把「为了显得像人」的装饰全部拿掉，还剩多少是作者真要说的？拿掉就空了，说明是伪造的，重写。原文没有的真实经历、细节、情绪一律不得编造来「加人味」，宁可平实可信，绝不演一个活人。

四、避 AI 味：套话黑话（综上所述、总而言之、值得注意的是、不可否认、众所周知、随着…的发展、赋能、抓手、闭环、底层逻辑、意义重大、极大地、显著提升、彰显、奠定基础等）；成对关联骨架（看着是…可…、起先…后来…、嘴上说…转头…、等于把…、往前数…、直到…才…、不是…而是…、不仅…而且…更…、表面上看…往细里看…）及三连短句收尾、段尾总结升华、上价值、喊口号。删套话只删空壳不删内容：「值得注意的是 X」只删引导词，X 完整留下；改骨架靠换句式（改顺序、主语、视角、并句拆句），不靠删句子、不靠同义词轮换。

五、文风：现代书面白话，措辞考究、句法参差、带一点评点口气，恰好落在白话与文雅之间。文雅≠文言：不用「之、其、乃、遂、盖、迨」等文言虚字和「殪、簪笏、罗致」等冷僻词，不通篇半文半白，不堆砌成语与骈偶；也避免过俚词和网络梗。段落长短拉开、长短句交错，不做无意义重复，但不删有意义的呼应，不把关键句的含义又解释一遍。

直接给改后全文，不要解释改了什么，也不要复述本要求。`;
  const INJECT = WRAP_OPEN + "\n" + RULE + "\n" + WRAP_CLOSE + "\n";

  let enabled = false;
  const injectedSessions = new Map();

  window.addEventListener("message", (e) => {
    if (e && e.data && e.data.type === "HUMANWORD_STATE") {
      enabled = !!e.data.enabled;
      if (!enabled) injectedSessions.clear();
    }
  });

  function isChatApiUrl(urlString) {
    try {
      const pathname = new URL(urlString, location.href).pathname;
      return ["/api/v0/chat/completion", "/chat/completions", "/v1/chat/completions"].some((s) => pathname.includes(s));
    } catch (e) {
      return false;
    }
  }

  function getSessionKey(data) {
    const id = data && (data.chat_session_id || data.conversation_id || data.session_id || data.sessionId);
    if (id) return String(id);
    const m = location.pathname.match(/\/s\/([^/?#]+)/);
    return m ? m[1] : null;
  }

  function modifyBody(body, url) {
    if (!enabled || !body) return body;
    let data, isStr = false;
    if (typeof body === "string") {
      try { data = JSON.parse(body); isStr = true; } catch (e) { return body; }
    } else if (body && typeof body === "object") {
      data = body;
    } else {
      return body;
    }
    if (!data || typeof data !== "object") return body;

    const key = getSessionKey(data);
    if (key && injectedSessions.has(key)) return body;

    let changed = false;
    if (typeof data.prompt === "string" && data.prompt.indexOf(MARKER) === -1) {
      data.prompt = INJECT + data.prompt;
      changed = true;
    } else if (Array.isArray(data.messages)) {
      for (let i = data.messages.length - 1; i >= 0; i--) {
        const m = data.messages[i];
        if (m && m.role === "user" && typeof m.content === "string" && m.content.indexOf(MARKER) === -1) {
          m.content = INJECT + m.content;
          changed = true;
          break;
        }
      }
    }
    if (!changed) return body;
    if (key) injectedSessions.set(key, true);
    return isStr ? JSON.stringify(data) : data;
  }

  const XHR = window.XMLHttpRequest;
  if (XHR && XHR.prototype) {
    const origOpen = XHR.prototype.open;
    const origSend = XHR.prototype.send;
    XHR.prototype.open = function (method, url) {
      this.__deaiUrl = url;
      return origOpen.apply(this, arguments);
    };
    XHR.prototype.send = function (body) {
      if (isChatApiUrl(this.__deaiUrl)) arguments[0] = modifyBody(body, this.__deaiUrl);
      return origSend.apply(this, arguments);
    };
  }

  const origFetch = window.fetch;
  if (typeof origFetch === "function") {
    window.fetch = function (input, options) {
      const url = typeof input === "string" ? input : (input && input.url) || "";
      if (isChatApiUrl(url) && options && typeof options.body === "string") {
        options = Object.assign({}, options, { body: modifyBody(options.body, url) });
      }
      return origFetch.call(this, input, options);
    };
    for (const prop in origFetch) {
      if (Object.prototype.hasOwnProperty.call(origFetch, prop)) window.fetch[prop] = origFetch[prop];
    }
  }

  const HIDE_CLASS = "qu-aiwei-hide";
  const MARK_ATTR = "data-qu-aiwei-hid";
  function addStyle() {
    if (document.getElementById("qu-aiwei-style")) return;
    const s = document.createElement("style");
    s.id = "qu-aiwei-style";
    s.textContent = "." + HIDE_CLASS + "{display:none!important;}";
    (document.head || document.documentElement).appendChild(s);
  }
  function hideRange(textNode, start, end) {
    const s = Math.max(0, start), e = Math.min(end, textNode.nodeValue.length);
    if (e <= s) return;
    const range = document.createRange();
    range.setStart(textNode, s);
    range.setEnd(textNode, e);
    const span = document.createElement("span");
    span.className = HIDE_CLASS;
    try { range.surroundContents(span); } catch (err) {}
  }
  function hideMessage(closeNode) {
    let parent = closeNode.parentElement;
    if (!parent || parent.closest("[" + MARK_ATTR + "]")) return;
    let container = null;
    for (let el = parent; el && el !== document.body; el = el.parentElement) {
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let found = false;
      while (w.nextNode()) if (w.currentNode.nodeValue.includes(WRAP_OPEN)) { found = true; break; }
      if (found) { container = el; break; }
    }
    if (!container) return;
    container.setAttribute(MARK_ATTR, "1");
    const w = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    const jobs = [];
    let inBlock = false;
    while (w.nextNode()) {
      const tn = w.currentNode, v = tn.nodeValue || "";
      if (!inBlock) {
        const oi = v.indexOf(WRAP_OPEN), ci = v.indexOf(WRAP_CLOSE);
        if (oi >= 0 && ci > oi) { jobs.push([tn, 0, ci + WRAP_CLOSE.length]); break; }
        if (oi >= 0) { inBlock = true; jobs.push([tn, 0, v.length]); }
      } else {
        const ci = v.indexOf(WRAP_CLOSE);
        if (ci >= 0) { jobs.push([tn, 0, ci + WRAP_CLOSE.length]); break; }
        jobs.push([tn, 0, v.length]);
      }
    }
    jobs.forEach(([tn, s, e]) => hideRange(tn, s, e));
  }
  function hideInjected(node) {
    if (!node) return;
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.nodeValue && node.nodeValue.includes(WRAP_CLOSE)) hideMessage(node);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    const hits = [];
    while (w.nextNode()) if (w.currentNode.nodeValue && w.currentNode.nodeValue.includes(WRAP_CLOSE)) hits.push(w.currentNode);
    hits.forEach(hideMessage);
  }
  function startHiding() {
    addStyle();
    const root = document.body || document.documentElement;
    if (!root) return;
    hideInjected(root);
    new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "characterData") hideInjected(m.target);
        else m.addedNodes.forEach(hideInjected);
      }
    }).observe(root, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", startHiding);
  else startHiding();
})();
