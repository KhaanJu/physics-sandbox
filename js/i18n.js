/**
 * ============================================================================
 * i18n.js — Idioma de la interfaz (español / inglés)
 *
 * El laboratorio está escrito en español. Para mostrarlo en inglés se traduce
 * lo que llega a la pantalla, sin tocar la lógica:
 *   - Los textos y atributos (title, aria-label, placeholder) del documento,
 *     incluidos los que el programa cambia en vivo (MutationObserver).
 *   - El texto dibujado en el lienzo (fillText / strokeText / measureText).
 * El diccionario está en js/i18n_en.js (español → inglés). Las cifras se
 * tratan como comodines, de modo que «Masa 2» usa la entrada «Masa 1» y
 * «2.50 m» usa la de cualquier número; «{$}» en una clave captura texto
 * variable, que también se traduce. Al volver al español se restaura el
 * texto original de cada nodo.
 * ============================================================================
 */

const I18N_NUM = "";
const I18N_NUM_RE = /\d+(?:\.\d+)?/g;
const I18N_ATTRS = ["title", "aria-label", "placeholder"];
const I18N_STORAGE = "lab.lang";

const I18N = {
  lang: "es",
  _exact: null,
  _raw: null,
  _patterns: null,
  _cache: new Map(),
  _texts: new Map(),
  _attrs: new Map(),
  _observer: null,
  _listeners: [],

  /** Prepara el diccionario (una sola vez) */
  _load() {
    if (this._exact) return;
    this._exact = new Map();
    this._raw = new Map();
    this._patterns = [];
    const dict = typeof I18N_EN !== "undefined" ? I18N_EN : {};
    for (const es of Object.keys(dict)) {
      const en = dict[es];
      if (!en) continue;
      const k = this._norm(es);
      const v = this._norm(en);
      if (k.nums.length !== v.nums.length) {
        // Cifras distintas en la traducción: sólo se usa con el texto exacto
        this._raw.set(this._collapse(es), en);
        continue;
      }
      if (k.text.includes("{$}")) {
        const lit = k.text.replace(/\{\$\}/g, "");
        const src = "^" + k.text.split("{$}").map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("(.+?)") + "$";
        this._patterns.push({ re: new RegExp(src), out: v.text, weight: lit.length });
      } else {
        this._exact.set(k.text, v.text);
      }
    }
    this._patterns.sort((a, b) => b.weight - a.weight);
  },

  _collapse(s) {
    return String(s).replace(/\s+/g, " ").trim();
  },

  /** Texto normalizado: espacios colapsados y cifras sustituidas por un comodín */
  _norm(s) {
    const nums = [];
    const text = this._collapse(s).replace(I18N_NUM_RE, (m) => { nums.push(m); return I18N_NUM; });
    return { text, nums };
  },

  /** Traducción de un texto ya normalizado (devuelve null si no se conoce) */
  _tNorm(n, depth = 0) {
    if (!n || depth > 4) return null;
    let r = this._exact.get(n);
    if (r !== undefined) return r;
    if (!/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(n)) return n; // sólo cifras y símbolos
    // Mayúsculas (rótulos): «MÁQUINA DE ATWOOD» → «ATWOOD MACHINE»
    if (n.length > 2 && n === n.toUpperCase() && n !== n.toLowerCase()) {
      if (!this._lower) {
        this._lower = new Map();
        for (const [k, v] of this._exact) if (!this._lower.has(k.toLowerCase())) this._lower.set(k.toLowerCase(), v);
      }
      r = this._lower.get(n.toLowerCase());
      if (r !== undefined) return r.toUpperCase();
    }
    // Dos puntos finales: «Rapidez:» → «Speed:»
    const m = n.match(/^(.*?)(\s*:)$/);
    if (m) {
      r = this._tNorm(m[1], depth + 1);
      if (r !== null) return r + m[2];
    }
    // Plantillas con texto variable
    for (const p of this._patterns) {
      const mm = n.match(p.re);
      if (!mm) continue;
      let i = 1;
      return p.out.replace(/\{\$\}/g, () => {
        const part = mm[i++];
        const tp = this._tNorm(part, depth + 1);
        return tp !== null ? tp : part;
      });
    }
    // Partes separadas por « · », « — », « / », « | », « → », «: »
    const SEP = /( · | — | – | \/ | \| | → |: |; |, )/;
    if (SEP.test(n)) {
      const parts = n.split(SEP);
      let any = false;
      const out = parts.map((p, idx) => {
        if (idx % 2 === 1) return p;
        const tp = this._tNorm(p, depth + 1);
        if (tp !== null && tp !== p) any = true;
        return tp !== null ? tp : p;
      });
      if (any) return out.join("");
    }
    // Corchetes finales: «Masa 2 [1.5 kg]», «Resorte [k = 40 N/m]»
    const bm = n.match(/^(.*\S)(\s*\[[^\[\]]*\])$/);
    if (bm) {
      const a = this._tNorm(bm[1], depth + 1);
      if (a !== null) {
        const inner = bm[2].trim().slice(1, -1);
        const b = this._tNorm(inner, depth + 1);
        return a + bm[2].replace(/\[([^\[\]]*)\]/, () => "[" + (b !== null ? b : inner) + "]");
      }
    }
    // Paréntesis final: «Masa (kg)»
    const pm = n.match(/^(.*\S)(\s*\([^()]*\))$/);
    if (pm) {
      const a = this._tNorm(pm[1], depth + 1);
      if (a !== null) {
        const b = this._tNorm(pm[2].trim().slice(1, -1), depth + 1);
        return a + pm[2].replace(/\(([^()]*)\)/, () => "(" + (b !== null ? b : pm[2].trim().slice(1, -1)) + ")");
      }
    }
    return null;
  },

  /** Traduce un texto al idioma activo (devuelve el original si no hay traducción) */
  t(s) {
    if (this.lang === "es" || s === null || s === undefined) return s;
    const str = String(s);
    if (!str || !/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(str)) return str;
    this._load();
    const lead = str.match(/^\s*/)[0];
    const trail = str.slice(lead.length).match(/\s*$/)[0];
    const raw = this._raw.get(this._collapse(str));
    if (raw !== undefined) return lead + raw + trail;
    const { text, nums } = this._norm(str);
    let tr = this._cache.get(text);
    if (tr === undefined) {
      tr = this._tNorm(text);
      if (this._cache.size > 4000) this._cache.clear();
      this._cache.set(text, tr);
    }
    if (tr === null) { if (this._missing) this._missing.add(this._collapse(str)); return str; }
    let i = 0;
    return lead + tr.replace(//g, () => (i < nums.length ? nums[i++] : "")) + trail;
  },

  /* ---------------- Documento ---------------- */

  _skip(node) {
    const p = node.nodeType === 3 ? node.parentNode : node;
    if (!p || !p.closest) return false;
    return !!p.closest("script, style, textarea, [data-no-i18n]");
  },

  _text(node) {
    if (this._skip(node)) return;
    const cur = node.nodeValue;
    let rec = this._texts.get(node);
    if (rec && cur === rec.applied) return;
    if (!rec || cur !== rec.applied) rec = { orig: cur, applied: cur };
    const out = this.lang === "es" ? rec.orig : this.t(rec.orig);
    rec.applied = out;
    if (out !== cur) node.nodeValue = out;
    if (out !== rec.orig) this._texts.set(node, rec);
    else this._texts.delete(node);
  },

  _attr(el, name) {
    if (!el.hasAttribute(name) || this._skip(el)) return;
    const cur = el.getAttribute(name);
    let map = this._attrs.get(el);
    let rec = map && map[name];
    if (rec && cur === rec.applied) return;
    rec = { orig: cur, applied: cur };
    const out = this.lang === "es" ? rec.orig : this.t(rec.orig);
    rec.applied = out;
    if (out !== cur) el.setAttribute(name, out);
    if (out !== rec.orig) {
      if (!map) { map = {}; this._attrs.set(el, map); }
      map[name] = rec;
    } else if (map) {
      delete map[name];
    }
  },

  _walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { this._text(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = tw.nextNode())) if (n.nodeValue.trim()) this._text(n);
    const els = root.querySelectorAll ? root.querySelectorAll("[title], [aria-label], [placeholder]") : [];
    if (root.nodeType === 1) for (const a of I18N_ATTRS) this._attr(root, a);
    for (const el of els) for (const a of I18N_ATTRS) this._attr(el, a);
  },

  /** Restaura el español en todo lo traducido */
  _restore() {
    for (const [node, rec] of this._texts) {
      if (node.isConnected && node.nodeValue === rec.applied) node.nodeValue = rec.orig;
    }
    this._texts.clear();
    for (const [el, map] of this._attrs) {
      for (const name of Object.keys(map)) {
        const rec = map[name];
        if (el.getAttribute(name) === rec.applied) el.setAttribute(name, rec.orig);
      }
    }
    this._attrs.clear();
  },

  _observe() {
    if (this._observer || typeof MutationObserver === "undefined") return;
    this._observer = new MutationObserver((list) => {
      if (this.lang === "es") return;
      for (const m of list) {
        if (m.type === "characterData") this._text(m.target);
        else if (m.type === "attributes") this._attr(m.target, m.attributeName);
        else for (const n of m.addedNodes) this._walk(n);
      }
    });
    this._observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: I18N_ATTRS });
  },

  /** Cambia el idioma de toda la interfaz y lo recuerda */
  setLang(lang) {
    lang = lang === "en" ? "en" : "es";
    try { localStorage.setItem(I18N_STORAGE, lang); } catch (e) { /* sin almacenamiento */ }
    if (lang === this.lang) return;
    this.lang = lang;
    document.documentElement.lang = lang;
    if (lang === "es") this._restore();
    else this._walk(document.body);
    if (!this._titleEs) this._titleEs = document.title;
    document.title = lang === "es" ? this._titleEs : this.t(this._titleEs);
    for (const fn of this._listeners) { try { fn(lang); } catch (e) { /* oyente roto */ } }
  },

  onChange(fn) {
    this._listeners.push(fn);
  },

  /** Arranque: lienzo traducible, observador y el idioma guardado */
  init() {
    if (typeof window !== "undefined") window.I18N = this;
    const proto = typeof CanvasRenderingContext2D !== "undefined" ? CanvasRenderingContext2D.prototype : null;
    if (proto && !proto._i18n) {
      proto._i18n = true;
      const fill = proto.fillText, stroke = proto.strokeText, measure = proto.measureText;
      proto.fillText = function (s, ...a) { return fill.call(this, I18N.lang === "es" ? s : I18N.t(s), ...a); };
      proto.strokeText = function (s, ...a) { return stroke.call(this, I18N.lang === "es" ? s : I18N.t(s), ...a); };
      proto.measureText = function (s) { return measure.call(this, I18N.lang === "es" ? s : I18N.t(s)); };
    }
    this._observe();
    let saved = "es";
    try { saved = localStorage.getItem(I18N_STORAGE) || "es"; } catch (e) { /* sin almacenamiento */ }
    if (saved === "en") this.setLang("en");
  }
};
