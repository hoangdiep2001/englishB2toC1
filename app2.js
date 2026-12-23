(function () {
  "use strict";
  var KEY2 = "eng-b2c1-v2";
  var S = { read: {}, rp: {}, dict: {}, clip: {}, num: 0, iv: [], can: {}, final: 0, set: { rate: 1, dvoice: "" } };
  try { var sv = JSON.parse(localStorage.getItem(KEY2) || "{}"); for (var k in sv) S[k] = sv[k]; } catch (e) {}
  if (!S.set) S.set = { rate: 1, dvoice: "" };
  function save() { try { localStorage.setItem(KEY2, JSON.stringify(S)); } catch (e) {} }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function $(id) { return document.getElementById(id); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function words(t) { return String(t).toLowerCase().replace(/[^a-z0-9'\s]/g, " ").split(/\s+/).filter(Boolean); }

  var main = $("main"), main2 = $("main2");

  /* ============ TTS ============ */
  var voices = [], spkToken = 0;
  function loadVoices() { try { voices = (speechSynthesis.getVoices() || []).filter(function (v) { return /^en/i.test(v.lang); }); } catch (e) { voices = []; } }
  try { speechSynthesis.onvoiceschanged = loadVoices; } catch (e) {}
  loadVoices();
  var ROLE_IDX = { A: 0, B: 1, C: 2, D: 3, X: 0 }, ROLE_PITCH = { A: 1, B: 1.15, C: 0.9, D: 1.0, X: 1 };
  var ACC = { US: [1, "Mỹ · dễ"], GB: [2, "Anh · dễ+"], CA: [2, "Canada · dễ+"], AU: [3, "Úc · trung bình"], NZ: [4, "New Zealand · khó"], IE: [4, "Ireland · khó"], ZA: [4, "Nam Phi · khó"], IN: [4, "Ấn Độ · khó"], SG: [4, "Singapore · khó"], PH: [4, "Philippines · khó"], HK: [4, "Hồng Kông · khó"], NG: [4, "Nigeria · khó"] };
  function region(v) { return String(v.lang).split(/[-_]/)[1] ? String(v.lang).split(/[-_]/)[1].toUpperCase() : "US"; }
  function rank(v) { return (ACC[region(v)] || [3])[0]; }
  function tag(v) { return (ACC[region(v)] || [3, region(v) + " · trung bình"])[1]; }
  function vlabel(v) { return v.name.replace(/^(Microsoft|Google)\s+/, "") + " (" + tag(v) + ")"; }
  function sortedVoices() { return voices.map(function (v, i) { return { v: v, i: i }; }).sort(function (a, b) { return rank(a.v) - rank(b.v) || a.i - b.i; }).map(function (x) { return x.v; }); }
  function byURI(u) { return voices.filter(function (x) { return x.voiceURI === u; })[0]; }
  function voiceOptions(sel, auto) { return '<option value="">' + auto + "</option>" + sortedVoices().map(function (v) { return '<option value="' + esc(v.voiceURI) + '"' + (sel === v.voiceURI ? " selected" : "") + ">" + esc(vlabel(v)) + "</option>"; }).join(""); }
  function pickVoice(role) {
    if (!voices.length) return null;
    var rv = S.set.rv || {};
    if (role === "D" && !rv.D && S.set.dvoice) rv.D = S.set.dvoice;
    if (rv[role]) { var v = byURI(rv[role]); if (v) return v; }
    return voices[(ROLE_IDX[role] || 0) % voices.length];
  }
  /* giọng cho phần nghe: auto theo mức (dễ → khó), ngẫu nhiên, hoặc chọn tay */
  function listenVoice(lv) {
    var m = S.set.lvoice || "";
    if (m === "__rand") { if (!voices.length) return null; return voices[Math.floor(Math.random() * voices.length)]; }
    if (m) { var v = byURI(m); if (v) return v; }
    var sv = sortedVoices(); if (!sv.length) return null;
    return sv[Math.round(((lv || 1) - 1) / 3 * (sv.length - 1))];
  }
  function stopSpeak() { spkToken++; try { speechSynthesis.cancel(); } catch (e) {} }
  function speak(text, o) {
    o = o || {}; stopSpeak();
    var tok = ++spkToken, fired = false, timer;
    function fin() { if (fired || tok !== spkToken) return; fired = true; clearTimeout(timer); if (o.onend) o.onend(); }
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      var v = o.voice || pickVoice(o.role);
      if (v) { u.voice = v; u.lang = v.lang; }
      u.rate = o.rate || 1; u.pitch = o.pitch || ROLE_PITCH[o.role] || 1;
      u.onend = fin; u.onerror = fin;
      var est = (text.split(/\s+/).length / (2.4 * (o.rate || 1))) * 1000 + 3000;
      timer = setTimeout(fin, est * 1.8);
      speechSynthesis.speak(u);
    } catch (e) { timer = setTimeout(fin, 1500); }
  }

  /* ============ Speech recognition ============ */
  function hasMic() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }
  var curRec = null;
  function listen(cont, onres, onend) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return null;
    stopListen();
    var r = new SR(); r.lang = "en-US"; r.interimResults = true; r.continuous = !!cont;
    r.onresult = function (e) { var t = ""; for (var i = 0; i < e.results.length; i++) t += e.results[i][0].transcript + " "; onres(t.trim()); };
    r.onerror = function (e) { if (onend) onend(e.error || "error"); };
    r.onend = function () { if (curRec === r) curRec = null; if (onend) onend(); };
    try { r.start(); curRec = r; } catch (e) { return null; }
    return r;
  }
  function stopListen() { if (curRec) { try { curRec.stop(); } catch (e) {} curRec = null; } }
  function similarity(target, said) {
    var t = words(target), s = words(said).slice(), hit = 0;
    t.forEach(function (w) { var i = s.indexOf(w); if (i > -1) { hit++; s.splice(i, 1); } });
    return t.length ? Math.round(hit / t.length * 100) : 0;
  }
  function lcsMarks(target, typed) {
    var a = words(target), b = words(typed), n = a.length, m = b.length, d = [], i, j;
    for (i = 0; i <= n; i++) { d[i] = []; for (j = 0; j <= m; j++) d[i][j] = 0; }
    for (i = 1; i <= n; i++) for (j = 1; j <= m; j++) d[i][j] = a[i - 1] === b[j - 1] ? d[i - 1][j - 1] + 1 : Math.max(d[i - 1][j], d[i][j - 1]);
    var ok = {}; i = n; j = m;
    while (i > 0 && j > 0) { if (a[i - 1] === b[j - 1]) { ok[i - 1] = 1; i--; j--; } else if (d[i - 1][j] >= d[i][j - 1]) i--; else j--; }
    return { words: a, ok: ok, lcs: d[n][m], acc: n ? Math.round(d[n][m] / n * 100) : 0 };
  }

  /* ============ Quiz helper ============ */
  var QREG = {};
  function quizBlock(key, items, ans) {
    return items.map(function (q, qi) {
      var a = ans ? ans[qi] : undefined, done = a !== undefined;
      QREG[key + ":" + qi] = q;
      return '<div class="q' + (done ? " done" : "") + '" data-key="' + key + '" data-qi="' + qi + '"><div class="qt">' + (qi + 1) + ". " + esc(q.q) + "</div>" +
        q.opts.map(function (o, oi) { var c = done ? (oi === q.a ? " right" : (oi === a ? " wrong" : "")) : ""; return '<button class="opt' + c + '" data-oi="' + oi + '"' + (done ? " disabled" : "") + ">" + esc(o) + "</button>"; }).join("") +
        '<div class="why">💡 ' + esc(q.why || "") + "</div></div>";
    }).join("");
  }
  var QCB = {}; // key prefix -> function(key, qi, oi)

  /* ============ Cleanup ============ */
  var cleanups = [];
  function runCleanups() { stopSpeak(); stopListen(); cleanups.forEach(function (f) { try { f(); } catch (e) {} }); cleanups = []; }

  function head(t, sub) { return '<div class="hero2"><h2>' + t + "</h2><p>" + sub + "</p></div>"; }
  function bar(p) { return '<div class="prog"><i style="width:' + Math.max(0, Math.min(100, p)) + '%"></i></div>'; }

  /* ================= READING ================= */
  function protect(t) { return t.replace(/\b(Mr|Ms|Mrs|Dr)\./g, "$1\u0001").replace(/(\d)\.(\d)/g, "$1\u0002$2"); }
  function restore(t) { return t.replace(/\u0001/g, ".").replace(/\u0002/g, "."); }
  function sentences(text) {
    var out = [];
    protect(text).split(/\n+/).forEach(function (p, pi) {
      var m = p.match(/[^.!?]+[.!?]*\s*/g) || [];
      m.forEach(function (s) { if (s.trim()) out.push({ t: restore(s.trim()), p: pi }); });
    });
    return out;
  }
  var readOpen = {}, readSpeed = 1;
  function viewReading() {
    var done = 0;
    var h = head("📖 Luyện đọc", "8 đoạn văn từ B2 đến C1. Đọc to theo (shadowing), đo tốc độ, tra từ vựng và làm câu hỏi đọc hiểu. Bấm vào từng câu để nghe câu đó.");
    h += '<div class="opts2">Tốc độ nghe: <select id="rdspeed"><option value="0.8">Chậm 0.8x</option><option value="1" selected>Thường 1x</option><option value="1.2">Nhanh 1.2x</option><option value="1.4">Rất nhanh 1.4x</option></select></div>';
    READINGS.forEach(function (r, ri) {
      var st = S.read[r.id] || { ans: {} };
      var n = Object.keys(st.ans).length, full = n === r.quiz.length;
      if (full) done++;
      var sents = sentences(r.text), lastP = -1, body = "";
      sents.forEach(function (s, i) { if (s.p !== lastP) { body += (lastP >= 0 ? "</p>" : "") + "<p>"; lastP = s.p; } body += '<span class="sent" data-act="sent" data-r="' + r.id + '" data-i="' + i + '">' + esc(s.t) + '</span> <button class="vib" data-act="vitog" title="Xem tiếng Việt" aria-label="Xem tiếng Việt">VI</button><span class="vitx">' + esc(((window.READ_VI || {})[r.id] || [])[i] || "") + "</span> "; });
      body += "</p>";
      var wc = words(r.text).length;
      h += '<details class="rd" data-id="' + r.id + '"' + (readOpen[r.id] ? " open" : "") + '><summary>' + (ri + 1) + ". " + esc(r.title) + ' <span class="badge">' + r.level + '</span> <span class="note">' + esc(r.topic) + " · " + wc + " từ</span>" + (full ? ' <span class="ok">✓</span>' : "") + "</summary>" +
        '<div class="toolbar2"><button class="btn" data-act="rdplay" data-r="' + r.id + '">▶ Nghe cả bài</button><button class="btn" data-act="rdstop">⏹ Dừng</button><button class="btn" data-act="viall" data-r="' + r.id + '">🔤 Hiện/ẩn toàn bộ bản dịch</button><button class="btn" data-act="rdtimer" data-r="' + r.id + '" data-wc="' + wc + '">⏱ Bắt đầu đo tốc độ đọc</button><span class="note" id="wpm-' + r.id + '">' + (st.wpm ? "Lần gần nhất: " + st.wpm + " wpm" : "Mục tiêu đọc to: 130–160 wpm") + "</span></div>" +
        '<div class="passage" id="pass-' + r.id + '">' + body + "</div>" +
        '<h5>Từ vựng</h5><div class="vgrid">' + r.gloss.map(function (g) { return '<div class="v"><b>' + esc(g[0]) + '</b><div class="m">' + esc(g[1]) + "</div></div>"; }).join("") + "</div>" +
        '<h5>Câu hỏi đọc hiểu</h5><div class="quiz">' + quizBlock("read:" + r.id, r.quiz, st.ans) + "</div></details>";
    });
    h = h.replace("</div></div>", "</div></div>");
    main2.innerHTML = h + '<p class="note" style="margin-top:14px">Đã hoàn thành ' + done + "/" + READINGS.length + " đoạn.</p>";
    var sp = $("rdspeed"); sp.value = String(readSpeed);
    sp.onchange = function () { readSpeed = +sp.value; };
    main2.querySelectorAll("details.rd").forEach(function (d) { d.addEventListener("toggle", function () { readOpen[d.dataset.id] = d.open; }); });
  }
  QCB.read = function (key, qi, oi) { var id = key.split(":")[1]; S.read[id] = S.read[id] || { ans: {} }; S.read[id].ans[qi] = oi; save(); };
  var rdTimer = null;
  var ACT = {
    vitog: function (el) { var t = el.nextElementSibling; if (t && t.classList.contains("vitx")) t.classList.toggle("show"); },
    viall: function (el) { var p = $("pass-" + el.dataset.r); p.classList.toggle("allvi"); },
    sent: function (el) {
      var r = READINGS.filter(function (x) { return x.id === el.dataset.r; })[0], s = sentences(r.text)[+el.dataset.i];
      speak(s.t, { role: "X", rate: readSpeed });
    },
    rdplay: function (el) {
      var r = READINGS.filter(function (x) { return x.id === el.dataset.r; })[0], ss = sentences(r.text), spans = document.querySelectorAll("#pass-" + r.id + " .sent"), i = 0;
      function next() {
        spans.forEach(function (s) { s.classList.remove("hl"); });
        if (i >= ss.length) return;
        spans[i].classList.add("hl"); var cur = i++;
        speak(ss[cur].t, { role: "X", rate: readSpeed, onend: next });
      }
      next();
    },
    rdstop: function () { stopSpeak(); document.querySelectorAll(".sent.hl").forEach(function (s) { s.classList.remove("hl"); }); },
    rdtimer: function (el) {
      var id = el.dataset.r;
      if (rdTimer && rdTimer.id === id) {
        var min = (Date.now() - rdTimer.t0) / 60000, wpm = Math.round(+el.dataset.wc / min);
        rdTimer = null; el.textContent = "⏱ Bắt đầu đo tốc độ đọc";
        S.read[id] = S.read[id] || { ans: {} }; S.read[id].wpm = wpm; save();
        $("wpm-" + id).textContent = "Tốc độ của bạn: " + wpm + " wpm" + (wpm < 110 ? " (hơi chậm, đọc lại vài lần)" : wpm > 190 ? " (nhanh, chú ý phát âm rõ)" : " (tốt)");
      } else { rdTimer = { id: id, t0: Date.now() }; el.textContent = "⏹ Đọc xong, bấm để tính"; }
    }
  };

  /* ================= ROLEPLAY ================= */
  var rp = { scene: null, run: 0 };
  function stars(n) { return "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n); }
  function viewRoleplay() {
    if (rp.scene) return viewScene(rp.scene);
    var h = head("🎭 Hội thoại nhập vai A / B / C / D", "Bạn chọn một vai, các vai còn lại do máy đọc (có audio + script). Độ khó tăng dần: 2 người → 3 người (thêm PM) → 4 người (thêm khách hàng).");
    h += '<div class="legend"><span class="role A">A</span> Developer (thường là bạn) <span class="role B">B</span> Teammate / QA <span class="role C">C</span> Project Manager <span class="role D">D</span> Khách hàng</div>';
    [2, 3, 4].forEach(function (p) {
      h += '<h3 class="grp">' + p + " người" + (p === 2 ? " (A/B) · Dễ" : p === 3 ? " (A/B/C) · Trung bình" : " (A/B/C/D) · Khó, có khách hàng") + "</h3><div class=\"cards\">";
      SCENES.filter(function (s) { return s.people === p; }).forEach(function (s) {
        var n = S.rp[s.id] || 0;
        h += '<div class="card" data-act="openscene" data-id="' + s.id + '"><div class="ct">' + esc(s.title) + '</div><div class="note">' + esc(s.vi) + '</div><div class="dif">Độ khó: ' + stars(s.diff) + '</div><div class="note">' + (n ? "✓ Đã luyện " + n + " lần" : "Chưa luyện") + "</div></div>";
      });
      h += "</div>";
    });
    main2.innerHTML = h;
  }
  ACT.openscene = function (el) { rp.scene = el.dataset.id; rp.cfg = null; viewRoleplay(); window.scrollTo(0, 0); };
  ACT.rpback = function () { runCleanups(); rp.run++; rp.scene = null; viewRoleplay(); };

  function viewScene(id) {
    var sc = SCENES.filter(function (s) { return s.id === id; })[0];
    var cfg = rp.cfg || (rp.cfg = { me: Object.keys(sc.roles)[0], hideOthers: false, hideMine: false, mic: false, rate: sc.rate });
    var h = '<button class="btn" data-act="rpback">← Danh sách</button><h2 style="margin:12px 0 2px">' + esc(sc.title) + '</h2><div class="note">' + esc(sc.vi) + " · Độ khó " + stars(sc.diff) + "</div>";
    h += '<div class="panel"><b>1. Chọn vai của bạn:</b><div class="rolepick">' + Object.keys(sc.roles).map(function (r) {
      return '<label class="rp"><input type="radio" name="me" value="' + r + '"' + (cfg.me === r ? " checked" : "") + '><span class="role ' + r + '">' + r + "</span> " + esc(sc.roles[r]) + "</label>";
    }).join("") + "</div>";
    h += '<b>2. Chế độ luyện:</b><div class="rolepick">' +
      '<label class="rp"><input type="checkbox" id="oHideO"' + (cfg.hideOthers ? " checked" : "") + '> Ẩn script của người khác (luyện nghe, bấm để xem lại)</label>' +
      '<label class="rp"><input type="checkbox" id="oHideM"' + (cfg.hideMine ? " checked" : "") + '> Ẩn script của tôi (luyện phản xạ, chỉ gợi ý vài từ đầu)</label>' +
      '<label class="rp"><input type="checkbox" id="oVi"' + (cfg.autoVi ? " checked" : "") + '> Tự hiện bản dịch tiếng Việt dưới mỗi câu</label>' +
      (hasMic() ? '<label class="rp"><input type="checkbox" id="oMic"' + (cfg.mic ? " checked" : "") + '> Dùng micro chấm độ giống script (Chrome/Edge)</label>' : '<span class="note">Trình duyệt này không hỗ trợ nhận giọng nói (dùng Chrome/Edge để chấm bằng micro).</span>') + "</div>";
    h += '<div class="rolepick"><label class="rp">Tốc độ nói của máy: <select id="oRate">' + [0.8, 0.95, 1, 1.1, 1.25, 1.4].map(function (r) { return '<option value="' + r + '"' + (Math.abs(cfg.rate - r) < 0.03 ? " selected" : "") + ">" + r + "x</option>"; }).join("") + "</select></label>";
    h += '</div><b>3. Giọng của từng vai (dễ nghe → khó nghe, giọng Anh/Úc/Ấn... khó hơn giọng Mỹ):</b><div class="rolepick">' + Object.keys(sc.roles).map(function (r) {
      return '<label class="rp"><span class="role ' + r + '">' + r + '</span> <select class="rvsel" data-r="' + r + '">' + voiceOptions((S.set.rv || {})[r] || (r === "D" ? S.set.dvoice : ""), "Tự động") + "</select></label>";
    }).join("") + '<button class="btn sm" data-act="rpvoiceramp">🎲 Giọng ngẫu nhiên cho mỗi vai</button><button class="btn sm" data-act="rpvoicehard">🔥 Khách D = giọng khó nhất</button></div>';
    h += '<button class="btn on" data-act="rpstart">▶ Bắt đầu hội thoại</button> <button class="btn" data-act="rpstop">⏹ Dừng</button> <button class="btn" data-act="rpread">📜 Xem toàn bộ script</button></div>';
    h += '<div id="chat" class="chat"></div>';
    main2.innerHTML = h;
    main2.querySelectorAll('input[name="me"]').forEach(function (r) { r.onchange = function () { cfg.me = r.value; }; });
    $("oHideO").onchange = function (e) { cfg.hideOthers = e.target.checked; };
    $("oHideM").onchange = function (e) { cfg.hideMine = e.target.checked; };
    $("oVi").onchange = function (e) { cfg.autoVi = e.target.checked; };
    if ($("oMic")) $("oMic").onchange = function (e) { cfg.mic = e.target.checked; };
    $("oRate").onchange = function (e) { cfg.rate = +e.target.value; };
    main2.querySelectorAll(".rvsel").forEach(function (x) { x.onchange = function () { S.set.rv = S.set.rv || {}; S.set.rv[x.dataset.r] = x.value; if (x.dataset.r === "D") S.set.dvoice = ""; save(); }; });
  }
  ACT.rpvoiceramp = function () { if (!voices.length) return; S.set.rv = {}; shuffle(voices).forEach(function (v, i) { if (i < 4) S.set.rv["ABCD"[i]] = v.voiceURI; }); S.set.dvoice = ""; save(); viewScene(rp.scene); };
  ACT.rpvoicehard = function () { var sv = sortedVoices(); if (!sv.length) return; S.set.rv = S.set.rv || {}; S.set.rv.D = sv[sv.length - 1].voiceURI; S.set.dvoice = ""; save(); viewScene(rp.scene); };
  ACT.rpread = function () {
    var sc = SCENES.filter(function (s) { return s.id === rp.scene; })[0];
    $("chat").innerHTML = '<div class="panel"><b>Script đầy đủ</b>' + sc.lines.map(function (l, k) { return '<div class="bub ' + l[0] + '"><span class="role ' + l[0] + '">' + l[0] + "</span> " + esc(l[1]) + ' <button class="spk" data-act="say" data-role="' + l[0] + '" data-t="' + esc(l[1]) + '">🔊</button><div class="note">🔤 ' + esc(((window.SCENE_VI || {})[sc.id] || [])[k] || "") + "</div></div>"; }).join("") + "</div>";
  };
  ACT.say = function (el) { speak(el.dataset.t, { role: el.dataset.role, rate: rp.cfg ? rp.cfg.rate : 1 }); };
  ACT.rpstop = function () { rp.run++; runCleanups(); };
  ACT.rpstart = function () {
    var sc = SCENES.filter(function (s) { return s.id === rp.scene; })[0], cfg = rp.cfg, chat = $("chat"), run = ++rp.run, idx = 0;
    runCleanups(); chat.innerHTML = "";
    function add(l, i, mine) {
      var d = document.createElement("div"); d.className = "bub " + l[0] + (mine ? " mine" : ""); d.id = "b" + i;
      var hidden = mine ? cfg.hideMine : cfg.hideOthers;
      var hint = l[1].split(/\s+/).slice(0, 3).join(" ") + " …";
      d.innerHTML = '<div class="who2"><span class="role ' + l[0] + '">' + l[0] + "</span> " + esc(sc.roles[l[0]]) + (mine ? " (bạn)" : "") + '</div><div class="txt">' + (hidden ? '<span class="mask">' + (mine ? "Gợi ý: " + esc(hint) : "🔊 …đang nghe…") + "</span>" : esc(l[1])) + "</div>" +
        '<div class="bt"></div><div class="vitx2" style="display:' + (cfg.autoVi ? "block" : "none") + '">' + esc(((window.SCENE_VI || {})[sc.id] || [])[i] || "") + "</div>";
      chat.appendChild(d); d.scrollIntoView({ block: "center", behavior: "smooth" });
      return d;
    }
    function reveal(d, l) { d.querySelector(".txt").textContent = l[1]; }
    function step() {
      if (run !== rp.run) return;
      if (idx >= sc.lines.length) return finish();
      var l = sc.lines[idx], i = idx, mine = l[0] === cfg.me, d = add(l, i, mine);
      var bt = d.querySelector(".bt");
      bt.appendChild(btn("🔤 Tiếng Việt", function () { var v = d.querySelector(".vitx2"); v.style.display = v.style.display === "none" ? "block" : "none"; }));
      if (!mine) {
        var b1 = btn("🔁 Nghe lại", function () { speak(l[1], { role: l[0], rate: cfg.rate }); });
        var b2 = btn("👁 Xem script", function () { reveal(d, l); });
        bt.appendChild(b1); bt.appendChild(b2);
        speak(l[1], { role: l[0], rate: cfg.rate, onend: function () { if (run !== rp.run) return; idx++; setTimeout(step, 350); } });
      } else {
        d.classList.add("turn");
        var res = document.createElement("div"); res.className = "note";
        bt.appendChild(btn("👁 Xem script", function () { reveal(d, l); }));
        bt.appendChild(btn("🔊 Nghe mẫu", function () { speak(l[1], { role: l[0], rate: cfg.rate }); }));
        if (cfg.mic && hasMic()) {
          var mb = btn("🎤 Nói thử", function () {
            stopSpeak(); res.textContent = "Đang nghe bạn nói... (bấm lần nữa để dừng)";
            if (curRec) { stopListen(); return; }
            var r = listen(false, function (t) { var p = similarity(l[1], t); res.innerHTML = 'Máy nghe: "' + esc(t) + '" → khớp <b>' + p + "%</b> " + (p >= 80 ? "✅ Rất tốt" : p >= 55 ? "👍 Khá, thử lại cho rõ hơn" : "🔁 Thử lại, nói chậm và rõ từng từ"); }, function (err) { if (err && err !== "no-speech" && err !== "aborted") res.textContent = "Không dùng được micro: " + err; });
            if (!r) res.textContent = "Không bật được micro.";
          });
          bt.appendChild(mb);
        }
        var nb = btn("➡ Xong, tiếp tục", function () { stopListen(); d.classList.remove("turn"); idx++; step(); });
        nb.classList.add("on"); bt.appendChild(nb); bt.appendChild(res);
        var tip = document.createElement("div"); tip.className = "note"; tip.textContent = "Đến lượt bạn: hãy nói to câu trả lời của vai " + l[0] + ", rồi bấm Tiếp tục.";
        bt.appendChild(tip);
      }
    }
    function btn(t, f) { var b = document.createElement("button"); b.className = "btn sm"; b.textContent = t; b.onclick = f; return b; }
    function finish() {
      S.rp[sc.id] = (S.rp[sc.id] || 0) + 1; save();
      var d = document.createElement("div"); d.className = "panel doneP";
      d.innerHTML = "🎉 <b>Hoàn thành!</b> Đã luyện " + S.rp[sc.id] + " lần. Gợi ý: lần sau đổi sang vai khác, hoặc bật <i>Ẩn script</i> và tăng tốc độ.<br>";
      var again = btn("🔁 Luyện lại", ACT.rpstart); again.classList.add("on"); d.appendChild(again);
      chat.appendChild(d); d.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    step();
  };

  /* ================= LISTENING ================= */
  var lis = { speed: 1, dictOpen: false, numRound: null };
  var DRATE = { 1: 0.85, 2: 1, 3: 1.15, 4: 1.3 };
  function viewListening() {
    var h = head("🎧 Luyện nghe: bắt chữ như khách nói", "Khách thật hay nói nhanh, nuốt âm, ngập ngừng, đọc số khó nghe. Ba bài tập: nghe chép chính tả, nghe hiểu giọng khách, và phân biệt số/ngày.");
    h += '<div class="opts2">Tốc độ cho phần nghe hiểu: <select id="lspeed"><option value="1">1x</option><option value="1.2">1.2x (nhanh)</option><option value="1.4">1.4x (rất nhanh)</option></select> Giọng nghe: <select id="lvoice"><option value="">Tự động: mức 1 = giọng dễ → mức 4 = giọng khó</option><option value="__rand">🎲 Ngẫu nhiên mỗi lần nghe</option>' + sortedVoices().map(function (v) { return '<option value="' + esc(v.voiceURI) + '">' + esc(vlabel(v)) + "</option>"; }).join("") + '</select> <span class="note" id="lvnow"></span></div>';
    h += '<h3 class="grp">1 · Nuốt âm & nối âm (connected speech)</h3><p class="note">Người bản xứ hiếm khi nói từng từ rời. Hãy nghe cả câu rồi nhận ra dạng rút gọn.</p><div class="tw"><table><tr><th>Viết</th><th>Nói nhanh</th><th>Ví dụ</th><th></th></tr>' +
      CONNECTED.map(function (c) { return "<tr><td>" + esc(c[0]) + "</td><td><b>" + esc(c[1]) + "</b></td><td>" + esc(c[2]) + '</td><td><button class="spk" data-act="lsay" data-t="' + esc(c[2]) + '" data-r="1.2">🔊</button> <button class="spk" data-act="lsay" data-t="' + esc(c[2]) + '" data-r="0.7">🐢</button></td></tr>'; }).join("") + "</table></div>";
    h += '<h3 class="grp">2 · Nghe chép chính tả (dictation)</h3><p class="note">Nghe, gõ lại những gì nghe được rồi bấm Kiểm tra. Mức 1–4 tăng tốc độ. Mục tiêu: đạt ≥ 90% ở mức 4.</p>';
    DICT.forEach(function (d, i) {
      var best = S.dict[i];
      h += '<div class="dict" id="dict-' + i + '"><div class="dh"><b>#' + (i + 1) + '</b> <span class="badge">Mức ' + d.lv + "</span> " + (best !== undefined ? '<span class="ok">Tốt nhất: ' + best + "%</span>" : "") +
        ' <button class="btn sm" data-act="dplay" data-i="' + i + '">🔊 Nghe</button> <button class="btn sm" data-act="dslow" data-i="' + i + '">🐢 Chậm</button></div>' +
        '<input class="dinp" id="dinp-' + i + '" placeholder="Gõ câu bạn nghe được..." autocomplete="off"> <button class="btn sm on" data-act="dcheck" data-i="' + i + '">Kiểm tra</button><div class="dres" id="dres-' + i + '"></div></div>';
    });
    h += '<h3 class="grp">3 · Nghe hiểu giọng khách (nói nhanh, ngập ngừng)</h3><p class="note">Mỗi đoạn nghe tối đa 2–3 lần rồi trả lời. Chỉ xem transcript sau khi chọn đáp án.</p>';
    CLIPS.forEach(function (c, i) {
      var ans = {}; if (S.clip[c.id] !== undefined) ans[0] = S.clip[c.id];
      h += '<div class="clip"><div class="dh"><b>Clip ' + (i + 1) + '</b> <span class="badge">Mức ' + c.lv + '</span> <button class="btn sm" data-act="cplay" data-i="' + i + '">🔊 Nghe</button></div><div class="quiz">' +
        quizBlock("clip:" + c.id, [{ q: c.q, opts: c.opts, a: c.a, why: c.why }], ans) + '</div><details><summary>Xem transcript</summary><div class="note" style="margin-top:6px">' + esc(c.text) + "</div></details></div>";
    });
    h += '<h3 class="grp">4 · Phân biệt số: -teen hay -ty?</h3><p class="note">Khách nói "thirteen" hay "thirty"? Sai số có thể đắt tiền. 8 lượt ngẫu nhiên.</p><div id="numbox"></div>';
    main2.innerHTML = h;
    $("lspeed").value = String(lis.speed); $("lspeed").onchange = function () { lis.speed = +$("lspeed").value; };
    $("lvoice").value = S.set.lvoice || ""; $("lvoice").onchange = function () { S.set.lvoice = $("lvoice").value; save(); };
    if (!voices.length) $("lvnow").textContent = "(Trình duyệt chưa có giọng tiếng Anh nào để chọn)";
    numStart();
  }
  QCB.clip = function (key, qi, oi) { var id = key.split(":")[1], c = CLIPS.filter(function (x) { return x.id === id; })[0]; S.clip[id] = oi; save(); };
  ACT.lsay = function (el) { speak(el.dataset.t, { role: "X", rate: +el.dataset.r }); };
  function lsp(text, lv, rate) { var v = listenVoice(lv); var n = $("lvnow"); if (n) n.textContent = v ? "Đang dùng giọng: " + vlabel(v) : ""; speak(text, { voice: v, role: "D", rate: rate }); }
  ACT.dplay = function (el) { var d = DICT[+el.dataset.i]; lsp(d.t, d.lv, DRATE[d.lv]); };
  ACT.dslow = function (el) { var d = DICT[+el.dataset.i]; lsp(d.t, d.lv, 0.7); };
  ACT.dcheck = function (el) {
    var i = +el.dataset.i, d = DICT[i], typed = $("dinp-" + i).value, m = lcsMarks(d.t, typed);
    $("dres-" + i).innerHTML = m.words.map(function (w, k) { return '<span class="' + (m.ok[k] ? "good" : "bad2") + '">' + esc(w) + "</span>"; }).join(" ") + ' <b>→ ' + m.acc + "%</b><div class=\"note\">Đáp án: " + esc(d.t) + "</div>";
    if (S.dict[i] === undefined || m.acc > S.dict[i]) { S.dict[i] = m.acc; save(); }
  };
  ACT.cplay = function (el) { var c = CLIPS[+el.dataset.i]; lsp(c.text, c.lv, lis.speed); };
  QCB.dummy = function () {};
  function numStart() { lis.numRound = { i: 0, score: 0, total: 8 }; numNext(); }
  function numNext() {
    var r = lis.numRound, box = $("numbox");
    if (!box) return;
    if (r.i >= r.total) {
      if (r.score > (S.num || 0)) { S.num = r.score; save(); }
      box.innerHTML = '<div class="panel">Kết quả: <b>' + r.score + "/" + r.total + "</b> (tốt nhất: " + S.num + '/8) <button class="btn on" data-act="numstart">Chơi lại</button></div>'; return;
    }
    var p = NUM_PAIRS[Math.floor(Math.random() * NUM_PAIRS.length)], which = Math.random() < 0.5 ? 0 : 1;
    r.cur = { p: p, which: which };
    var ctx = ["We need ", "The deadline is on day ", "There are ", "The budget is ", "Please confirm "][Math.floor(Math.random() * 5)];
    r.text = ctx + p[which];
    box.innerHTML = '<div class="panel">Lượt ' + (r.i + 1) + "/" + r.total + ' <button class="btn" data-act="numplay">🔊 Nghe</button> <button class="btn opt-n" data-act="numans" data-w="0">' + p[0] + '</button> <button class="btn opt-n" data-act="numans" data-w="1">' + p[1] + '</button><div class="note" id="numfb"></div></div>';
    setTimeout(function () { lsp(r.text, 2, lis.speed); }, 200);
  }
  ACT.numstart = numStart;
  ACT.numplay = function () { lsp(lis.numRound.text, 2, lis.speed); };
  ACT.numans = function (el) {
    var r = lis.numRound, ok = +el.dataset.w === r.cur.which;
    if (ok) r.score++; r.i++;
    $("numfb").textContent = ok ? "✅ Đúng" : "❌ Sai, đáp án là: " + r.cur.p[r.cur.which];
    document.querySelectorAll(".opt-n").forEach(function (b) { b.disabled = true; });
    setTimeout(numNext, 900);
  };

  /* ================= INTERVIEW ================= */
  var iv = { tab: "mock", cat: "all", n: 5, sess: null };
  function viewInterview() {
    var h = head("💼 Phỏng vấn thử bằng tiếng Anh", "Máy hỏi bằng giọng nói, bạn trả lời trong 90 giây, sau đó xem đáp án mẫu và tự chấm. Luyện ít nhất 3 phiên để quen phản xạ.");
    h += '<div class="panel"><b>Công thức STAR cho câu hỏi tình huống:</b> <span class="badge">Situation</span> bối cảnh → <span class="badge">Task</span> nhiệm vụ → <span class="badge">Action</span> bạn đã làm gì → <span class="badge">Result</span> kết quả và bài học.</div>';
    h += '<div class="toolbar2"><button class="btn ' + (iv.tab === "mock" ? "on" : "") + '" data-act="ivtab" data-t="mock">🎤 Phiên phỏng vấn</button><button class="btn ' + (iv.tab === "bank" ? "on" : "") + '" data-act="ivtab" data-t="bank">📚 Ngân hàng câu hỏi (' + INTERVIEW.length + ")</button></div>";
    if (iv.tab === "bank") {
      Object.keys(IV_CATS).forEach(function (c) {
        h += '<h3 class="grp">' + IV_CATS[c] + "</h3>";
        INTERVIEW.filter(function (q) { return q.c === c; }).forEach(function (q) {
          h += "<details><summary>" + esc(q.q) + '</summary><p style="margin:8px 0">' + esc(q.a) + '</p><p class="note">Cụm gợi nhớ: ' + q.k.map(esc).join(" · ") + '</p><button class="btn sm" data-act="say" data-role="C" data-t="' + esc(q.a) + '">🔊 Nghe đáp án mẫu</button> <button class="btn sm" data-act="say" data-role="B" data-t="' + esc(q.q) + '">🔊 Nghe câu hỏi</button></details>';
        });
      });
      main2.innerHTML = h; return;
    }
    if (!iv.sess) {
      h += '<div class="panel"><b>Thiết lập:</b> Chủ đề <select id="ivcat"><option value="all">Tất cả</option>' + Object.keys(IV_CATS).map(function (c) { return '<option value="' + c + '"' + (iv.cat === c ? " selected" : "") + ">" + IV_CATS[c] + "</option>"; }).join("") + '</select> Số câu <select id="ivn">' + [3, 5, 8, 10].map(function (n) { return '<option value="' + n + '"' + (iv.n === n ? " selected" : "") + ">" + n + "</option>"; }).join("") + '</select> <button class="btn on" data-act="ivstart">▶ Bắt đầu</button></div>';
      var hist = S.iv.slice(-5).reverse();
      h += "<h3 class=\"grp\">Lịch sử gần đây</h3>" + (hist.length ? "<ul>" + hist.map(function (x) { return "<li>" + new Date(x.t).toLocaleString() + ": " + x.n + " câu, tự chấm trung bình " + x.avg + "/5</li>"; }).join("") + "</ul>" : '<p class="note">Chưa có phiên nào.</p>');
      main2.innerHTML = h;
      $("ivcat").onchange = function (e) { iv.cat = e.target.value; }; $("ivn").onchange = function (e) { iv.n = +e.target.value; };
      return;
    }
    main2.innerHTML = h + '<div id="ivbox"></div>';
    ivQuestion();
  }
  ACT.ivtab = function (el) { runCleanups(); iv.tab = el.dataset.t; viewInterview(); };
  ACT.ivstart = function () {
    var pool = INTERVIEW.filter(function (q) { return iv.cat === "all" || q.c === iv.cat; });
    iv.sess = { qs: shuffle(pool).slice(0, iv.n), i: 0, rates: [] }; viewInterview();
  };
  function ivQuestion() {
    var s = iv.sess, box = $("ivbox");
    if (s.i >= s.qs.length) {
      var avg = s.rates.length ? Math.round(s.rates.reduce(function (a, b) { return a + b; }, 0) / s.rates.length * 10) / 10 : 0;
      S.iv.push({ t: Date.now(), n: s.qs.length, avg: avg }); save(); iv.sess = null;
      box.innerHTML = '<div class="panel doneP">🎉 Hoàn thành phiên! Tự chấm trung bình: <b>' + avg + '/5</b>.<br>Lời khuyên: lặp lại những câu bạn chấm dưới 3, và thử lại với đồng hồ 60 giây để tăng áp lực.<br><button class="btn on" data-act="ivtab" data-t="mock">Về trang chính</button></div>'; return;
    }
    var q = s.qs[s.i], left = 90;
    box.innerHTML = '<div class="panel"><div class="note">Câu ' + (s.i + 1) + "/" + s.qs.length + " · " + IV_CATS[q.c] + '</div><h3 id="ivq" style="margin:6px 0">' + esc(q.q) + '</h3>' +
      '<button class="btn" data-act="ivrepeat">🔊 Nghe lại câu hỏi</button> <span class="timer" id="ivt">01:30</span> ' + (hasMic() ? '<button class="btn" data-act="ivmic">🎤 Ghi lại lời nói (hiện chữ)</button>' : "") +
      '<textarea id="ivtxt" rows="4" class="dinp" style="width:100%;margin-top:8px" placeholder="Trả lời bằng miệng thành tiếng. Có thể gõ ý chính hoặc dùng micro để thấy chữ..."></textarea>' +
      '<button class="btn on" data-act="ivshow">Xem đáp án mẫu & tự chấm</button></div><div id="ivans"></div>';
    var t = setInterval(function () { left--; var e = $("ivt"); if (!e) { clearInterval(t); return; } e.textContent = String(Math.floor(Math.max(left, 0) / 60)).padStart(2, "0") + ":" + String(Math.max(left, 0) % 60).padStart(2, "0"); if (left <= 0) e.style.color = "#c92a2a"; }, 1000);
    cleanups.push(function () { clearInterval(t); });
    speak(q.q, { role: "C", rate: 0.95 });
  }
  ACT.ivrepeat = function () { speak(iv.sess.qs[iv.sess.i].q, { role: "C", rate: 0.95 }); };
  ACT.ivmic = function (el) {
    if (curRec) { stopListen(); el.textContent = "🎤 Ghi lại lời nói (hiện chữ)"; return; }
    stopSpeak(); el.textContent = "⏹ Dừng ghi"; var base = $("ivtxt").value ? $("ivtxt").value + " " : "";
    var r = listen(true, function (t) { $("ivtxt").value = base + t; }, function () { el.textContent = "🎤 Ghi lại lời nói (hiện chữ)"; });
    if (!r) el.textContent = "Không bật được micro";
  };
  ACT.ivshow = function () {
    stopListen(); var s = iv.sess, q = s.qs[s.i], txt = $("ivtxt").value, said = txt ? words(txt).length : 0;
    var cover = txt ? Math.round(q.k.filter(function (k) { return words(k).some(function (w) { return w.length > 3 && words(txt).indexOf(w) > -1; }); }).length / q.k.length * 100) : 0;
    $("ivans").innerHTML = '<div class="panel"><b>Đáp án mẫu</b> <button class="btn sm" data-act="say" data-role="C" data-t="' + esc(q.a) + '">🔊 Nghe</button><p>' + esc(q.a) + '</p><p class="note">Cụm nên dùng: ' + q.k.map(esc).join(" · ") + "</p>" + (txt ? '<p class="note">Bạn đã nói/gõ khoảng ' + said + " từ, dùng ~" + cover + "% cụm gợi ý.</p>" : "") +
      '<b>Tự chấm (1–5):</b> ' + ["Trôi chảy", "Cấu trúc rõ", "Từ vựng/ngữ pháp"].map(function (n, k) { return '<label class="rp">' + n + ' <select class="ivr">' + [1, 2, 3, 4, 5].map(function (v) { return '<option value="' + v + '"' + (v === 3 ? " selected" : "") + ">" + v + "</option>"; }).join("") + "</select></label>"; }).join("") +
      ' <button class="btn on" data-act="ivnext">Câu tiếp theo ➡</button></div>';
  };
  ACT.ivnext = function () {
    var vals = [].map.call(document.querySelectorAll(".ivr"), function (e) { return +e.value; });
    iv.sess.rates.push(vals.reduce(function (a, b) { return a + b; }, 0) / vals.length); iv.sess.i++; runCleanups(); ivQuestion();
  };

  /* ================= REVIEW ================= */
  function lessonStats() {
    var st = { done: {}, quiz: {} };
    try { var x = JSON.parse(localStorage.getItem("eng-b2c1-v1") || "{}"); if (x.done) st.done = x.done; if (x.quiz) st.quiz = x.quiz; } catch (e) {}
    var d = 0, c = 0, tot = 0;
    UNITS.forEach(function (u) { if (st.done[u.id]) d++; u.quiz.forEach(function (q, qi) { tot++; if (st.quiz[u.id] && st.quiz[u.id][qi] === q.a) c++; }); });
    return { done: d, n: UNITS.length, correct: c, tot: tot };
  }
  function metrics() {
    var l = lessonStats(), m = {};
    m.lessons = { p: l.done / l.n, t: l.done + "/" + l.n + " bài", w: 15, name: "Bài học", link: "" };
    m.quiz = { p: l.correct / l.tot, t: l.correct + "/" + l.tot + " câu đúng", w: 10, name: "Quiz các bài", link: "" };
    var rdDone = 0, rdOk = 0, rdTot = 0;
    READINGS.forEach(function (r) { var a = (S.read[r.id] || {}).ans || {}; r.quiz.forEach(function (q, qi) { rdTot++; if (a[qi] === q.a) rdOk++; }); if (Object.keys(a).length === r.quiz.length) rdDone++; });
    m.reading = { p: (rdDone / READINGS.length) * 0.5 + (rdOk / rdTot) * 0.5, t: rdDone + "/" + READINGS.length + " đoạn · " + rdOk + "/" + rdTot + " câu đúng", w: 15, name: "Luyện đọc", link: "reading" };
    var sumD = 0, got = 0; SCENES.forEach(function (s) { sumD += s.diff; if (S.rp[s.id]) got += s.diff; });
    var cnt = SCENES.filter(function (s) { return S.rp[s.id]; }).length;
    m.roleplay = { p: got / sumD, t: cnt + "/" + SCENES.length + " tình huống (khó tính điểm cao hơn)", w: 20, name: "Hội thoại nhập vai", link: "roleplay" };
    var dsum = 0; DICT.forEach(function (d, i) { dsum += (S.dict[i] || 0) / 100; });
    var cok = CLIPS.filter(function (c) { return S.clip[c.id] === c.a; }).length;
    var lp = (dsum / DICT.length) * 0.4 + (cok / CLIPS.length) * 0.4 + ((S.num || 0) / 8) * 0.2;
    m.listening = { p: lp, t: "chép chính tả TB " + Math.round(dsum / DICT.length * 100) + "% · hiểu clip " + cok + "/" + CLIPS.length + " · số " + (S.num || 0) + "/8", w: 15, name: "Luyện nghe", link: "listening" };
    var nq = S.iv.reduce(function (a, b) { return a + b.n; }, 0), ravg = S.iv.length ? S.iv.slice(-3).reduce(function (a, b) { return a + b.avg; }, 0) / Math.min(3, S.iv.length) : 0;
    m.interview = { p: Math.min(nq, 15) / 15 * 0.6 + (ravg / 5) * 0.4, t: nq + " câu đã luyện · tự chấm gần đây " + (Math.round(ravg * 10) / 10) + "/5", w: 15, name: "Phỏng vấn thử", link: "interview" };
    var cs = 0; CANDO.forEach(function (c, i) { cs += (S.can[i] || 0) / 5; });
    m.can = { p: cs / CANDO.length, t: "tự đánh giá TB " + (Math.round(cs / CANDO.length * 50) / 10) + "/5", w: 10, name: "Bảng tự đánh giá", link: "" };
    return m;
  }
  var finalSet = null;
  function viewReview() {
    var m = metrics(), total = 0; Object.keys(m).forEach(function (k) { total += m[k].p * m[k].w; });
    total = Math.round(total);
    var verdict = total >= 85 ? ["🟢 Sẵn sàng phỏng vấn full English", "Bạn đã đạt ngưỡng. Hãy làm thêm 1–2 buổi mock với người thật (đồng nghiệp/giáo viên) để hoàn thiện."] :
      total >= 70 ? ["🟡 Gần sẵn sàng", "Chỉ còn vài mảng yếu. Tập trung vào các mục thấp nhất bên dưới."] :
      total >= 40 ? ["🟠 Đang tiến bộ", "Tiếp tục theo lộ trình 6 tuần, ưu tiên nhập vai 3–4 người và nghe nhanh."] : ["🔴 Mới bắt đầu", "Hoàn thành các bài học và luyện hằng ngày, đừng bỏ qua phần nghe."];
    var h = head("✅ Tổng kết & mức sẵn sàng", "Điểm được tính từ tiến độ thật của bạn trong tất cả phần học.");
    h += '<div class="panel big"><div class="bigscore">' + total + '<span>/100</span></div><div><b>' + verdict[0] + "</b><br>" + verdict[1] + "</div></div>";
    h += '<div class="tw"><table><tr><th>Mảng</th><th>Tiến độ</th><th>Chi tiết</th><th>Trọng số</th></tr>';
    var weakest = Object.keys(m).sort(function (a, b) { return m[a].p - m[b].p; });
    Object.keys(m).forEach(function (k) { var x = m[k], pc = Math.round(x.p * 100); h += "<tr><td><b>" + (x.link ? '<a href="#' + x.link + '">' + x.name + "</a>" : x.name) + "</b></td><td style=\"min-width:140px\">" + bar(pc) + pc + "%</td><td class=\"note\">" + esc(x.t) + "</td><td>" + x.w + "</td></tr>"; });
    h += "</table></div>";
    h += "<p><b>Nên luyện tiếp:</b> " + weakest.slice(0, 2).map(function (k) { return m[k].name; }).join(", ") + ".</p>";
    h += '<h3 class="grp">Bảng tự đánh giá (1 = chưa được, 5 = rất tự tin)</h3><div class="tw"><table>' + CANDO.map(function (c, i) {
      return "<tr><td>" + esc(c) + '</td><td><select class="canr" data-i="' + i + '"><option value="0">–</option>' + [1, 2, 3, 4, 5].map(function (v) { return '<option value="' + v + '"' + (S.can[i] === v ? " selected" : "") + ">" + v + "</option>"; }).join("") + "</select></td></tr>";
    }).join("") + "</table></div>";
    h += '<h3 class="grp">Bài thi tổng hợp (20 câu ngẫu nhiên)</h3><p class="note">Câu hỏi lấy từ quiz các bài và đọc hiểu. Điểm tốt nhất: ' + (S.final || 0) + '/20.</p><button class="btn on" data-act="finalstart">▶ Làm bài thi</button><div id="finalbox"></div>';
    h += '<h3 class="grp">Bạn đã “đủ phản xạ” chưa? Cách kiểm tra thật</h3><ul><li>Nghe lại clip khách ở mức 4 ở tốc độ 1.4x và hiểu ≥ 7/8 câu.</li><li>Làm ba tình huống 4 người (s7–s10) với chế độ <i>ẩn script của người khác</i> và <i>ẩn script của tôi</i>, vẫn trả lời trôi chảy.</li><li>Hoàn thành ít nhất 3 phiên phỏng vấn, tự chấm trung bình ≥ 4/5.</li><li>Tốt nhất: nhờ một người thật (hoặc dùng cuộc họp thật) phản hồi, vì máy không đánh giá được phát âm và ngữ điệu hoàn toàn chính xác.</li></ul>';
    h += '<div style="margin-top:24px"><button class="btn" data-act="resetall">Đặt lại tiến độ luyện tập</button></div>';
    main2.innerHTML = h;
    main2.querySelectorAll(".canr").forEach(function (s) { s.onchange = function () { S.can[s.dataset.i] = +s.value; save(); viewReview(); }; });
  }
  ACT.finalstart = function () {
    var pool = [];
    UNITS.forEach(function (u) { u.quiz.forEach(function (q) { pool.push(q); }); });
    READINGS.forEach(function (r) { r.quiz.forEach(function (q) { pool.push(q); }); });
    finalSet = { items: shuffle(pool).slice(0, 20), ans: {} };
    $("finalbox").innerHTML = '<div class="quiz">' + quizBlock("final:x", finalSet.items, {}) + '</div><div class="panel" id="finalscore"></div>';
  };
  QCB.final = function (key, qi, oi) {
    finalSet.ans[qi] = oi;
    var n = Object.keys(finalSet.ans).length, ok = 0; finalSet.items.forEach(function (q, i) { if (finalSet.ans[i] === q.a) ok++; });
    $("finalscore").innerHTML = "Đã trả lời " + n + "/20 · đúng " + ok + (n === 20 ? " → <b>Điểm: " + ok + "/20</b> " + (ok >= 17 ? "🟢 Xuất sắc" : ok >= 13 ? "🟡 Khá" : "🟠 Ôn lại các bài yếu") : "");
    if (n === 20 && ok > (S.final || 0)) { S.final = ok; save(); }
  };
  ACT.resetall = function (el) {
    if (!el.dataset.sure) { el.dataset.sure = 1; el.textContent = "Bấm lần nữa để xác nhận (không xóa tiến độ bài học)"; return; }
    S = { read: {}, rp: {}, dict: {}, clip: {}, num: 0, iv: [], can: {}, final: 0, set: S.set }; save(); viewReview();
  };

  /* ================= EVENTS ================= */
  main2.addEventListener("click", function (e) {
    var o = e.target.closest(".opt[data-oi]");
    if (o) {
      var qe = o.closest(".q"); if (!qe || qe.classList.contains("done")) return;
      var key = qe.dataset.key, qi = +qe.dataset.qi, q = QREG[key + ":" + qi], oi = +o.dataset.oi;
      qe.classList.add("done");
      qe.querySelectorAll(".opt").forEach(function (b, bi) { b.disabled = true; if (bi === q.a) b.classList.add("right"); else if (bi === oi) b.classList.add("wrong"); });
      var f = QCB[key.split(":")[0]]; if (f) f(key, qi, oi);
      return;
    }
    var a = e.target.closest("[data-act]");
    if (a && ACT[a.dataset.act]) ACT[a.dataset.act](a, e);
  });

  /* ================= ROUTER ================= */
  var VIEWS = { reading: viewReading, roleplay: viewRoleplay, listening: viewListening, interview: viewInterview, review: viewReview };
  function route() {
    var h = location.hash.slice(1);
    runCleanups();
    document.querySelectorAll("#practice-nav a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + h); });
    if (VIEWS[h]) {
      main.style.display = "none"; main2.style.display = "";
      if (h !== "roleplay") { rp.run++; }
      VIEWS[h](); window.scrollTo(0, 0);
    } else {
      main2.style.display = "none"; main.style.display = "";
      if (h) { var t = document.getElementById(h); if (t) t.scrollIntoView(); }
    }
  }
  var pn = $("practice-nav");
  pn.innerHTML = '<div class="lvl">Luyện tập nâng cao</div>' +
    [["reading", "📖", "Luyện đọc"], ["roleplay", "🎭", "Hội thoại A/B/C/D"], ["listening", "🎧", "Luyện nghe"], ["interview", "💼", "Phỏng vấn thử"], ["review", "✅", "Tổng kết & thi"]].map(function (x) {
      return '<a href="#' + x[0] + '"><span>' + x[1] + "</span><span>" + x[2] + "</span></a>";
    }).join("");
  pn.addEventListener("click", function () { document.getElementById("side").classList.remove("open"); });
  window.addEventListener("hashchange", route);
  route();
})();
