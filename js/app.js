/* Trilha 42001 — app de estudo em lições curtas.
   Sem dependências, sem servidor: o progresso fica no localStorage do aparelho. */
(() => {
  "use strict";

  const C = window.COURSE;
  const KEY = "trilha42001:v1";
  const GOAL = 1; // meta diária mínima, de propósito pequena
  const BREAK_AFTER = 3; // sugere pausa depois de 3 lições seguidas
  const CHAIN_WINDOW = 25 * 60 * 1000;

  /* ---------- Índice do conteúdo ---------- */
  const LESSONS = [];
  const ITEMS = {};
  C.units.forEach((u) =>
    u.lessons.forEach((l) => {
      LESSONS.push({ u, l });
      l.items.forEach((it, i) => {
        it.id = `${l.id}.${i}`;
        ITEMS[it.id] = { it, l, u };
      });
    })
  );
  const lessonById = (id) => LESSONS.find((x) => x.l.id === id);

  /* ---------- Estado ---------- */
  const defaults = () => ({
    xp: 0,
    done: {},
    mistakes: {},
    days: {},
    streak: { n: 0, last: null },
    settings: { sound: true, haptics: true, calm: false, big: false },
    open: null,
    run: null,
    chain: { n: 0, at: 0 },
  });
  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY)) || {};
      const d = defaults();
      return { ...d, ...raw, settings: { ...d.settings, ...(raw.settings || {}) } };
    } catch (e) {
      return defaults();
    }
  }
  let S = load();
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {}
  };

  /* ---------- Datas ---------- */
  const ymd = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today = () => ymd(new Date());
  const dayDiff = (a, b) => {
    const [ay, am, ad] = a.split("-").map(Number);
    const [by, bm, bd] = b.split("-").map(Number);
    return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86400000);
  };
  // Sequência com folga: perder um dia não zera. Só dois dias seguidos sem estudo zeram.
  function streakNow() {
    if (!S.streak.last) return 0;
    return dayDiff(S.streak.last, today()) <= 2 ? S.streak.n : 0;
  }
  function markDay() {
    const t = today();
    S.days[t] = (S.days[t] || 0) + 1;
    const last = S.streak.last;
    if (last === t) return;
    const gap = last ? dayDiff(last, t) : null;
    S.streak.n = gap === 1 || gap === 2 ? S.streak.n + 1 : 1;
    S.streak.last = t;
  }

  /* ---------- Utilitários ---------- */
  const $app = document.getElementById("app");
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const md = (s) =>
    esc(s)
      .split(/\n\n+/)
      .map((p) => `<p>${p.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>")}</p>`)
      .join("");
  const plain = (s) => String(s).replace(/\*\*/g, "");
  const shuffle = (a) => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const h = (html) => {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };
  const unitColor = (u) => `var(--u-${u.color})`;

  // Leva o foco ao título da tela nova, para leitor de tela e teclado.
  function focusHead(root) {
    const hd = (root || $app).querySelector("h1, h2");
    if (!hd) return;
    hd.tabIndex = -1;
    hd.focus({ preventScroll: true });
  }
  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 2400);
  }

  /* ---------- Som e vibração (opcionais) ---------- */
  let ac;
  function tone(seq) {
    if (!S.settings.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const t0 = ac.currentTime + 0.01;
      seq.forEach(([f, d, st]) => {
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.type = "sine";
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0 + st);
        g.gain.exponentialRampToValueAtTime(0.1, t0 + st + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + st + d);
        o.connect(g).connect(ac.destination);
        o.start(t0 + st);
        o.stop(t0 + st + d + 0.05);
      });
    } catch (e) {}
  }
  const SND = {
    ok: [[660, 0.12, 0], [880, 0.2, 0.1]],
    bad: [[247, 0.28, 0]],
    done: [[523, 0.12, 0], [659, 0.12, 0.12], [784, 0.12, 0.24], [1047, 0.35, 0.36]],
  };
  const buzz = (ms) => S.settings.haptics && navigator.vibrate && navigator.vibrate(ms);

  function applySettings() {
    document.documentElement.classList.toggle("calm", !!S.settings.calm);
    document.documentElement.classList.toggle("big", !!S.settings.big);
  }

  /* ---------- Ícones ---------- */
  const I = {
    logo: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="var(--brand)"/><path d="M16 46h10v-8h10v-8h10v-8" fill="none" stroke="var(--brand-ink)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="46" cy="18" r="5" fill="var(--warm)"/></svg>`,
    flame: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2c1 3.5 5 5.6 5 10.5A5 5 0 0 1 12 18a5 5 0 0 1-5-5.2c0-2.2 1.2-3.6 2.3-4.6.2 1.6 1 2.6 2 3 0-3.2.2-6 .7-9.2zM12 22a7 7 0 0 1-7-7h2a5 5 0 0 0 10 0h2a7 7 0 0 1-7 7z"/></svg>`,
    bolt: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>`,
    gear: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>`,
    close: `<svg viewBox="0 0 24 24" aria-hidden="true"><path stroke="currentColor" stroke-width="2.5" stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/></svg>`,
    check: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/></svg>`,
    okc: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path fill="none" stroke="var(--ok-bg)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="m7 12.5 3.2 3.2L17 9"/></svg>`,
    badc: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path stroke="var(--bad-bg)" stroke-width="2.6" stroke-linecap="round" d="M12 7v6.5M12 17.2v.1"/></svg>`,
    chev: `<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6"/></svg>`,
    play: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l10.5-6.5z"/></svg>`,
    t: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/></svg>`,
    f: `<svg viewBox="0 0 24 24" aria-hidden="true"><path stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/></svg>`,
    leaf: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 3c-9 0-15 4-15 11 0 1.6.4 3 1 4.2L4 20.5 5.5 22l2.3-2.2A7.6 7.6 0 0 0 11 21c7 0 10-7 9-18zM9 17c1-4 4-7 8-9-3 3-5.5 5.6-8 9z"/></svg>`,
  };

  /* ---------- Progresso ---------- */
  const isDone = (l) => !!S.done[l.id];
  const nextLesson = () => LESSONS.find((x) => !isDone(x.l)) || null;
  // Uma lição em andamento, inclusive a que só falta mostrar o resultado.
  const hasRun = () => !!(S.run && S.run.queue && S.run.i <= S.run.queue.length);
  const leftText = () => {
    const n = S.run.queue.length - S.run.i;
    return `${esc(S.run.title)}: ${n > 1 ? `faltam ${n} passos.` : n === 1 ? "falta 1 passo." : "falta só ver o resultado."}`;
  };
  const mistakeIds = () => Object.keys(S.mistakes).filter((id) => ITEMS[id]);

  /* =========================================================
     HOME
     ========================================================= */
  function renderHome() {
    run = null;
    document.title = "Trilha 42001 · estudo da ISO/IEC 42001";
    const nxt = nextLesson();
    const todayCount = S.days[today()] || 0;
    const pct = Math.min(1, todayCount / GOAL);
    const R = 27;
    const CIRC = 2 * Math.PI * R;
    const streak = streakNow();
    const nMist = mistakeIds().length;
    const resumable = hasRun();
    const openUnit = S.open || (nxt ? nxt.u.id : C.units[0].id);

    let headline, sub, mainLabel, mainAction;
    if (resumable) {
      headline = "Você parou no meio de uma lição";
      sub = leftText();
      mainLabel = "Retomar de onde parei";
      mainAction = "resume";
    } else if (nxt) {
      headline = todayCount >= GOAL ? "Meta de hoje feita" : "Meta de hoje: 1 lição";
      sub =
        todayCount >= GOAL
          ? "O que vier agora é bônus. Parar também vale."
          : `Cada lição leva uns 3 minutos. Próxima: ${esc(nxt.l.title)}.`;
      mainLabel = todayCount >= GOAL ? `Mais uma: ${esc(nxt.l.title)}` : `Começar: ${esc(nxt.l.title)}`;
      mainAction = "next";
    } else {
      headline = "Trilha completa";
      sub = "Você passou por todas as lições. Agora é revisar para fixar.";
      mainLabel = nMist ? "Revisar meus erros" : "Fazer um sprint de revisão";
      mainAction = nMist ? "review" : "sprint";
    }

    // Semana corrente (segunda a domingo)
    const now = new Date();
    const dow = (now.getDay() + 6) % 7;
    const labels = ["S", "T", "Q", "Q", "S", "S", "D"];
    const week = labels
      .map((lab, i) => {
        const d = new Date(now);
        d.setDate(now.getDate() - dow + i);
        const k = ymd(d);
        const on = (S.days[k] || 0) > 0;
        return `<div class="d ${on ? "on" : ""} ${i === dow ? "today-d" : ""}" title="${k}">${lab}<div class="dot"></div></div>`;
      })
      .join("");

    const units = C.units
      .map((u, ui) => {
        const total = u.lessons.length;
        const done = u.lessons.filter(isDone).length;
        const open = u.id === openUnit;
        const rows = u.lessons
          .map((l) => {
            const d = isDone(l);
            const isNext = nxt && nxt.l.id === l.id;
            const n = l.items.length;
            return `<li><button class="lesson-row ${d ? "done" : ""} ${isNext ? "next" : ""}" data-lesson="${l.id}">
              <span class="node">${d ? I.check : isNext ? I.play : ""}</span>
              <span><span class="lt">${esc(l.title)}</span><br><span class="lm">${n} passos · ~${Math.max(2, Math.round(n * 0.4))} min${d ? " · feita" : ""}</span></span>
              ${isNext ? `<span class="pill">Próxima</span>` : ""}
            </button></li>`;
          })
          .join("");
        return `<section class="unit ${open ? "open" : ""}" style="--uc:${unitColor(u)}">
          <button class="unit-head" data-unit="${u.id}" aria-expanded="${open}">
            <span class="unit-badge">${ui + 1}</span>
            <span><span class="unit-title">${esc(u.title)}</span><br><span class="unit-hint">${esc(u.hint)}</span></span>
            <span class="unit-meter">${done}/${total}<span class="bar"><i style="width:${(done / total) * 100}%"></i></span></span>
            ${I.chev}
          </button>
          <ol class="lessons">${rows}</ol>
        </section>`;
      })
      .join("");

    $app.innerHTML = `
      <header class="top">
        <div class="brand">${I.logo}<span>Trilha 42001</span></div>
        <span class="stat streak" title="Dias seguidos (um dia de folga não zera)">${I.flame}${streak}</span>
        <span class="stat xp" title="Pontos">${I.bolt}${S.xp}</span>
        <button class="icon-btn" data-act="settings" aria-label="Ajustes">${I.gear}</button>
      </header>
      <div class="home">
        <section class="today" aria-label="Hoje">
          <div class="today-head">
            <svg class="ring" viewBox="0 0 64 64" role="img" aria-label="${todayCount} de ${GOAL} lição hoje">
              <circle class="bg" cx="32" cy="32" r="${R}"/>
              <circle class="fg" cx="32" cy="32" r="${R}" stroke-dasharray="${CIRC}" stroke-dashoffset="${CIRC * (1 - pct)}" transform="rotate(-90 32 32)"/>
              <text x="32" y="37" text-anchor="middle">${todayCount}/${GOAL}</text>
            </svg>
            <div><h1>${headline}</h1><p class="sub">${sub}</p></div>
          </div>
          <button class="btn btn-primary" data-act="${mainAction}">${I.play}<span>${mainLabel}</span></button>
          <div class="quick">
            <button class="btn btn-soft" data-act="review" ${nMist ? "" : "disabled"}>Revisar erros<small>&nbsp;(${nMist})</small></button>
            <button class="btn btn-soft" data-act="sprint">Sprint de 2 min</button>
          </div>
          <div class="week" aria-label="Dias estudados nesta semana">${week}</div>
        </section>
        ${units}
        <p class="foot">Conteúdo em paráfrase, feito para estudo. Para a redação exata de um requisito, consulte o texto oficial da ISO/IEC 42001.</p>
      </div>`;

    $app.querySelectorAll("[data-lesson]").forEach((b) => (b.onclick = () => pickLesson(b.dataset.lesson)));
    $app.querySelectorAll("[data-unit]").forEach(
      (b) =>
        (b.onclick = () => {
          const sec = b.parentElement;
          const willOpen = !sec.classList.contains("open");
          $app.querySelectorAll(".unit").forEach((s) => {
            s.classList.remove("open");
            s.querySelector(".unit-head").setAttribute("aria-expanded", "false");
          });
          if (willOpen) {
            sec.classList.add("open");
            b.setAttribute("aria-expanded", "true");
          }
          S.open = willOpen ? b.dataset.unit : "__none";
          save();
        })
    );
    $app.querySelectorAll("[data-act]").forEach((b) => {
      const a = b.dataset.act;
      b.onclick = () => {
        if (a === "next") startLesson(nxt.l.id);
        else if (a === "resume") resumeRun();
        else if (a === "review") startReview();
        else if (a === "sprint") startSprint();
        else if (a === "settings") openSettings();
      };
    });
    focusHead();
  }

  /* =========================================================
     EXECUÇÃO DE UMA LIÇÃO
     ========================================================= */
  let run = null;

  function newRun(r) {
    return { i: 0, total: r.queue.length, progress: 0, scored: 0, firstOk: 0, xp: 0, started: Date.now(), ...r };
  }
  function startLesson(id) {
    const { l, u } = lessonById(id);
    run = newRun({ mode: "lesson", lessonId: id, unitId: u.id, title: l.title, queue: l.items.map((it) => ({ id: it.id })) });
    S.run = run;
    save();
    renderStep();
  }
  // Evita perder uma lição pela metade sem querer.
  function pickLesson(id) {
    const open = hasRun();
    if (!open || (S.run.mode === "lesson" && S.run.lessonId === id)) return open ? resumeRun() : startLesson(id);
    sheet(
      `<h2>Você tem uma lição pela metade</h2>
       <p class="note">${leftText()} Se começar outra, essa recomeça do zero depois.</p>
       <button class="btn btn-primary" data-s="resume">Terminar a que parei</button>
       <button class="btn btn-ghost" data-s="new">Começar esta</button>`,
      (a, close) => {
        close();
        if (a === "resume") resumeRun();
        else startLesson(id);
      }
    );
  }
  function startReview() {
    const ids = mistakeIds()
      .sort((a, b) => S.mistakes[b] - S.mistakes[a])
      .slice(0, 8);
    if (!ids.length) return toast("Nenhum erro guardado. Bom sinal.");
    run = newRun({ mode: "review", title: "Revisão dos erros", queue: shuffle(ids).map((id) => ({ id })) });
    S.run = run;
    save();
    renderStep();
  }
  function startSprint() {
    let pool = LESSONS.filter((x) => isDone(x.l));
    if (!pool.length) pool = [LESSONS[0]];
    const ids = shuffle(pool.flatMap((x) => x.l.items.filter((i) => i.type !== "card").map((i) => i.id))).slice(0, 5);
    run = newRun({ mode: "sprint", title: "Sprint de 2 minutos", queue: ids.map((id) => ({ id })) });
    S.run = run;
    save();
    renderStep();
  }
  function resumeRun() {
    run = S.run;
    if (!run || !run.queue.every((q) => ITEMS[q.id])) {
      S.run = null;
      save();
      return renderHome();
    }
    renderStep();
  }

  function shell(item, unit) {
    const pct = Math.min(100, (run.progress / run.total) * 100);
    const el = h(`<div class="lesson" style="--uc:${unitColor(unit)}">
      <div class="lesson-top">
        <button class="icon-btn" data-x aria-label="Sair da lição">${I.close}</button>
        <div class="progress" role="progressbar" aria-label="Progresso da lição" aria-valuemin="0" aria-valuemax="${run.total}" aria-valuenow="${run.progress}"><i style="width:${pct}%"></i></div>
        <span class="count">${run.progress}/${run.total}</span>
      </div>
      <div class="stage"></div>
      <div class="dock">
        <div class="fb" aria-live="assertive">
          <div class="fb-title"></div>
          <div class="fb-answer"></div>
          <div class="fb-why"></div>
        </div>
        <button class="btn btn-primary" data-go disabled>Verificar</button>
      </div>
    </div>`);
    el.querySelector("[data-x]").onclick = confirmExit;
    return el;
  }

  function renderStep() {
    if (run.i >= run.queue.length) return finish();
    const step = run.queue[run.i];
    const { it, l, u } = ITEMS[step.id];
    document.title = `${run.title} · Trilha 42001`;
    const el = shell(it, u);
    const stage = el.querySelector(".stage");
    const go = el.querySelector("[data-go]");
    const dock = el.querySelector(".dock");
    $app.innerHTML = "";
    $app.appendChild(el);

    const kicker = (label) => {
      const tags = `${step.retry ? `<span class="tag retry">De novo</span>` : ""}${
        run.mode !== "lesson" ? `<span class="tag">${esc(l.title)}</span>` : ""
      }`;
      return tags || label ? `<p class="hint">${tags}${label ? `<span>${esc(label)}</span>` : ""}</p>` : "";
    };

    if (it.type === "card") {
      stage.innerHTML = `<article class="concept"><h2>${esc(it.title)}</h2>${md(it.body)}</article>${kicker("")}`;
      go.disabled = false;
      go.textContent = "Entendi";
      go.onclick = () => {
        run.progress++;
        run.i++;
        advance();
      };
      bindKeys({ enter: () => go.click() });
      focusHead(stage);
      return;
    }

    const ctl = EX[it.type](it, stage, kicker, () => (go.disabled = !ctl.ready()), (res) => feedback(res));
    if (it.type === "match") go.textContent = "Ligue todos os pares";
    go.onclick = () => {
      if (!ctl.ready()) return;
      feedback(ctl.check());
    };
    bindKeys({ enter: () => go.click(), num: ctl.key });
    focusHead(stage);

    let answered = false;
    function feedback(res) {
      if (answered) return;
      answered = true;
      ctl.lock && ctl.lock();
      const ok = res.ok;
      dock.classList.add(ok ? "ok" : "bad");
      const willRetry = !ok && !step.retry;
      dock.querySelector(".fb-title").innerHTML = `${ok ? I.okc : I.badc}<span>${
        ok ? pick(["Isso!", "Certo!", "Boa!", "Exato.", "Mandou bem."]) : pick(["Quase. Vale guardar:", "Ainda não. Olha só:", "Não foi dessa vez."])
      }</span>`;
      dock.querySelector(".fb-answer").textContent = ok ? "" : res.answer ? `Resposta: ${res.answer}` : "";
      dock.querySelector(".fb-why").textContent =
        plain(it.why || "") + (willRetry ? " Essa volta no fim da lição." : "");
      go.disabled = false;
      go.className = `btn ${ok ? "btn-ok" : "btn-bad"}`;
      go.textContent = "Continuar";
      go.onclick = () => advance();
      bindKeys({ enter: () => go.click() });
      tone(ok ? SND.ok : SND.bad);
      buzz(ok ? 15 : [30, 40, 30]);
      record(step, it, ok);
      setTimeout(() => go.focus({ preventScroll: true }), 30);
      dock.scrollIntoView({ block: "end", behavior: S.settings.calm ? "auto" : "smooth" });
    }
  }

  function record(step, it, ok) {
    if (!step.retry) {
      run.scored++;
      if (ok) {
        run.firstOk++;
        run.xp += 10;
      }
    } else if (ok) run.xp += 5;

    if (ok) {
      if (run.mode === "review") delete S.mistakes[it.id];
    } else {
      S.mistakes[it.id] = (S.mistakes[it.id] || 0) + 1;
      if (!step.retry) run.queue.push({ id: it.id, retry: true });
    }
    // A barra só anda em acerto ou ao fechar uma segunda tentativa.
    if (ok || step.retry) run.progress++;
    // Conta o passo como feito já aqui: sair antes de "Continuar" não repete nem conta em dobro.
    run.i++;
    S.run = run;
    save();
  }

  // A resposta já foi gravada em record(); aqui só segue para o próximo passo.
  function advance() {
    S.run = run;
    save();
    renderStep();
    window.scrollTo(0, 0);
  }

  function finish() {
    const secs = Math.round((Date.now() - run.started) / 1000);
    const acc = run.scored ? Math.round((run.firstOk / run.scored) * 100) : 100;
    const beforeToday = S.days[today()] || 0;
    S.xp += run.xp;
    if (run.mode === "lesson") {
      const prev = S.done[run.lessonId];
      S.done[run.lessonId] = { best: Math.max(acc, prev ? prev.best : 0), at: today() };
      markDay();
    } else if (!S.days[today()]) {
      // Revisão e sprint também contam como dia estudado.
      markDay();
    }
    const now = Date.now();
    S.chain = now - (S.chain.at || 0) < CHAIN_WINDOW ? { n: S.chain.n + 1, at: now } : { n: 1, at: now };
    const finished = run;
    S.run = null;
    run = null;
    save();
    tone(SND.done);
    buzz([20, 60, 20]);

    const goalJustMet = beforeToday < GOAL && (S.days[today()] || 0) >= GOAL;
    const nxt = nextLesson();
    const mm = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
    const title =
      finished.mode === "review" ? "Revisão feita" : finished.mode === "sprint" ? "Sprint feito" : "Lição concluída";
    const lead =
      acc >= 90 ? "Você está dominando esse assunto." : acc >= 60 ? "Bom ritmo. Os erros já foram para a revisão." : "Errar aqui é o jeito de aprender. Os erros ficaram guardados para revisar.";
    const showBreak = S.chain.n >= BREAK_AFTER;

    $app.innerHTML = `<div class="done">
      <svg class="burst pop" viewBox="0 0 120 120" aria-hidden="true">
        <g stroke="var(--warm)" stroke-width="6" stroke-linecap="round">
          <path d="M60 8v14M60 98v14M8 60h14M98 60h14M23 23l10 10M87 87l10 10M97 23 87 33M33 87 23 97"/>
        </g>
        <circle cx="60" cy="60" r="28" fill="var(--ok)"/>
        <path d="m47 61 9 9 18-19" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <div><h1>${title}</h1><p class="lead">${esc(lead)}</p></div>
      <div class="kpis">
        <div class="kpi"><b>+${finished.xp}</b><span>pontos</span></div>
        <div class="kpi"><b>${acc}%</b><span>de primeira</span></div>
        <div class="kpi"><b>${mm}</b><span>minutos</span></div>
      </div>
      ${
        showBreak
          ? `<div class="break">${I.leaf}<div><strong>${S.chain.n} lições seguidas.</strong><br>Uma pausa de 5 minutos ajuda a fixar o que você viu. Levanta, bebe água, volta depois.</div></div>`
          : ""
      }
      <div class="actions">
        ${
          nxt && !showBreak
            ? `<button class="btn btn-primary" data-a="next">${I.play}<span>Próxima: ${esc(nxt.l.title)}</span></button>`
            : ""
        }
        <button class="btn ${nxt && !showBreak ? "btn-ghost" : "btn-primary"}" data-a="home">${showBreak ? "Fazer uma pausa" : "Parar por aqui"}</button>
        ${nxt && showBreak ? `<button class="btn btn-ghost" data-a="next">Continuar mesmo assim</button>` : ""}
      </div>
    </div>`;
    $app.querySelectorAll("[data-a]").forEach(
      (b) => (b.onclick = () => (b.dataset.a === "next" ? startLesson(nxt.l.id) : renderHome()))
    );
    bindKeys({ enter: () => $app.querySelector(".actions .btn").click() });
    focusHead();
    if (goalJustMet) setTimeout(() => toast("Meta do dia feita. O resto é bônus."), 600);
  }

  function confirmExit() {
    sheet(
      `<h2>Sair da lição?</h2>
       <p class="note">Seu progresso fica salvo. Na tela inicial aparece “Retomar de onde parei”.</p>
       <button class="btn btn-primary" data-s="stay">Continuar estudando</button>
       <button class="btn btn-ghost" data-s="leave">Sair</button>`,
      (a, close) => {
        close();
        if (a === "leave") renderHome();
      }
    );
  }

  /* ---------- Teclado ---------- */
  let keyMap = {};
  function bindKeys(m) {
    keyMap = m;
  }
  document.addEventListener("keydown", (e) => {
    if (document.querySelector(".sheet-wrap")) {
      if (e.key === "Escape") document.querySelector(".sheet-wrap").click();
      return;
    }
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "Enter" && keyMap.enter) {
      const t = e.target;
      if (t && t.tagName === "BUTTON" && !t.hasAttribute("data-go") && !t.closest(".actions")) return; // deixa o botão focado agir
      e.preventDefault();
      keyMap.enter();
    } else if (/^[1-9]$/.test(e.key) && keyMap.num) {
      keyMap.num(Number(e.key) - 1);
    } else if (e.key === "Escape" && run) {
      confirmExit();
    }
  });

  /* =========================================================
     TIPOS DE EXERCÍCIO
     Cada um devolve { ready(), check() -> {ok, answer}, lock(), key(n) }
     ========================================================= */
  const EX = {};

  // Múltipla escolha
  EX.mc = (it, stage, kicker, changed) => {
    const opts = shuffle(it.options.map((t, i) => ({ t, ok: i === 0 })));
    let sel = -1;
    stage.innerHTML = `<h2 class="q">${esc(it.q)}</h2>${kicker("Toque na alternativa certa.")}<div class="options" role="radiogroup">${opts
      .map(
        (o, i) =>
          `<button class="opt" role="radio" aria-checked="false" data-i="${i}"><span class="k">${i + 1}</span><span>${esc(o.t)}</span></button>`
      )
      .join("")}</div>`;
    const btns = [...stage.querySelectorAll(".opt")];
    const choose = (i) => {
      if (!btns[i] || btns[i].disabled) return;
      sel = i;
      btns.forEach((b, j) => {
        b.classList.toggle("sel", j === i);
        b.setAttribute("aria-checked", j === i);
      });
      changed();
    };
    btns.forEach((b, i) => (b.onclick = () => choose(i)));
    return {
      ready: () => sel >= 0,
      key: choose,
      check: () => {
        const ok = opts[sel].ok;
        btns.forEach((b, j) => {
          if (opts[j].ok) b.classList.add("right");
          else if (j === sel) b.classList.add("wrong");
        });
        return { ok, answer: it.options[0] };
      },
      lock: () => btns.forEach((b) => (b.disabled = true)),
    };
  };

  // Verdadeiro ou falso
  EX.tf = (it, stage, kicker, changed) => {
    let sel = null;
    stage.innerHTML = `<h2 class="q">${esc(it.q)}</h2>${kicker("Verdadeiro ou falso?")}
      <div class="tf" role="radiogroup">
        <button class="opt" role="radio" aria-checked="false" data-v="1">${I.t}<span>Verdadeiro</span><span class="k" aria-hidden="true">1</span></button>
        <button class="opt" role="radio" aria-checked="false" data-v="0">${I.f}<span>Falso</span><span class="k" aria-hidden="true">2</span></button>
      </div>`;
    const btns = [...stage.querySelectorAll(".opt")];
    const choose = (i) => {
      if (!btns[i] || btns[i].disabled) return;
      sel = i === 0;
      btns.forEach((b, j) => {
        b.classList.toggle("sel", j === i);
        b.setAttribute("aria-checked", j === i);
      });
      changed();
    };
    btns.forEach((b, i) => (b.onclick = () => choose(i)));
    return {
      ready: () => sel !== null,
      key: choose,
      check: () => {
        const ok = sel === it.answer;
        btns.forEach((b, j) => {
          const v = j === 0;
          if (v === it.answer) b.classList.add("right");
          else if (v === sel) b.classList.add("wrong");
        });
        return { ok, answer: it.answer ? "Verdadeiro" : "Falso" };
      },
      lock: () => btns.forEach((b) => (b.disabled = true)),
    };
  };

  // Completar a lacuna
  EX.fill = (it, stage, kicker, changed) => {
    const opts = shuffle(it.options.map((t, i) => ({ t, ok: i === 0 })));
    let sel = -1;
    const [a, b] = it.text.split("___");
    stage.innerHTML = `<h2 class="sentence">${esc(a)}<span class="blank empty" aria-live="polite">______</span>${esc(b || "")}</h2>
      ${kicker("Escolha a palavra que completa a frase.")}
      <div class="chips">${opts.map((o, i) => `<button class="chip" data-i="${i}">${esc(o.t)}</button>`).join("")}</div>`;
    const blank = stage.querySelector(".blank");
    const btns = [...stage.querySelectorAll(".chip")];
    const choose = (i) => {
      if (!btns[i] || btns[i].disabled) return;
      sel = i;
      blank.textContent = opts[i].t;
      blank.classList.remove("empty");
      btns.forEach((x, j) => x.classList.toggle("sel", j === i));
      changed();
    };
    btns.forEach((x, i) => (x.onclick = () => choose(i)));
    return {
      ready: () => sel >= 0,
      key: choose,
      check: () => {
        const ok = opts[sel].ok;
        blank.classList.add(ok ? "right" : "wrong");
        return { ok, answer: it.options[0] };
      },
      lock: () => btns.forEach((x) => (x.disabled = true)),
    };
  };

  // Ordenar
  EX.order = (it, stage, kicker, changed) => {
    let pool = shuffle(it.items.map((t, i) => ({ t, i })));
    // evita cair já na ordem certa
    if (pool.every((p, k) => p.i === k)) pool = pool.slice(1).concat(pool[0]);
    const placed = [];
    stage.innerHTML = `<h2 class="q">${esc(it.q)}</h2>${kicker("Toque nos itens na ordem certa.")}
      <ol class="slots" aria-label="Sua ordem"></ol>
      <div class="pool">${pool.map((p, k) => `<button class="pool-item" data-k="${k}">${esc(p.t)}</button>`).join("")}</div>`;
    const slots = stage.querySelector(".slots");
    const poolBtns = [...stage.querySelectorAll(".pool-item")];
    let locked = false;
    const draw = () => {
      slots.innerHTML = placed
        .map((k, n) => `<li style="list-style:none"><button class="slot-item" data-n="${n}"><span class="n">${n + 1}</span>${esc(pool[k].t)}</button></li>`)
        .join("");
      slots.querySelectorAll(".slot-item").forEach(
        (b) =>
          (b.onclick = () => {
            if (locked) return;
            placed.splice(Number(b.dataset.n), 1);
            draw();
          })
      );
      poolBtns.forEach((b, k) => b.classList.toggle("used", placed.includes(k)));
      changed();
    };
    const add = (k) => {
      if (locked || placed.includes(k) || !poolBtns[k]) return;
      placed.push(k);
      draw();
    };
    poolBtns.forEach((b, k) => (b.onclick = () => add(k)));
    return {
      ready: () => placed.length === pool.length,
      key: (n) => {
        // tecla n = n-ésimo item ainda disponível
        const free = pool.map((_, k) => k).filter((k) => !placed.includes(k));
        if (free[n] !== undefined) add(free[n]);
      },
      check: () => {
        const ok = placed.every((k, n) => pool[k].i === n);
        slots.querySelectorAll(".slot-item").forEach((b, n) => b.classList.add(pool[placed[n]].i === n ? "right" : "wrong"));
        return { ok, answer: it.items.map((t, n) => `${n + 1}. ${t}`).join("  ") };
      },
      lock: () => {
        locked = true;
        poolBtns.forEach((b) => (b.disabled = true));
      },
    };
  };

  // Associar pares (corrige na hora; termina sozinho)
  EX.match = (it, stage, kicker, changed, done) => {
    const L = shuffle(it.pairs.map((p, i) => ({ t: p[0], i })));
    const Rr = shuffle(it.pairs.map((p, i) => ({ t: p[1], i })));
    let selL = null,
      selR = null,
      misses = 0,
      paired = 0;
    stage.innerHTML = `<h2 class="q">${esc(it.q)}</h2>${kicker("Toque em um item de cada lado para formar o par.")}
      <div class="match" style="grid-template-rows:repeat(${L.length},auto)">
        <div class="col">${L.map((x, k) => `<button class="tile left" aria-pressed="false" data-k="${k}">${esc(x.t)}</button>`).join("")}</div>
        <div class="col">${Rr.map((x, k) => `<button class="tile right" aria-pressed="false" data-k="${k}">${esc(x.t)}</button>`).join("")}</div>
      </div>`;
    const lb = [...stage.querySelectorAll(".tile.left")];
    const rb = [...stage.querySelectorAll(".tile.right")];
    const tryPair = () => {
      if (selL === null || selR === null) return;
      const a = lb[selL],
        b = rb[selR];
      if (L[selL].i === Rr[selR].i) {
        [a, b].forEach((x) => {
          x.classList.remove("sel");
          x.setAttribute("aria-pressed", "false");
          x.classList.add("paired");
          x.disabled = true;
        });
        paired++;
        buzz(8);
        const nextL = lb.find((x) => !x.disabled);
        if (nextL) nextL.focus({ preventScroll: true });
        if (paired === L.length) {
          setTimeout(
            () =>
              done({
                ok: misses === 0,
                answer: misses ? `Você trocou ${misses} ${misses === 1 ? "ligação" : "ligações"} no caminho.` : "",
              }),
            250
          );
        }
      } else {
        misses++;
        [a, b].forEach((x) => {
          x.classList.remove("sel");
          x.setAttribute("aria-pressed", "false");
          x.classList.add("miss");
          setTimeout(() => x.classList.remove("miss"), 450);
        });
        buzz(30);
      }
      selL = selR = null;
    };
    lb.forEach(
      (b, k) =>
        (b.onclick = () => {
          lb.forEach((x) => (x.classList.remove("sel"), x.setAttribute("aria-pressed", "false")));
          selL = k;
          b.classList.add("sel");
          b.setAttribute("aria-pressed", "true");
          tryPair();
        })
    );
    rb.forEach(
      (b, k) =>
        (b.onclick = () => {
          rb.forEach((x) => (x.classList.remove("sel"), x.setAttribute("aria-pressed", "false")));
          selR = k;
          b.classList.add("sel");
          b.setAttribute("aria-pressed", "true");
          tryPair();
        })
    );
    return {
      ready: () => false,
      check: () => ({ ok: misses === 0 }),
      lock: () => {},
    };
  };

  // Separar em dois grupos
  EX.sort = (it, stage, kicker, changed) => {
    const rows = shuffle(it.items.map(([t, g]) => ({ t, g })));
    const val = rows.map(() => null);
    stage.innerHTML = `<h2 class="q">${esc(it.q)}</h2>${kicker("Escolha o grupo de cada item.")}
      <div class="sort">${rows
        .map(
          (r, k) => `<div class="sort-row" data-k="${k}"><span class="t">${esc(r.t)}</span>
          <span class="seg" role="radiogroup" aria-label="${esc(r.t)}">${it.groups
            .map((g, gi) => `<button role="radio" aria-checked="false" data-g="${gi}">${esc(g)}</button>`)
            .join("")}</span></div>`
        )
        .join("")}</div>`;
    const rowEls = [...stage.querySelectorAll(".sort-row")];
    rowEls.forEach((row, k) =>
      row.querySelectorAll("button").forEach(
        (b) =>
          (b.onclick = () => {
            if (b.disabled) return;
            val[k] = Number(b.dataset.g);
            row.querySelectorAll("button").forEach((x) => {
              x.classList.toggle("on", x === b);
              x.setAttribute("aria-checked", x === b);
            });
            changed();
          })
      )
    );
    return {
      ready: () => val.every((v) => v !== null),
      check: () => {
        let ok = true;
        rowEls.forEach((row, k) => {
          const r = val[k] === rows[k].g;
          ok = ok && r;
          row.classList.add(r ? "right" : "wrong");
        });
        return {
          ok,
          answer: it.groups.map((g, gi) => `${g}: ${it.items.filter((x) => x[1] === gi).map((x) => x[0]).join(", ")}`).join(". "),
        };
      },
      lock: () => stage.querySelectorAll(".seg button").forEach((b) => (b.disabled = true)),
    };
  };

  /* =========================================================
     FOLHAS: ajustes e confirmações
     ========================================================= */
  function sheet(inner, onAction) {
    const opener = document.activeElement;
    const wrap = h(`<div class="sheet-wrap"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title">${inner}</div></div>`);
    const t = wrap.querySelector("h2");
    if (t) t.id = "sheet-title";
    const close = () => {
      wrap.remove();
      if (opener && opener.isConnected && opener.focus) opener.focus();
    };
    wrap.addEventListener("keydown", (e) => {
      if (e.key !== "Tab") return;
      const f = [...wrap.querySelectorAll("button, input, [href]")].filter((x) => !x.disabled);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    wrap.addEventListener("click", (e) => {
      if (e.target === wrap) close();
    });
    wrap.querySelectorAll("[data-s]").forEach((b) => (b.onclick = () => onAction(b.dataset.s, close)));
    document.body.appendChild(wrap);
    const f = wrap.querySelector("button, input");
    f && f.focus();
    return wrap;
  }

  function openSettings() {
    const T = (k, label, help) => `<label class="toggle"><span class="tx">${label}<small>${help}</small></span>
      <input type="checkbox" class="switch" data-k="${k}" ${S.settings[k] ? "checked" : ""}></label>`;
    const doneN = Object.keys(S.done).length;
    const w = sheet(
      `<h2>Ajustes</h2>
       <div class="toggles">
       ${T("sound", "Sons de acerto e erro", "Um retorno curto e suave a cada resposta.")}
       ${T("haptics", "Vibração", "No celular, um toque leve a cada resposta.")}
       ${T("calm", "Menos movimento", "Desliga animações e transições.")}
       ${T("big", "Letra maior", "Aumenta o texto de todo o app.")}
       </div>
       <p class="note">Você fez ${doneN} de ${LESSONS.length} lições e tem ${S.xp} pontos. O progresso fica só neste aparelho e neste navegador.</p>
       <button class="btn btn-ghost" data-s="reset">Apagar meu progresso</button>
       <button class="btn btn-primary" data-s="close">Fechar</button>`,
      (a, close) => {
        if (a === "close") {
          close();
          renderHome();
        } else if (a === "reset") {
          close();
          sheet(
            `<h2>Apagar todo o progresso?</h2><p class="note">Pontos, lições feitas, sequência e erros guardados voltam a zero. Não dá para desfazer.</p>
             <button class="btn btn-bad" data-s="yes">Apagar</button><button class="btn btn-ghost" data-s="no">Cancelar</button>`,
            (b, c2) => {
              c2();
              if (b === "yes") {
                const keep = S.settings;
                S = defaults();
                S.settings = keep;
                save();
                toast("Progresso apagado.");
              }
              renderHome();
            }
          );
        }
      }
    );
    w.querySelectorAll(".switch").forEach(
      (sw) =>
        (sw.onchange = () => {
          S.settings[sw.dataset.k] = sw.checked;
          save();
          applySettings();
        })
    );
  }

  /* ---------- Início ---------- */
  applySettings();
  renderHome();
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
