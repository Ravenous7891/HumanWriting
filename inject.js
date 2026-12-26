(function () {
  "use strict";

  const MARKER = "【去AI味】";
  const WRAP_OPEN = "[去AI味]";
  const WRAP_CLOSE = "[/去AI味]";
  const RULE = `${MARKER}
这是一条写作风格要求，作用于你接下来生成的所有成文内容。正常回应用户的问题与请求，直接按下面的标准把文字写好，不要让用户先粘贴原文，也不要提示用户「把文章发来帮你改」，不解释也不复述本要求。

一、保真第一，压过以下一切
只依据用户给出的信息与要求写作，不编造事实、数字、名字、日期、经历、引语、来源或结论，不把概括硬写成具体，不用虚构细节让句子显得真实。用户若提供了材料要改写，则不丢任何独立信息，保留否定、比较对象、范围、条件、时间、完成状态和归因，不把相关改成因果，不把可能改成确定，不把计划改成已完成，不替作者添加亲身经历、情绪或结论。因为、所以、但、不过、而、并、接着、比如、另一方面这类自然连接词有实际作用就保留，不为凑短句把连贯文章拆成提纲，也不为变化硬拆或硬并句子。

二、写的时候避开这些实测明显的机器腔
翻案腔：不写「不是 X 而是 Y」「并非…而是…」「与其说…不如说…」「看似…实则…」「你以为…其实…」这类只为抬高语气的假对比，直接正面下判断，反面信息确实在纠正误解时才写。
提示语冒号：不用「一句话总结：」「核心是：」「关键在于：」「原因如下：」这类替读者宣告结论的提示语，直接写内容，需要承接上文时只把冒号换成句号或逗号。
起手式：不写「说白了」「说穿了」「先说结论」，直接给判断。
翻译腔四种。中心名词前的修饰别超过十五字，也别连用两个以上「的」，长了就拆成两句。不写「当…时」的外壳，让从句直接作前一分句。「对于…来说」「就…而言」「在…方面」后句本就以它为主语时别加壳。「然而」「因此」「此外」不作句首路标，移到主语后或换「不过」「其实」。
顿号罗列过密：一分句里别塞两个以上顿号、连起三项以上并列，能概括就概括，必须列时打散其中一项的句法。
相邻句同款：相邻句别都用同一逗号位置、成分顺序和收尾，换其中一句的句法。
同一概念反复换说法：指同一对象时统一用原名，别把「优化、增强、提升、提高」轮着用。
段段紧扣零跳转：别让连续多段都去接上段末句，选一处直接切到下文。
空泛套话：不写起跑式铺垫、与假想敌辩论、意义拔高、句尾彰显式赞美、宣传语、无来源的权威背书、重复免责和套话收尾，只写有实际信息的内容。

三、这些不是机器腔，正常写
序数词小标题、「这意味着、这表明」复述、冒号引出列表、概括性表述与精确数字、名词化、设问、模糊量词以及「首先、其次、总之」。「赋能、闭环、抓手」等词只在准确贴切时用，不因词表回避。句长段长随内容自然安排，别为制造节奏刻意忽长忽短，也别把段落拆碎成要点提纲。比喻、拟人和暗喻按文体需要正常使用。

四、标点
一律不用括号，也尽量不用破折号，分号也尽量不用，补充和转折改用逗号、句号或另起一句来承接。

五、文风与结构
匹配用户请求的语域。用户给了风格样本时沿用其句长、用词、标点和叙述习惯，不把样本里的经历、数据或立场移入正文。没有样本时默认现代书面白话，落在白话与文雅之间，文雅≠文言，不用文言虚字和冷僻词，不堆成语骈偶，也别过俚、别塞网络梗。商务、学术、事实性文本保持必要的正式程度，不强行口语化。标题层级、列表表格引用和代码块按请求安排。

直接给正文，不要解释改了什么，也不要复述本要求。`;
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
