(() => {
  "use strict";

  const STORAGE_KEY = "casa_cotas_senha_v1";
  const THEME_KEY = "casa_cotas_theme_v2";
  const MESES_PT = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];
  const DIAS_1 = ["D", "S", "T", "Q", "Q", "S", "S"];
  const DIAS_LONGOS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  const SUBCOTA_LABEL = {
    feira: "Feira",
    reposicao: "Pão, leite e reposição",
    frios: "Frios e laticínios",
    besteiras: "Besteiras",
    compra_mes: "Compra do mês",
  };

  const GRUPO_COR = {
    "Casa e comida": "var(--c-comida)",
    "Saúde": "var(--c-saude)",
    "Contas fixas": "var(--c-fixas)",
    "Transporte": "var(--c-transp)",
    "Lazer e pessoal": "var(--c-lazer)",
    "Imprevistos": "var(--c-imprev)",
    "Reserva e doações": "var(--c-imprev)",
  };

  const ICONS = {
    feira: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>`,
    reposicao: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>`,
    frios: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>`,
    besteiras: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>`,
    uber_dia: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14v-5l-2-5H7l-2 5z"></path><circle cx="7.5" cy="17.5" r="1.5"></circle><circle cx="16.5" cy="17.5" r="1.5"></circle></svg>`,
    gasolina: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 22V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17"></path><path d="M15 11h2a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2v0"></path><line x1="6" y1="9" x2="12" y2="9"></line></svg>`,
    carro: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>`,
    lazer: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line></svg>`,
    uber_lazer: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"></polygon></svg>`,
    doacoes: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
    default: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle></svg>`,
  };

  let APP_DATA = null;
  let CURRENT_PASSWORD = null;
  let ACTIVE_VIEW = "semana";
  let ACTIVE_MONTH = null;
  let WEEK_OFFSET = 0;
  let SELECTED_BENTO = null;
  let MONTH_FILTER = "todas";
  let GASTOS_PERIOD = "semana";
  let GASTOS_COTA = "TODAS";
  let DEFERRED_INSTALL_PROMPT = null;

  const $ = (id) => document.getElementById(id);

  function fmtBRL(v) {
    const neg = v < 0;
    const s = Math.abs(v).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return (neg ? "–R$ " : "R$ ") + s;
  }

  function fmtShort(v) {
    const abs = Math.abs(v);
    const s = abs % 1 === 0
      ? abs.toLocaleString("pt-BR", { maximumFractionDigits: 0 })
      : abs.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return (v < 0 ? "–R$ " : "R$ ") + s;
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseISO(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function toISO(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }

  function addDays(date, n) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    d.setDate(d.getDate() + n);
    return d;
  }

  function fmtDM(date) {
    return `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}`;
  }

  function getTodayDate() {
    const now = new Date();
    const localToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (!APP_DATA || !APP_DATA.data_referencia) return localToday;
    const ref = parseISO(APP_DATA.data_referencia);
    return localToday >= ref ? localToday : ref;
  }

  function getWeekBounds(baseDate, offsetWeeks = 0) {
    const dow = baseDate.getDay();
    const diffToSat = (dow + 1) % 7;
    const sat = addDays(baseDate, -diffToSat + offsetWeeks * 7);
    const fri = addDays(sat, 6);
    const minDate = parseISO(APP_DATA.data_inicio_cotas || "2026-12-01");
    const effectiveStart = sat < minDate ? minDate : sat;
    return { sat, fri, effectiveStart, startISO: toISO(effectiveStart), endISO: toISO(fri) };
  }

  function getOrcamentoParaMes(ym) {
    const hist = APP_DATA && APP_DATA.orcamentos_historicos && APP_DATA.orcamentos_historicos[ym];
    if (hist) return hist;
    return {
      meta_mensal: (APP_DATA && APP_DATA.meta_mensal) || 9500,
      cotas_mes: (APP_DATA && APP_DATA.cotas_mes) || [],
      cotas_semana: (APP_DATA && APP_DATA.cotas_semana) || [],
      combinados: (APP_DATA && APP_DATA.combinados) || [],
    };
  }

  function severity(gasto, cota) {
    if (cota <= 0) return "";
    const pct = (gasto / cota) * 100;
    if (pct >= 100) return "bad";
    if (pct >= 80) return "warn";
    return "";
  }

  // ===== TEMA CLARO / ESCURO =====
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const icon = $("theme-icon");
    if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
  }

  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (_) {}
    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
    } else {
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      applyTheme(prefersDark ? "dark" : "light");
    }
  }

  // ===== CRIPTOGRAFIA WEB CRYPTO =====
  function b64ToBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function decryptPayload(encObj, password) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error("Abra via HTTPS ou localhost para descriptografar.");
    }
    const baseKey = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
    const aesKey = await crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: b64ToBytes(encObj.salt), iterations: encObj.iter || 310000, hash: "SHA-256" },
      baseKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"]
    );
    const plainBuf = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64ToBytes(encObj.iv) }, aesKey, b64ToBytes(encObj.ct));
    return JSON.parse(new TextDecoder().decode(plainBuf));
  }

  async function fetchEncrypted() {
    const resp = await fetch(`dados.enc.json?t=${Date.now()}`, { cache: "no-store" });
    if (!resp.ok) throw new Error("Não foi possível carregar os dados.");
    return resp.json();
  }

  function showLockScreen(errorMsg = "") {
    document.documentElement.classList.remove("has-saved-pwd");
    const sp = $("splash-screen");
    if (sp) sp.classList.add("hidden");
    $("app-shell").classList.add("hidden");
    $("lock-screen").classList.remove("hidden");
    if (errorMsg) {
      $("unlock-error").textContent = errorMsg;
      $("unlock-error").classList.remove("hidden");
    } else {
      $("unlock-error").classList.add("hidden");
    }
  }

  async function tryUnlock(password, remember) {
    $("unlock-error").classList.add("hidden");
    const btn = $("unlock-btn");
    btn.disabled = true;
    btn.textContent = "Abrindo...";
    let encObj;
    try {
      encObj = await fetchEncrypted();
    } catch (_) {
      showLockScreen("Sem conexão para carregar os dados. Tente novamente quando tiver internet.");
      btn.disabled = false;
      btn.textContent = "Entrar";
      return;
    }
    try {
      APP_DATA = await decryptPayload(encObj, password);
      CURRENT_PASSWORD = password;
      if (remember) {
        try { localStorage.setItem(STORAGE_KEY, password); } catch (_) {}
      }
      initAppAfterUnlock();
    } catch (_) {
      CURRENT_PASSWORD = null;
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      showLockScreen("Senha incorreta. Tente novamente.");
    } finally {
      btn.disabled = false;
      btn.textContent = "Entrar";
    }
  }

  function initAppAfterUnlock() {
    document.documentElement.classList.remove("has-saved-pwd");
    const sp = $("splash-screen");
    if (sp) sp.classList.add("hidden");
    $("lock-screen").classList.add("hidden");
    $("app-shell").classList.remove("hidden");

    const [dPart, hPart] = (APP_DATA.atualizado_em || "").split(" ");
    $("atualizado-badge").textContent = dPart && hPart ? `Atualizado ${dPart.slice(0, 5)} às ${hPart}` : `Atualizado ${APP_DATA.atualizado_em}`;

    const mesesSet = new Set(APP_DATA.gastos.map((g) => g.mes));
    mesesSet.add(toISO(getTodayDate()).slice(0, 7));
    const meses = Array.from(mesesSet).sort().reverse();
    if (!ACTIVE_MONTH || !mesesSet.has(ACTIVE_MONTH)) ACTIVE_MONTH = meses[0];

    const monthOpts = meses.map((m) => {
      const [y, mm] = m.split("-").map(Number);
      return `<option value="${m}" ${m === ACTIVE_MONTH ? "selected" : ""}>${MESES_PT[mm - 1]} ${y}</option>`;
    }).join("");
    $("month-select").innerHTML = monthOpts;
    $("gastos-month-select").innerHTML = monthOpts;

    const orcHoje = getOrcamentoParaMes(toISO(getTodayDate()).slice(0, 7));
    $("combinados-list").innerHTML = (orcHoje.combinados || []).map((t) => `<li>${esc(t)}</li>`).join("");

    renderAll();
  }

  function renderAll() {
    renderSemana();
    renderMes();
    renderGastos();
  }

  // ===== ABA 1: SEMANA =====
  function renderSemana() {
    const today = getTodayDate();
    const wb = getWeekBounds(today, WEEK_OFFSET);
    const minDate = parseISO(APP_DATA.data_inicio_cotas || "2026-12-01");

    const prevBounds = getWeekBounds(today, WEEK_OFFSET - 1);
    $("week-prev").disabled = prevBounds.fri < minDate;
    $("week-next").disabled = WEEK_OFFSET >= 0;

    $("week-title").textContent = `${fmtDM(wb.effectiveStart)} – ${fmtDM(wb.fri)}`;

    const diffDays = Math.round((wb.fri - today) / 86400000);
    const chip = $("week-countdown");
    const chipTxt = $("week-countdown-text");
    chip.className = "status-chip";
    if (diffDays < 0) {
      chip.classList.add("neutral");
      chipTxt.textContent = "Semana encerrada";
    } else if (diffDays === 0) {
      chip.classList.add("warn");
      chipTxt.textContent = `Fecha hoje · sex ${fmtDM(wb.fri)}`;
    } else if (diffDays === 1) {
      chip.classList.add("warn");
      chipTxt.textContent = `Falta 1 dia · fecha sex ${fmtDM(wb.fri)}`;
    } else {
      chip.classList.add("ok");
      chipTxt.textContent = `Faltam ${diffDays} dias · fecha sex ${fmtDM(wb.fri)}`;
    }

    // 7-day timeline
    let stripHTML = "";
    const todayISO = toISO(today);
    for (let i = 0; i < 7; i++) {
      const d = addDays(wb.sat, i);
      const iso = toISO(d);
      const cls = [
        "t-day",
        d < minDate ? "out" : "",
        iso === todayISO ? "today" : "",
        d < today && d >= minDate ? "past" : "",
        i === 6 ? "close-day" : "",
      ].filter(Boolean).join(" ");
      stripHTML += `<div class="${cls}"><span>${DIAS_1[d.getDay()]}</span><strong>${String(d.getDate()).padStart(2, "0")}</strong></div>`;
    }
    $("week-days-strip").innerHTML = stripHTML;

    // Expenses of the week (seleciona orçamento da vigência de início da semana: 2026-12 vs 2027-01+)
    const orcSem = getOrcamentoParaMes(wb.startISO.slice(0, 7));
    const cotasSemanaAtivas = orcSem.cotas_semana || [];
    const gastosSem = APP_DATA.gastos.filter((g) => g.data >= wb.startISO && g.data <= wb.endISO);
    const cotaTotalSem = cotasSemanaAtivas.reduce((a, b) => a + b.cota, 0);
    const porSub = {};
    cotasSemanaAtivas.forEach((s) => { porSub[s.id] = []; });

    let totalComidaSem = 0;
    let totalCompraMesSem = 0;
    gastosSem.forEach((g) => {
      if (g.cota === "comida") {
        if (g.subcota === "compra_mes") totalCompraMesSem += g.valor;
        else {
          const sid = porSub[g.subcota] ? g.subcota : "reposicao";
          porSub[sid].push(g);
          totalComidaSem += g.valor;
        }
      }
    });

    const pctRaw = cotaTotalSem > 0 ? (totalComidaSem / cotaTotalSem) * 100 : 0;
    const pctClamped = Math.min(100, pctRaw);
    const sev = severity(totalComidaSem, cotaTotalSem);
    const circ = 2 * Math.PI * 46;
    const ring = $("week-ring");
    ring.style.strokeDashoffset = (circ * (1 - pctClamped / 100)).toFixed(2);
    ring.setAttribute("class", `ring-fg ${sev}`);

    $("week-pct").textContent = `${Math.round(pctRaw)}%`;
    $("week-gasto").textContent = fmtBRL(totalComidaSem);
    $("week-cota").textContent = fmtBRL(cotaTotalSem);

    const restSem = cotaTotalSem - totalComidaSem;
    const stPill = $("week-status-pill");
    stPill.className = `neutral-metric ${restSem < 0 ? "bad" : ""}`;
    stPill.textContent = restSem >= 0
      ? `Restam ${fmtBRL(restSem)} até o teto`
      : `Acima do teto em ${fmtBRL(Math.abs(restSem))}`;

    const proxSab = addDays(wb.fri, 1);
    const notaCompra = totalCompraMesSem > 0
      ? ` Compra do mês (${fmtBRL(totalCompraMesSem)}) entra na cota mensal.`
      : "";
    $("week-note").textContent = `Próxima semana abre sábado, ${fmtDM(proxSab)}.${notaCompra}`;

    // Bento Grid (2x2 em 2026-12; 1+2 em 2027-01+)
    const bentoEl = $("week-bento");
    bentoEl.classList.toggle("cols-3", cotasSemanaAtivas.length === 3);
    bentoEl.innerHTML = cotasSemanaAtivas.map((s) => {
      const lista = porSub[s.id] || [];
      const gasto = lista.reduce((a, b) => a + b.valor, 0);
      const pct = s.cota > 0 ? (gasto / s.cota) * 100 : 0;
      const sv = severity(gasto, s.cota);
      const rest = s.cota - gasto;
      const foot = rest >= 0 ? `Restam ${fmtShort(rest)}` : `Acima ${fmtShort(Math.abs(rest))}`;
      const isSel = SELECTED_BENTO === s.id;
      return `
        <button type="button" class="bento-card ${isSel ? "selected" : ""}" data-sub="${s.id}">
          <div class="bento-top">
            <span class="cat-icon">${ICONS[s.id] || ICONS.default}</span>
            <span class="bento-pct ${sv}">${Math.round(pct)}%</span>
          </div>
          <div class="bento-title">${esc(s.rotulo)}</div>
          <div class="bento-money">
            <strong>${fmtShort(gasto)}</strong>
            <span>/ ${fmtShort(s.cota)}</span>
          </div>
          <div class="bar-thin"><div class="bar-thin-fill ${sv}" style="width:${Math.min(100, pct).toFixed(1)}%"></div></div>
          <div class="bento-foot ${rest < 0 ? "bad" : ""}">${foot}</div>
        </button>`;
    }).join("");

    bentoEl.querySelectorAll(".bento-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sid = btn.dataset.sub;
        SELECTED_BENTO = SELECTED_BENTO === sid ? null : sid;
        renderSemana();
      });
    });

    // Drawer for selected Bento card
    const drawer = $("bento-drawer");
    if (SELECTED_BENTO && porSub[SELECTED_BENTO]) {
      const meta = cotasSemanaAtivas.find((x) => x.id === SELECTED_BENTO);
      const items = porSub[SELECTED_BENTO];
      drawer.classList.remove("hidden");
      drawer.innerHTML = `
        <div class="drawer-head">
          <span>${esc(meta.rotulo)} · ${items.length} ${items.length === 1 ? "lançamento" : "lançamentos"}</span>
          <button type="button" class="drawer-close" id="close-drawer">Fechar</button>
        </div>
        ${items.length === 0
          ? `<div class="subtle-footnote">Nenhum gasto nesta cota nesta semana.</div>`
          : items.map((it) => `
              <div class="drawer-row">
                <span>${it.data.slice(8, 10)}/${it.data.slice(5, 7)} · ${esc(it.item)}</span>
                <strong>${fmtBRL(it.valor)}</strong>
              </div>`).join("")}`;
      $("close-drawer").addEventListener("click", () => { SELECTED_BENTO = null; renderSemana(); });
    } else {
      drawer.classList.add("hidden");
    }

    // Outros gastos variáveis na semana (sem "ref. semanal"; mostra gasto da semana + acumulado no teto do mês)
    const mesRefSem = WEEK_OFFSET === 0 ? toISO(today).slice(0, 7) : wb.startISO.slice(0, 7);
    const orcMesRef = getOrcamentoParaMes(mesRefSem);
    const gastosMesRef = APP_DATA.gastos.filter((g) => g.mes === mesRefSem && g.cota !== "fim_ano");
    const variaveis = orcMesRef.cotas_mes.filter((c) => c.cota_semana_ref);
    $("week-variaveis-list").innerHTML = variaveis.map((c) => {
      const gastoSem = gastosSem.filter((g) => g.cota === c.id).reduce((a, b) => a + b.valor, 0);
      const gastoMes = gastosMesRef.filter((g) => g.cota === c.id).reduce((a, b) => a + b.valor, 0);
      const tetoMes = c.cota_mes;
      const pctMes = tetoMes > 0 ? (gastoMes / tetoMes) * 100 : 0;
      const sv = severity(gastoMes, tetoMes);
      const mesTxt = gastoMes > tetoMes
        ? `No mês: ${fmtShort(gastoMes)} (acima ${fmtShort(gastoMes - tetoMes)})`
        : `No mês: ${fmtShort(gastoMes)} / ${fmtShort(tetoMes)} (${Math.round(pctMes)}%)`;
      return `
        <div class="list-row">
          <div class="list-row-main">
            <div class="list-left">
              <span class="cat-icon">${ICONS[c.id] || ICONS.default}</span>
              <div class="list-titles">
                <span class="list-name">${esc(c.rotulo)}</span>
                <span class="list-sub">${mesTxt}</span>
              </div>
            </div>
            <div class="list-right">
              <div class="list-val">${fmtBRL(gastoSem)}</div>
              <div class="list-pct ${sv}">na semana</div>
            </div>
          </div>
          <div class="bar-thin"><div class="bar-thin-fill ${sv}" style="width:${Math.min(100, pctMes).toFixed(1)}%"></div></div>
        </div>`;
    }).join("");
  }

  // ===== ABA 2: MÊS =====
  function renderMes() {
    const orcMes = getOrcamentoParaMes(ACTIVE_MONTH);
    const gastosMesTodos = APP_DATA.gastos.filter((g) => g.mes === ACTIVE_MONTH);
    const gastosMes = gastosMesTodos.filter((g) => g.cota !== "fim_ano");
    const gastosFimAno = gastosMesTodos.filter((g) => g.cota === "fim_ano");
    const total = gastosMes.reduce((a, b) => a + b.valor, 0);
    const totalFimAno = gastosFimAno.reduce((a, b) => a + b.valor, 0);
    const meta = orcMes.meta_mensal || 9500;
    const pct = meta > 0 ? (total / meta) * 100 : 0;

    $("month-gasto").textContent = fmtBRL(total);
    $("month-meta").textContent = fmtBRL(meta);
    $("month-pct-txt").textContent = `${pct.toFixed(1).replace(".", ",")}%`;

    const today = getTodayDate();
    const [y, m] = ACTIVE_MONTH.split("-").map(Number);
    const diasTotal = new Date(y, m, 0).getDate();
    const isCurr = toISO(today).slice(0, 7) === ACTIVE_MONTH;
    const diaAtual = isCurr ? Math.min(today.getDate(), diasTotal) : diasTotal;
    const pctTempo = (diaAtual / diasTotal) * 100;

    $("month-day-big").textContent = isCurr ? `Dia ${diaAtual} de ${diasTotal}` : `${MESES_PT[m - 1].slice(0, 3)}/${String(y).slice(2)}`;
    $("month-day-sub").textContent = isCurr ? `${Math.round(pctTempo)}% do mês` : "mês fechado";

    const pace = $("month-pace-badge");
    if (total > meta) {
      pace.className = "status-chip bad";
      pace.textContent = `Acima do teto em ${fmtShort(total - meta)}`;
    } else {
      pace.className = "status-chip hidden";
      pace.textContent = "";
    }

    const fimAno = APP_DATA.cota_fim_ano && APP_DATA.cota_fim_ano.mes === ACTIVE_MONTH ? APP_DATA.cota_fim_ano : null;
    $("month-note").textContent = fimAno
      ? `As cotas de dezembro valem até 31/12. Gastos de Natal e Ano Novo (${fimAno.periodo}) têm cota excepcional à parte de até ${fmtShort(fimAno.teto)}.`
      : "Acompanhamento do teto mensal por grupo.";

    // Map gastos por cota e grupo
    const porCota = {};
    let compraMesVal = 0;
    let semanalMesVal = 0;
    gastosMes.forEach((g) => {
      porCota[g.cota] = (porCota[g.cota] || 0) + g.valor;
      if (g.cota === "comida") {
        if (g.subcota === "compra_mes") compraMesVal += g.valor;
        else semanalMesVal += g.valor;
      }
    });

    const grupos = new Map();
    orcMes.cotas_mes.forEach((c) => {
      if (!grupos.has(c.grupo)) grupos.set(c.grupo, []);
      grupos.get(c.grupo).push(c);
    });

    // Barra segmentada proporcional ao teto ou ao gasto atual
    const segBar = $("month-seg-bar");
    const segLegend = $("month-seg-legend");
    let slicesHTML = "";
    let legendHTML = "";
    grupos.forEach((cotas, gNome) => {
      const gTot = cotas.reduce((a, c) => a + (porCota[c.id] || 0), 0);
      if (gTot <= 0) return;
      const w = (gTot / Math.max(total, 1)) * 100;
      const cor = GRUPO_COR[gNome] || "var(--accent)";
      slicesHTML += `<div class="seg-slice" style="width:${w.toFixed(1)}%; background:${cor};" title="${esc(gNome)}: ${fmtBRL(gTot)}"></div>`;
      legendHTML += `<span class="seg-leg-item"><span class="seg-dot" style="background:${cor};"></span>${esc(gNome)} ${fmtShort(gTot)}</span>`;
    });
    segBar.innerHTML = slicesHTML || `<div class="seg-slice" style="width:100%; background:var(--surface-2);"></div>`;
    segLegend.innerHTML = legendHTML || `<span>Sem gastos registrados neste mês.</span>`;

    // Inset Grouped sections
    let groupsHTML = "";
    let anyShown = false;
    grupos.forEach((cotas, gNome) => {
      const vis = cotas.filter((c) => {
        const g = porCota[c.id] || 0;
        if (MONTH_FILTER === "com_gasto") return g > 0;
        if (MONTH_FILTER === "alerta") return c.cota_mes > 0 && (g / c.cota_mes) > 1.02 + 1e-9;
        return true;
      });
      if (vis.length === 0) return;
      anyShown = true;

      const gTot = cotas.reduce((a, c) => a + (porCota[c.id] || 0), 0);
      const cTot = cotas.reduce((a, c) => a + c.cota_mes, 0);
      const cor = GRUPO_COR[gNome] || "var(--accent)";

      const rowsHTML = vis.map((c) => {
        const val = porCota[c.id] || 0;
        const pc = c.cota_mes > 0 ? (val / c.cota_mes) * 100 : 0;
        const sv = severity(val, c.cota_mes);
        const rightSub = val > c.cota_mes
          ? `Acima ${fmtShort(val - c.cota_mes)}`
          : `${Math.round(pc)}% do teto`;

        const semLabel = (orcMes.cotas_semana || []).some((s) => s.id === "besteiras")
          ? "Semanas (feira/pão/frios/besteiras)"
          : "Semanas (feira/pão/frios)";
        const comidaExtra = c.id === "comida" ? `
          <div class="comida-pills">
            <span class="mini-pill">Estoque / carnes: <strong>${fmtBRL(compraMesVal)}</strong></span>
            <span class="mini-pill">${semLabel}: <strong>${fmtBRL(semanalMesVal)}</strong></span>
          </div>` : "";

        return `
          <div class="list-row">
            <div class="list-row-main">
              <div class="list-titles">
                <span class="list-name">${esc(c.rotulo)}</span>
                <span class="list-sub">Teto: ${fmtShort(c.cota_mes)}</span>
              </div>
              <div class="list-right">
                <div class="list-val">${fmtBRL(val)}</div>
                <div class="list-pct ${sv}">${rightSub}</div>
              </div>
            </div>
            <div class="bar-thin">
              <div class="bar-thin-fill ${sv}" style="width:${Math.min(100, pc).toFixed(1)}%; ${sv ? "" : `background:${cor};`}"></div>
            </div>
            ${comidaExtra}
          </div>`;
      }).join("");

      groupsHTML += `
        <section class="group-block">
          <div class="group-caption">
            <span>${esc(gNome)}</span>
            <span>${fmtShort(gTot)} / ${fmtShort(cTot)}</span>
          </div>
          <div class="sheet grouped-list">${rowsHTML}</div>
        </section>`;
    });

    if (fimAno) {
      const pcFim = fimAno.teto > 0 ? (totalFimAno / fimAno.teto) * 100 : 0;
      const showFim =
        MONTH_FILTER === "todas" ||
        (MONTH_FILTER === "com_gasto" && totalFimAno > 0) ||
        (MONTH_FILTER === "alerta" && pcFim > 102 + 1e-9);
      if (showFim) {
        const svFim = severity(totalFimAno, fimAno.teto);
        const rightFim = totalFimAno > fimAno.teto
          ? `Acima ${fmtShort(totalFimAno - fimAno.teto)}`
          : `${Math.round(pcFim)}% do teto`;
        groupsHTML += `
          <section class="group-block">
            <div class="group-caption">
              <span>Fora do teto padrão · Cota excepcional</span>
              <span>${esc(fimAno.periodo)}</span>
            </div>
            <div class="sheet grouped-list">
              <div class="list-row">
                <div class="list-row-main">
                  <div class="list-titles">
                    <span class="list-name">Natal e Ano Novo</span>
                    <span class="list-sub">Teto máximo: ${fmtShort(fimAno.teto)} · ceia, presentes e fim de ano</span>
                  </div>
                  <div class="list-right">
                    <div class="list-val">${fmtBRL(totalFimAno)}</div>
                    <div class="list-pct ${svFim}">${rightFim}</div>
                  </div>
                </div>
                <div class="bar-thin"><div class="bar-thin-fill ${svFim}" style="width:${Math.min(100, pcFim).toFixed(1)}%"></div></div>
              </div>
            </div>
          </section>`;
        anyShown = true;
      }
    }

    $("month-groups").innerHTML = anyShown
      ? groupsHTML
      : `<div class="empty-box">Nenhuma cota nesse filtro. Tudo dentro do teto.</div>`;
  }

  // ===== ABA 3: GASTOS =====
  function renderGastos() {
    const today = getTodayDate();
    const wb = getWeekBounds(today, 0);
    const query = ($("gastos-search").value || "").trim().toLowerCase();

    $("gastos-month-row").classList.toggle("hidden", GASTOS_PERIOD !== "mes");
    $("gastos-month-select").value = ACTIVE_MONTH;

    const orcGastos = getOrcamentoParaMes(GASTOS_PERIOD === "mes" ? ACTIVE_MONTH : wb.startISO.slice(0, 7));
    const cotaMap = {
      fim_ano: { id: "fim_ano", rotulo: "Natal e Ano Novo", grupo: "Imprevistos" },
    };
    orcGastos.cotas_mes.forEach((c) => { cotaMap[c.id] = c; });

    // Chips rail (somente cotas com gastos no período + Todas)
    const basePeriodo = APP_DATA.gastos.filter((g) =>
      GASTOS_PERIOD === "semana" ? (g.data >= wb.startISO && g.data <= wb.endISO) : (g.mes === ACTIVE_MONTH)
    );
    const cotasPresentes = new Set(basePeriodo.map((g) => g.cota));
    if (GASTOS_COTA !== "TODAS" && !cotasPresentes.has(GASTOS_COTA)) GASTOS_COTA = "TODAS";

    const todasCotasOrdenadas = [...orcGastos.cotas_mes, cotaMap.fim_ano];
    const chipsEl = $("gastos-chips");
    chipsEl.innerHTML = `<button type="button" class="filter-chip ${GASTOS_COTA === "TODAS" ? "active" : ""}" data-chip="TODAS">Todas</button>` +
      todasCotasOrdenadas
        .filter((c) => cotasPresentes.has(c.id))
        .map((c) => `<button type="button" class="filter-chip ${GASTOS_COTA === c.id ? "active" : ""}" data-chip="${c.id}">${esc(c.rotulo)}</button>`)
        .join("");

    chipsEl.querySelectorAll(".filter-chip").forEach((b) => {
      b.addEventListener("click", () => { GASTOS_COTA = b.dataset.chip; renderGastos(); });
    });

    const filtrados = basePeriodo.filter((g) => {
      if (GASTOS_COTA !== "TODAS" && g.cota !== GASTOS_COTA) return false;
      if (query) {
        const cm = cotaMap[g.cota];
        const hay = `${g.item} ${cm ? cm.rotulo : ""} ${SUBCOTA_LABEL[g.subcota] || ""}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const total = filtrados.reduce((a, b) => a + b.valor, 0);
    $("gastos-count").textContent = `${filtrados.length} ${filtrados.length === 1 ? "lançamento" : "lançamentos"}`;
    $("gastos-total").textContent = fmtBRL(total);

    if (filtrados.length === 0) {
      $("gastos-list").innerHTML = `<div class="empty-box">Nenhum gasto encontrado com esse filtro.</div>`;
      return;
    }

    const porDia = new Map();
    filtrados.forEach((g) => {
      if (!porDia.has(g.data)) porDia.set(g.data, []);
      porDia.get(g.data).push(g);
    });

    let html = "";
    porDia.forEach((itens, iso) => {
      const d = parseISO(iso);
      const label = `${fmtDM(d)} · ${DIAS_LONGOS[d.getDay()]}`;
      const rows = itens.map((g) => {
        const cm = cotaMap[g.cota] || { rotulo: g.cota, grupo: "Imprevistos" };
        const cor = GRUPO_COR[cm.grupo] || "var(--accent)";
        const sub = g.subcota && SUBCOTA_LABEL[g.subcota] ? ` · ${SUBCOTA_LABEL[g.subcota]}` : "";
        return `
          <div class="tx-row">
            <div class="tx-left">
              <span class="tx-dot" style="background: color-mix(in srgb, ${cor} 15%, transparent); color:${cor};">
                ${ICONS[g.subcota] || ICONS[g.cota] || ICONS.default}
              </span>
              <div class="tx-info">
                <div class="tx-title">${esc(g.item)}</div>
                <div class="tx-meta">${esc(cm.rotulo)}${esc(sub)}</div>
              </div>
            </div>
            <div class="tx-val">${fmtBRL(g.valor)}</div>
          </div>`;
      }).join("");

      html += `
        <div>
          <div class="extract-day-label">${label}</div>
          <div class="sheet grouped-list">${rows}</div>
        </div>`;
    });

    $("gastos-list").innerHTML = html;
  }

  // ===== EVENTOS =====
  function setupEvents() {
    $("btn-theme").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(cur === "dark" ? "light" : "dark");
    });

    $("toggle-senha").addEventListener("click", () => {
      const inp = $("senha-input");
      const show = inp.type === "password";
      inp.type = show ? "text" : "password";
      $("toggle-senha").textContent = show ? "Ocultar" : "Ver";
    });

    $("unlock-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const s = $("senha-input").value.trim();
      if (s) tryUnlock(s, $("lembrar-check").checked);
    });

    $("btn-logout").addEventListener("click", () => {
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      APP_DATA = null;
      CURRENT_PASSWORD = null;
      $("senha-input").value = "";
      showLockScreen("");
    });

    $("btn-refresh").addEventListener("click", async () => {
      const pwd = CURRENT_PASSWORD || (() => { try { return localStorage.getItem(STORAGE_KEY); } catch (_) { return null; } })();
      if (!pwd) { location.reload(); return; }
      const btn = $("btn-refresh");
      btn.style.opacity = "0.4";
      let encObj;
      try {
        encObj = await fetchEncrypted();
      } catch (_) {
        btn.style.opacity = "1";
        return;
      }
      try {
        APP_DATA = await decryptPayload(encObj, pwd);
        initAppAfterUnlock();
      } catch (_) {
        // A senha foi trocada no servidor: volta para tela de senha com aviso claro
        try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
        APP_DATA = null;
        CURRENT_PASSWORD = null;
        $("senha-input").value = "";
        showLockScreen("A senha da família foi atualizada. Digite a nova senha.");
      }
      btn.style.opacity = "1";
    });

    $("btn-combinados").addEventListener("click", () => $("modal-combinados").classList.remove("hidden"));
    $("close-combinados").addEventListener("click", () => $("modal-combinados").classList.add("hidden"));
    $("modal-combinados").addEventListener("click", (e) => {
      if (e.target === $("modal-combinados")) $("modal-combinados").classList.add("hidden");
    });

    document.querySelectorAll(".dock-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        ACTIVE_VIEW = btn.dataset.view;
        document.querySelectorAll(".dock-btn").forEach((b) => {
          const active = b.dataset.view === ACTIVE_VIEW;
          b.classList.toggle("active", active);
          if (active) b.setAttribute("aria-current", "page");
          else b.removeAttribute("aria-current");
        });
        document.querySelectorAll(".view").forEach((v) => v.classList.toggle("hidden", v.id !== `view-${ACTIVE_VIEW}`));
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    });

    $("week-prev").addEventListener("click", () => { WEEK_OFFSET -= 1; SELECTED_BENTO = null; renderSemana(); });
    $("week-next").addEventListener("click", () => { if (WEEK_OFFSET < 0) { WEEK_OFFSET += 1; SELECTED_BENTO = null; renderSemana(); } });

    $("month-select").addEventListener("change", (e) => {
      ACTIVE_MONTH = e.target.value;
      $("gastos-month-select").value = ACTIVE_MONTH;
      renderMes();
      renderGastos();
    });

    $("gastos-month-select").addEventListener("change", (e) => {
      ACTIVE_MONTH = e.target.value;
      $("month-select").value = ACTIVE_MONTH;
      renderMes();
      renderGastos();
    });

    document.querySelectorAll("[data-mfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        MONTH_FILTER = btn.dataset.mfilter;
        document.querySelectorAll("[data-mfilter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderMes();
      });
    });

    document.querySelectorAll("[data-gperiod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        GASTOS_PERIOD = btn.dataset.gperiod;
        document.querySelectorAll("[data-gperiod]").forEach((b) => b.classList.toggle("active", b === btn));
        renderGastos();
      });
    });

    $("gastos-search").addEventListener("input", renderGastos);

    // Instalação como app (PWA)
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    const dismissed = (() => { try { return sessionStorage.getItem("casa_install_dismissed") === "1"; } catch (_) { return false; } })();

    if (!isStandalone && !dismissed) {
      window.addEventListener("beforeinstallprompt", (e) => {
        e.preventDefault();
        DEFERRED_INSTALL_PROMPT = e;
        $("install-banner").classList.remove("hidden");
      });

      const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
      if (isIOS) {
        $("install-desc").textContent = "No Safari, toque em Compartilhar e depois em “Adicionar à Tela de Início”.";
        $("btn-install-now").classList.add("hidden");
        $("install-banner").classList.remove("hidden");
      }
    }

    $("btn-install-now").addEventListener("click", async () => {
      if (!DEFERRED_INSTALL_PROMPT) return;
      DEFERRED_INSTALL_PROMPT.prompt();
      await DEFERRED_INSTALL_PROMPT.userChoice;
      DEFERRED_INSTALL_PROMPT = null;
      $("install-banner").classList.add("hidden");
    });

    $("btn-install-close").addEventListener("click", () => {
      $("install-banner").classList.add("hidden");
      try { sessionStorage.setItem("casa_install_dismissed", "1"); } catch (_) {}
    });

    window.addEventListener("appinstalled", () => {
      $("install-banner").classList.add("hidden");
    });
  }

  initTheme();
  setupEvents();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }

  const savedPwd = (() => { try { return localStorage.getItem(STORAGE_KEY); } catch (_) { return null; } })();
  if (savedPwd) tryUnlock(savedPwd, true);
})();
