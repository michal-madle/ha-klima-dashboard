const Ae = globalThis, bi = Ae.ShadowRoot && (Ae.ShadyCSS === void 0 || Ae.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, $i = /* @__PURE__ */ Symbol(), nn = /* @__PURE__ */ new WeakMap();
let jn = class {
  constructor(t, e, n) {
    if (this._$cssResult$ = !0, n !== $i) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (bi && t === void 0) {
      const n = e !== void 0 && e.length === 1;
      n && (t = nn.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), n && nn.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const It = (i) => new jn(typeof i == "string" ? i : i + "", void 0, $i), ot = (i, ...t) => {
  const e = i.length === 1 ? i[0] : t.reduce((n, o, s) => n + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(o) + i[s + 1], i[0]);
  return new jn(e, i, $i);
}, wo = (i, t) => {
  if (bi) i.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const n = document.createElement("style"), o = Ae.litNonce;
    o !== void 0 && n.setAttribute("nonce", o), n.textContent = e.cssText, i.appendChild(n);
  }
}, on = bi ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const n of t.cssRules) e += n.cssText;
  return It(e);
})(i) : i;
const { is: xo, defineProperty: ko, getOwnPropertyDescriptor: _o, getOwnPropertyNames: So, getOwnPropertySymbols: Mo, getPrototypeOf: To } = Object, Ue = globalThis, sn = Ue.trustedTypes, Co = sn ? sn.emptyScript : "", Ao = Ue.reactiveElementPolyfillSupport, te = (i, t) => i, Le = { toAttribute(i, t) {
  switch (t) {
    case Boolean:
      i = i ? Co : null;
      break;
    case Object:
    case Array:
      i = i == null ? i : JSON.stringify(i);
  }
  return i;
}, fromAttribute(i, t) {
  let e = i;
  switch (t) {
    case Boolean:
      e = i !== null;
      break;
    case Number:
      e = i === null ? null : Number(i);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(i);
      } catch {
        e = null;
      }
  }
  return e;
} }, yi = (i, t) => !xo(i, t), an = { attribute: !0, type: String, converter: Le, reflect: !1, useDefault: !1, hasChanged: yi };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Ue.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Dt = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = an) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), o = this.getPropertyDescriptor(t, n, e);
      o !== void 0 && ko(this.prototype, t, o);
    }
  }
  static getPropertyDescriptor(t, e, n) {
    const { get: o, set: s } = _o(this.prototype, t) ?? { get() {
      return this[e];
    }, set(a) {
      this[e] = a;
    } };
    return { get: o, set(a) {
      const r = o?.call(this);
      s?.call(this, a), this.requestUpdate(t, r, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? an;
  }
  static _$Ei() {
    if (this.hasOwnProperty(te("elementProperties"))) return;
    const t = To(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(te("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(te("properties"))) {
      const e = this.properties, n = [...So(e), ...Mo(e)];
      for (const o of n) this.createProperty(o, e[o]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [n, o] of e) this.elementProperties.set(n, o);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, n] of this.elementProperties) {
      const o = this._$Eu(e, n);
      o !== void 0 && this._$Eh.set(o, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const n = new Set(t.flat(1 / 0).reverse());
      for (const o of n) e.unshift(on(o));
    } else t !== void 0 && e.push(on(t));
    return e;
  }
  static _$Eu(t, e) {
    const n = e.attribute;
    return n === !1 ? void 0 : typeof n == "string" ? n : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const n of e.keys()) this.hasOwnProperty(n) && (t.set(n, this[n]), delete this[n]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return wo(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, e, n) {
    this._$AK(t, n);
  }
  _$ET(t, e) {
    const n = this.constructor.elementProperties.get(t), o = this.constructor._$Eu(t, n);
    if (o !== void 0 && n.reflect === !0) {
      const s = (n.converter?.toAttribute !== void 0 ? n.converter : Le).toAttribute(e, n.type);
      this._$Em = t, s == null ? this.removeAttribute(o) : this.setAttribute(o, s), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const n = this.constructor, o = n._$Eh.get(t);
    if (o !== void 0 && this._$Em !== o) {
      const s = n.getPropertyOptions(o), a = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : Le;
      this._$Em = o;
      const r = a.fromAttribute(e, s.type);
      this[o] = r ?? this._$Ej?.get(o) ?? r, this._$Em = null;
    }
  }
  requestUpdate(t, e, n, o = !1, s) {
    if (t !== void 0) {
      const a = this.constructor;
      if (o === !1 && (s = this[t]), n ??= a.getPropertyOptions(t), !((n.hasChanged ?? yi)(s, e) || n.useDefault && n.reflect && s === this._$Ej?.get(t) && !this.hasAttribute(a._$Eu(t, n)))) return;
      this.C(t, e, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: n, reflect: o, wrapped: s }, a) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, a ?? e ?? this[t]), s !== !0 || a !== void 0) || (this._$AL.has(t) || (this.hasUpdated || n || (e = void 0), this._$AL.set(t, e)), o === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [o, s] of this._$Ep) this[o] = s;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [o, s] of n) {
        const { wrapped: a } = s, r = this[o];
        a !== !0 || this._$AL.has(o) || r === void 0 || this.C(o, void 0, s, r);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach((n) => n.hostUpdate?.()), this.update(e)) : this._$EM();
    } catch (n) {
      throw t = !1, this._$EM(), n;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
Dt.elementStyles = [], Dt.shadowRootOptions = { mode: "open" }, Dt[te("elementProperties")] = /* @__PURE__ */ new Map(), Dt[te("finalized")] = /* @__PURE__ */ new Map(), Ao?.({ ReactiveElement: Dt }), (Ue.reactiveElementVersions ??= []).push("2.1.2");
const wi = globalThis, rn = (i) => i, Ne = wi.trustedTypes, ln = Ne ? Ne.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, In = "$lit$", bt = `lit$${Math.random().toFixed(9).slice(2)}$`, Hn = "?" + bt, Eo = `<${Hn}>`, At = document, ie = () => At.createComment(""), ne = (i) => i === null || typeof i != "object" && typeof i != "function", xi = Array.isArray, Oo = (i) => xi(i) || typeof i?.[Symbol.iterator] == "function", Xe = `[ 	
\f\r]`, Gt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, dn = /-->/g, hn = />/g, kt = RegExp(`>|${Xe}(?:([^\\s"'>=/]+)(${Xe}*=${Xe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), cn = /'/g, un = /"/g, Un = /^(?:script|style|textarea|title)$/i, Bn = (i) => (t, ...e) => ({ _$litType$: i, strings: t, values: e }), u = Bn(1), x = Bn(2), Bt = /* @__PURE__ */ Symbol.for("lit-noChange"), p = /* @__PURE__ */ Symbol.for("lit-nothing"), pn = /* @__PURE__ */ new WeakMap(), Ct = At.createTreeWalker(At, 129);
function Vn(i, t) {
  if (!xi(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ln !== void 0 ? ln.createHTML(t) : t;
}
const Po = (i, t) => {
  const e = i.length - 1, n = [];
  let o, s = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", a = Gt;
  for (let r = 0; r < e; r++) {
    const l = i[r];
    let d, h, c = -1, m = 0;
    for (; m < l.length && (a.lastIndex = m, h = a.exec(l), h !== null); ) m = a.lastIndex, a === Gt ? h[1] === "!--" ? a = dn : h[1] !== void 0 ? a = hn : h[2] !== void 0 ? (Un.test(h[2]) && (o = RegExp("</" + h[2], "g")), a = kt) : h[3] !== void 0 && (a = kt) : a === kt ? h[0] === ">" ? (a = o ?? Gt, c = -1) : h[1] === void 0 ? c = -2 : (c = a.lastIndex - h[2].length, d = h[1], a = h[3] === void 0 ? kt : h[3] === '"' ? un : cn) : a === un || a === cn ? a = kt : a === dn || a === hn ? a = Gt : (a = kt, o = void 0);
    const b = a === kt && i[r + 1].startsWith("/>") ? " " : "";
    s += a === Gt ? l + Eo : c >= 0 ? (n.push(d), l.slice(0, c) + In + l.slice(c) + bt + b) : l + bt + (c === -2 ? r : b);
  }
  return [Vn(i, s + (i[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), n];
};
class oe {
  constructor({ strings: t, _$litType$: e }, n) {
    let o;
    this.parts = [];
    let s = 0, a = 0;
    const r = t.length - 1, l = this.parts, [d, h] = Po(t, e);
    if (this.el = oe.createElement(d, n), Ct.currentNode = this.el.content, e === 2 || e === 3) {
      const c = this.el.content.firstChild;
      c.replaceWith(...c.childNodes);
    }
    for (; (o = Ct.nextNode()) !== null && l.length < r; ) {
      if (o.nodeType === 1) {
        if (o.hasAttributes()) for (const c of o.getAttributeNames()) if (c.endsWith(In)) {
          const m = h[a++], b = o.getAttribute(c).split(bt), f = /([.?@])?(.*)/.exec(m);
          l.push({ type: 1, index: s, name: f[2], strings: b, ctor: f[1] === "." ? Lo : f[1] === "?" ? No : f[1] === "@" ? Ro : Be }), o.removeAttribute(c);
        } else c.startsWith(bt) && (l.push({ type: 6, index: s }), o.removeAttribute(c));
        if (Un.test(o.tagName)) {
          const c = o.textContent.split(bt), m = c.length - 1;
          if (m > 0) {
            o.textContent = Ne ? Ne.emptyScript : "";
            for (let b = 0; b < m; b++) o.append(c[b], ie()), Ct.nextNode(), l.push({ type: 2, index: ++s });
            o.append(c[m], ie());
          }
        }
      } else if (o.nodeType === 8) if (o.data === Hn) l.push({ type: 2, index: s });
      else {
        let c = -1;
        for (; (c = o.data.indexOf(bt, c + 1)) !== -1; ) l.push({ type: 7, index: s }), c += bt.length - 1;
      }
      s++;
    }
  }
  static createElement(t, e) {
    const n = At.createElement("template");
    return n.innerHTML = t, n;
  }
}
function Vt(i, t, e = i, n) {
  if (t === Bt) return t;
  let o = n !== void 0 ? e._$Co?.[n] : e._$Cl;
  const s = ne(t) ? void 0 : t._$litDirective$;
  return o?.constructor !== s && (o?._$AO?.(!1), s === void 0 ? o = void 0 : (o = new s(i), o._$AT(i, e, n)), n !== void 0 ? (e._$Co ??= [])[n] = o : e._$Cl = o), o !== void 0 && (t = Vt(i, o._$AS(i, t.values), o, n)), t;
}
class zo {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: n } = this._$AD, o = (t?.creationScope ?? At).importNode(e, !0);
    Ct.currentNode = o;
    let s = Ct.nextNode(), a = 0, r = 0, l = n[0];
    for (; l !== void 0; ) {
      if (a === l.index) {
        let d;
        l.type === 2 ? d = new de(s, s.nextSibling, this, t) : l.type === 1 ? d = new l.ctor(s, l.name, l.strings, this, t) : l.type === 6 && (d = new Fo(s, this, t)), this._$AV.push(d), l = n[++r];
      }
      a !== l?.index && (s = Ct.nextNode(), a++);
    }
    return Ct.currentNode = At, o;
  }
  p(t) {
    let e = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(t, n, e), e += n.strings.length - 2) : n._$AI(t[e])), e++;
  }
}
class de {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, e, n, o) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = n, this.options = o, this._$Cv = o?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && t?.nodeType === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = Vt(this, t, e), ne(t) ? t === p || t == null || t === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : t !== this._$AH && t !== Bt && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Oo(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== p && ne(this._$AH) ? this._$AA.nextSibling.data = t : this.T(At.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: e, _$litType$: n } = t, o = typeof n == "number" ? this._$AC(t) : (n.el === void 0 && (n.el = oe.createElement(Vn(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === o) this._$AH.p(e);
    else {
      const s = new zo(o, this), a = s.u(this.options);
      s.p(e), this.T(a), this._$AH = s;
    }
  }
  _$AC(t) {
    let e = pn.get(t.strings);
    return e === void 0 && pn.set(t.strings, e = new oe(t)), e;
  }
  k(t) {
    xi(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let n, o = 0;
    for (const s of t) o === e.length ? e.push(n = new de(this.O(ie()), this.O(ie()), this, this.options)) : n = e[o], n._$AI(s), o++;
    o < e.length && (this._$AR(n && n._$AB.nextSibling, o), e.length = o);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const n = rn(t).nextSibling;
      rn(t).remove(), t = n;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class Be {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, n, o, s) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = t, this.name = e, this._$AM = o, this.options = s, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = p;
  }
  _$AI(t, e = this, n, o) {
    const s = this.strings;
    let a = !1;
    if (s === void 0) t = Vt(this, t, e, 0), a = !ne(t) || t !== this._$AH && t !== Bt, a && (this._$AH = t);
    else {
      const r = t;
      let l, d;
      for (t = s[0], l = 0; l < s.length - 1; l++) d = Vt(this, r[n + l], e, l), d === Bt && (d = this._$AH[l]), a ||= !ne(d) || d !== this._$AH[l], d === p ? t = p : t !== p && (t += (d ?? "") + s[l + 1]), this._$AH[l] = d;
    }
    a && !o && this.j(t);
  }
  j(t) {
    t === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Lo extends Be {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === p ? void 0 : t;
  }
}
class No extends Be {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== p);
  }
}
class Ro extends Be {
  constructor(t, e, n, o, s) {
    super(t, e, n, o, s), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = Vt(this, t, e, 0) ?? p) === Bt) return;
    const n = this._$AH, o = t === p && n !== p || t.capture !== n.capture || t.once !== n.once || t.passive !== n.passive, s = t !== p && (n === p || o);
    o && this.element.removeEventListener(this.name, this, n), s && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Fo {
  constructor(t, e, n) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    Vt(this, t);
  }
}
const Do = wi.litHtmlPolyfillSupport;
Do?.(oe, de), (wi.litHtmlVersions ??= []).push("3.3.3");
const jo = (i, t, e) => {
  const n = e?.renderBefore ?? t;
  let o = n._$litPart$;
  if (o === void 0) {
    const s = e?.renderBefore ?? null;
    n._$litPart$ = o = new de(t.insertBefore(ie(), s), s, void 0, e ?? {});
  }
  return o._$AI(i), o;
};
const ki = globalThis;
class it extends Dt {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = jo(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return Bt;
  }
}
it._$litElement$ = !0, it.finalized = !0, ki.litElementHydrateSupport?.({ LitElement: it });
const Io = ki.litElementPolyfillSupport;
Io?.({ LitElement: it });
(ki.litElementVersions ??= []).push("4.2.2");
const qn = /* @__PURE__ */ Symbol.for(""), Ho = (i) => {
  if (i?.r === qn) return i?._$litStatic$;
}, _i = (i) => ({ _$litStatic$: i, r: qn }), fn = /* @__PURE__ */ new Map(), Uo = (i) => (t, ...e) => {
  const n = e.length;
  let o, s;
  const a = [], r = [];
  let l, d = 0, h = !1;
  for (; d < n; ) {
    for (l = t[d]; d < n && (s = e[d], (o = Ho(s)) !== void 0); ) l += o + t[++d], h = !0;
    d !== n && r.push(s), a.push(l), d++;
  }
  if (d === n && a.push(t[n]), h) {
    const c = a.join("$$lit$$");
    (t = fn.get(c)) === void 0 && (a.raw = a, fn.set(c, t = a)), e = r;
  }
  return i(t, ...e);
}, Si = Uo(u);
const Bo = { attribute: !0, type: String, converter: Le, reflect: !1, hasChanged: yi }, Vo = (i = Bo, t, e) => {
  const { kind: n, metadata: o } = e;
  let s = globalThis.litPropertyMetadata.get(o);
  if (s === void 0 && globalThis.litPropertyMetadata.set(o, s = /* @__PURE__ */ new Map()), n === "setter" && ((i = Object.create(i)).wrapped = !0), s.set(e.name, i), n === "accessor") {
    const { name: a } = e;
    return { set(r) {
      const l = t.get.call(this);
      t.set.call(this, r), this.requestUpdate(a, l, i, !0, r);
    }, init(r) {
      return r !== void 0 && this.C(a, void 0, i, r), r;
    } };
  }
  if (n === "setter") {
    const { name: a } = e;
    return function(r) {
      const l = this[a];
      t.call(this, r), this.requestUpdate(a, l, i, !0, r);
    };
  }
  throw Error("Unsupported decorator location: " + n);
};
function y(i) {
  return (t, e) => typeof e == "object" ? Vo(i, t, e) : ((n, o, s) => {
    const a = o.hasOwnProperty(s);
    return o.constructor.createProperty(s, n), a ? Object.getOwnPropertyDescriptor(o, s) : void 0;
  })(i, t, e);
}
function N(i) {
  return y({ ...i, state: !0, attribute: !1 });
}
function jt(i, t = {}) {
  return i.length < 2 ? u`${i[0] ?? p}` : u`<span class="joined ${t.whole ? "whole" : ""}">${i.map(
    (e, n) => u`${n ? u`<span class="joined-sep"><span class="joined-dot">\u00a0·</span> </span>` : p}<span class="joined-part">${e}</span>`
  )}</span>`;
}
function se(i, t = {}) {
  return jt(i.split(" · "), t);
}
function Mi(i, t) {
  i.querySelectorAll(".joined").forEach((e) => {
    const n = `${t}|${e.textContent}`;
    if (e.dataset.fit === n) return;
    e.classList.remove("stacked", "flow", "probe");
    const o = [...e.querySelectorAll(":scope > .joined-sep")];
    o.forEach((l) => l.classList.remove("break"));
    const s = [...e.querySelectorAll(":scope > .joined-part")], a = s.map((l) => l.getBoundingClientRect());
    if (!a.length || !a[0].width) {
      delete e.dataset.fit;
      return;
    }
    e.dataset.fit = n;
    const r = o.filter((l, d) => a[d + 1].top > a[d].top + 1);
    if (r.length) {
      if (!e.classList.contains("whole")) {
        e.classList.add("probe");
        const l = s.some((d) => d.scrollWidth > d.clientWidth + 0.5);
        if (e.classList.remove("probe"), l) {
          e.classList.add("flow");
          return;
        }
      }
      e.classList.add("stacked"), r.forEach((l) => l.classList.add("break"));
    }
  });
}
const Ti = ot`
  .joined {
    min-width: 0;
  }

  .joined-part {
    white-space: nowrap;
  }

  .joined-only {
    display: none;
  }

  .joined.stacked .joined-only {
    display: inline;
  }

  /* Where the line breaks the dot goes; the space stays, so a copied or read text keeps its words apart. */
  .joined.stacked .joined-sep.break .joined-dot {
    display: none;
  }

  .joined.stacked .joined-sep.break::after {
    content: "\\A";
    white-space: pre;
  }

  /* Measuring only: every part on its own line. */
  .joined.probe {
    display: block;
  }

  .joined.probe .joined-part {
    display: block;
  }

  .joined.flow .joined-part {
    white-space: normal;
  }

  /* A part on its own line that is still too long (measured before the font or the width settled, iPhone) wraps
     rather than pushing the card wider than the screen. */
  .joined.stacked .joined-part {
    white-space: normal;
  }

  .joined.flow .joined-sep {
    white-space: nowrap;
  }
`, qo = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, Roboto, "Helvetica Neue", sans-serif', Ve = ot`
  :host {
    font-family: ${It(qo)};
    font-feature-settings: "tnum" 1;
    -webkit-font-smoothing: antialiased;
  }
`, Ci = 25, ae = 5, Wn = 21, Ai = ["off", "cool", "wind_free", "heat", "fan_only", "dry", "auto", "sleep"], Wo = ["plan", "manual", "boost", "off"];
function Ei(i) {
  return i === void 0 || i === "" || i === "unavailable" || i === "unknown";
}
function $t(i) {
  return Array.isArray(i) ? i.filter((t) => typeof t == "string") : [];
}
function Et(i) {
  const t = typeof i == "string" ? Number.parseFloat(i) : i;
  return typeof t == "number" && Number.isFinite(t) ? t : void 0;
}
function Ut(i, t) {
  const e = t?.state;
  if (!t || Ei(e)) return;
  if (i === "heating") {
    if (e === "auto") return "plan";
    if (e === "off") return "off";
    if (e === "heat") {
      const o = Et(t.attributes.temperature);
      return o !== void 0 && o <= ae ? "off" : o === Ci ? "boost" : "manual";
    }
    return;
  }
  const n = String(t.attributes.preset_mode ?? "");
  return e === "off" ? "off" : e === "cool" && n === "wind_free" ? "wind_free" : n === "sleep" ? "sleep" : e === "heat_cool" ? "auto" : Ai.includes(e) ? e : void 0;
}
function Re(i, t) {
  const e = Ut(i, t);
  return e === void 0 ? void 0 : e !== "off";
}
function Ko(i, t, e, n, o) {
  if (n.includes(o)) return n.length > 1 ? n.filter((a) => a !== o) : n;
  const s = Re(i, t?.states[o]);
  return s === void 0 ? n : e.filter((a) => Re(i, t?.states[a.entity]) === s).map((a) => a.entity);
}
function Yo(i, t) {
  return t.flatMap((e) => {
    const n = Et(i?.states[e]?.attributes.temperature);
    return n === void 0 ? [] : [{ entity: e, value: n }];
  });
}
function Go(i, t, e) {
  const n = new Set(e.map((o) => Ut(i, t?.states[o])).filter((o) => o !== void 0));
  return n.size === 1 ? [...n][0] : void 0;
}
function Xo(i, t) {
  const e = i === "heating" ? 0.5 : 1, n = Et(t?.attributes.min_temp) ?? (i === "heating" ? 5 : 16), o = Et(t?.attributes.max_temp) ?? (i === "heating" ? 25 : 30);
  return { min: Math.ceil(n / e) * e, max: Math.floor(o / e) * e, step: e };
}
function Zo(i) {
  const t = $t(i?.attributes.hvac_modes), e = $t(i?.attributes.preset_modes);
  return Ai.filter((n) => n === "wind_free" ? t.includes("cool") && e.includes("wind_free") : n === "sleep" ? e.includes("sleep") : n === "auto" ? t.includes("auto") || t.includes("heat_cool") : t.includes(n));
}
function Jo(i, t, e) {
  const n = t.map((o) => $t(i?.states[o]?.attributes[e])).filter((o) => o.length);
  return n.length ? n[0].filter((o) => n.every((s) => s.includes(o))) : [];
}
function Qo(i, t, e) {
  const n = new Set(t.map((o) => i?.states[o]?.attributes[e]).filter((o) => typeof o == "string"));
  return n.size === 1 ? [...n][0] : void 0;
}
function Ze(i) {
  return !!i?.services?.tado_ce?.set_climate_timer;
}
function mn(i) {
  return `${String(Math.floor(i / 60)).padStart(2, "0")}:${String(i % 60).padStart(2, "0")}:00`;
}
function ts(i, t, e, n) {
  const o = e.mode ?? (e.temperature !== void 0 ? "manual" : Ut("heating", t));
  if (o === void 0) return [];
  if (o === "plan") return [{ domain: "climate", service: "set_hvac_mode", data: { entity_id: i, hvac_mode: "auto" } }];
  if (o === "off") {
    const d = e.manualFor ?? "forever";
    if (!n || d === "forever") return [{ domain: "climate", service: "set_hvac_mode", data: { entity_id: i, hvac_mode: "off" } }];
    const h = { entity_id: i, temperature: ae };
    return d === "next" ? h.overlay = "next_time_block" : h.time_period = mn(Number(d)), [{ domain: "tado_ce", service: "set_climate_timer", data: h }];
  }
  const s = Et(t?.attributes.temperature), a = o === "boost" ? Ci : e.temperature ?? (s !== void 0 && s > ae ? s : Wn);
  if (!n)
    return o === "manual" ? [{ domain: "climate", service: "set_temperature", data: { entity_id: i, temperature: a, hvac_mode: "heat" } }] : [];
  const r = e.manualFor ?? (o === "boost" ? "30" : "next"), l = { entity_id: i, temperature: a };
  return r === "next" ? l.overlay = "next_time_block" : r === "forever" ? l.overlay = "manual" : l.time_period = mn(Number(r)), [{ domain: "tado_ce", service: "set_climate_timer", data: l }];
}
function es(i, t, e) {
  const n = [], o = { entity_id: i }, s = $t(t?.attributes.hvac_modes), a = $t(t?.attributes.preset_modes), r = String(t?.attributes.preset_mode ?? ""), l = e.mode;
  if (l !== void 0) {
    const d = (c) => n.push({ domain: "climate", service: "set_hvac_mode", data: { ...o, hvac_mode: c } }), h = (c) => n.push({ domain: "climate", service: "set_preset_mode", data: { ...o, preset_mode: c } });
    l === "wind_free" ? (d("cool"), h("wind_free")) : l === "sleep" ? ((t?.state === "off" || Ei(t?.state)) && d("cool"), h("sleep")) : (d(l === "auto" ? s.includes("auto") ? "auto" : "heat_cool" : l), l !== "off" && (r === "wind_free" || r === "sleep") && a.includes("none") && h("none"));
  }
  return e.temperature !== void 0 && l !== "off" && n.push({ domain: "climate", service: "set_temperature", data: { ...o, temperature: Math.round(e.temperature) } }), e.fan !== void 0 && $t(t?.attributes.fan_modes).includes(e.fan) && n.push({ domain: "climate", service: "set_fan_mode", data: { ...o, fan_mode: e.fan } }), e.swing !== void 0 && $t(t?.attributes.swing_modes).includes(e.swing) && n.push({ domain: "climate", service: "set_swing_mode", data: { ...o, swing_mode: e.swing } }), n;
}
function is(i, t) {
  const e = t.mode;
  return e === void 0 ? i?.state : e === "wind_free" || e === "sleep" && (i?.state === "off" || Ei(i?.state)) ? "cool" : e === "sleep" ? i?.state : e === "auto" ? $t(i?.attributes.hvac_modes).includes("auto") ? "auto" : "heat_cool" : e;
}
function ns(i, t, e) {
  const n = Math.round(t * 60), o = [{ delay: { hours: Math.floor(n / 3600), minutes: Math.floor(n % 3600 / 60), seconds: n % 60 } }];
  return e !== void 0 && o.push({ condition: "state", entity_id: i, state: e }), o.push({ action: "climate.set_hvac_mode", target: { entity_id: i }, data: { hvac_mode: "off" } }), { type: "execute_script", sequence: o };
}
var os = Object.defineProperty, rt = (i, t, e, n) => {
  for (var o = void 0, s = i.length - 1, a; s >= 0; s--)
    (a = i[s]) && (o = a(t, e, o) || o);
  return o && os(t, e, o), o;
};
const ss = ["next", "30", "60", "180", "forever"], as = [0, 60, 180, 480], ji = class ji extends it {
  constructor() {
    super(...arguments), this.system = "heating", this.rooms = [], this.selected = [], this.prefix = "hdk", this.delayMs = 2e3, this.draft = {}, this.busy = !1, this.error = "";
  }
  updated() {
    Mi(this.renderRoot, String(Math.round(this.getBoundingClientRect().width)));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.flush();
  }
  willUpdate(t) {
    (t.has("system") && t.get("system") !== void 0 || t.has("rooms") && t.get("rooms") !== void 0) && this.flush(t.get("selected") ?? this.selected, t.get("system") ?? this.system);
  }
  /** Sends what waits at once (the sheet closes). */
  async flush(t = this.selected, e = this.system) {
    window.clearTimeout(this.timer), this.timer = void 0;
    const n = this.draft;
    Object.keys(n).length && (this.draft = {}, await this.send(n, t, e));
  }
  change(t) {
    this.draft = { ...this.draft, ...t }, this.error = "", this.busy = !0, window.clearTimeout(this.timer), this.timer = window.setTimeout(() => {
      this.flush();
    }, this.delayMs);
  }
  /** Sends a draft to the rooms it was made for, with the system it was made in (the popup may have switched since). */
  async send(t, e, n) {
    const o = this.hass;
    if (!o) return;
    this.busy = !0;
    const s = Ze(o);
    try {
      for (const a of e) {
        const r = o.states[a];
        if (!r || Ut(n, r) === void 0) continue;
        const l = n === "heating" ? ts(a, r, t, s) : es(a, r, t);
        for (const c of l) await o.callService(c.domain, c.service, c.data);
        const d = t.offAfter ?? 0, h = n === "cooling" ? is(r, t) : void 0;
        d > 0 && h !== void 0 && h !== "off" && await o.callWS(ns(a, d, h));
      }
      this.dispatchEvent(new CustomEvent("hdk-sent", { bubbles: !0, composed: !0 }));
    } catch (a) {
      this.error = `${this.texts?.failed ?? "Failed"}: ${a instanceof Error ? a.message : String(a)}`, this.dispatchEvent(new CustomEvent("hdk-error", { detail: { message: this.error }, bubbles: !0, composed: !0 }));
    } finally {
      this.busy = this.timer !== void 0;
    }
  }
  name(t) {
    return this.rooms.find((e) => e.entity === t)?.name ?? t;
  }
  degrees(t) {
    const e = this.i18n;
    return `${e ? this.system === "heating" ? e.half(t) : e.whole(t) : String(t)}°`;
  }
  /** The state of a room in words for its tile ("Chlazení · 22°", "Plán · 21°", "Vypnuto"). */
  roomText(t) {
    const e = this.texts, n = this.hass?.states[t], o = Ut(this.system, n);
    if (o === void 0) return e.unavailable;
    const s = Et(n?.attributes.temperature);
    return o !== "off" && o !== "boost" && o !== "fan_only" && s !== void 0 ? `${e.modes[o]} · ${this.degrees(s)}` : e.modes[o];
  }
  selectRoom(t) {
    const e = Ko(this.system, this.hass, this.rooms, this.selected, t);
    e.join() !== this.selected.join() && (this.flush(this.selected), this.selected = e, this.dispatchEvent(new CustomEvent("hdk-select-rooms", { detail: { selected: e }, bubbles: !0, composed: !0 })));
  }
  render() {
    const t = this.texts, e = this.i18n;
    if (!t || !e) return p;
    const n = this.hass, o = n?.states[this.selected[0]], { min: s, max: a, step: r } = Xo(this.system, o), l = Yo(n, this.selected), d = [...new Set(l.map((k) => k.value))], h = Go(this.system, n, this.selected), c = this.draft.mode ?? h, m = this.draft.temperature === void 0 && d.length > 1, b = d[0], f = this.draft.temperature ?? (c === "boost" ? 25 : c === "manual" && b !== void 0 && b <= ae ? Wn : b), _ = c === "off" || c === "fan_only", w = _ && c !== void 0 ? t.modes[c] : m ? `${this.degrees(Math.min(...d)).replace(/°$/, "")}–${this.degrees(Math.max(...d))}` : f !== void 0 ? this.degrees(f) : "––", $ = this.selected.flatMap((k) => {
      const I = Et(n?.states[k]?.attributes.current_temperature);
      return I === void 0 ? [] : [{ id: k, text: `${e.one(I)} °C` }];
    }), S = this.system === "heating" && this.selected.length === 1 && n?.states[this.selected[0]]?.attributes.hvac_action === "heating", L = m ? t.targets(l.map((k) => `${this.name(k.entity)} ${this.degrees(k.value)}`).join(" · ")) : $.length ? t.now(this.selected.length === 1 ? `${$[0].text}${S ? ` · ${t.heats}` : ""}` : $.map((k) => `${this.name(k.id)} ${k.text}`).join(" · ")) : "", A = this.system === "heating" ? Wo.filter((k) => k !== "boost" || Ze(n)) : Ai.filter((k) => this.selected.some((I) => Zo(n?.states[I]).includes(k))), T = this.draft.mode === void 0 && h === void 0 && this.selected.length > 1, M = this.system === "cooling" && (c === "off" || c === "fan_only");
    return u`
      <div class="rooms" role="group" aria-label=${t.rooms}>
        ${this.rooms.map((k) => {
      const I = n?.states[k.entity], E = Re(this.system, I), C = this.selected.includes(k.entity);
      return gn(this.prefix, {
        name: k.name,
        text: this.roomText(k.entity),
        state: C ? "on" : E ? "idle" : "off",
        disabled: E === void 0,
        pressed: C,
        onPress: () => this.selectRoom(k.entity)
      });
    })}
      </div>
      <div class="target">
        <div class="big ${_ ? "word" : ""}" aria-live="polite">${w}</div>
        <div class="sub">${L}</div>
        ${this.busy ? u`<span class="busy" role="status" aria-label=${t.sending}
              ><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 2.5a7.5 7.5 0 1 1-7.5 7.5"></path></svg
            ></span>` : p}
      </div>
      <div class="slider">
        ${rs(this.prefix, {
      min: s,
      max: a,
      step: r,
      value: f ?? s,
      mixed: m,
      marks: m ? d : [],
      label: t.temperature,
      valueText: f !== void 0 ? this.degrees(f) : "",
      minLabel: this.degrees(s),
      maxLabel: this.degrees(a),
      disabled: M || !this.selected.length,
      onChange: (k) => (
        // Moving the temperature of the heating is Ručně (spec: „Posunutí teploty přepne Plán na Ručně“).
        this.change(this.system === "heating" && c !== "manual" ? { temperature: k, mode: "manual" } : { temperature: k })
      )
    })}
      </div>
      <h3>${t.mode}</h3>
      ${this.system === "heating" ? fe(this.prefix, {
      label: t.mode,
      options: A.map((k) => ({ value: k, label: t.modes[k] })),
      value: c ?? "",
      onSelect: (k) => this.change({ mode: k, ...k === "plan" || k === "off" ? { temperature: void 0 } : {} })
    }) : u`<div class="modes" role="group" aria-label=${t.mode}>
            ${A.map(
      (k) => gn(this.prefix, {
        centered: !0,
        name: t.modes[k],
        state: c === k ? "on" : "idle",
        pressed: c === k,
        onPress: () => this.change({ mode: k })
      })
    )}
          </div>`}
      ${T ? u`<div class="note">${se(t.mixedModes(this.selected.map((k) => `${this.name(k)} ${t.modes[Ut(this.system, n?.states[k]) ?? "off"] ?? ""}`).join(" · ")))}</div>` : p}
      ${(m || T) && !Object.keys(this.draft).length ? u`<div class="note">${t.firstChange}</div>` : p}
      ${this.system === "heating" ? this.renderManualFor(c) : [this.renderAttribute("fan"), this.renderAttribute("swing"), this.renderOffAfter(c)]}
      ${this.error ? u`<div class="error" role="alert">${this.error}</div>` : p}
      ${this.selected.length === 1 ? u`<button
            class="detail"
            type="button"
            @click=${() => this.dispatchEvent(new CustomEvent("hdk-more-info", { detail: { entityId: this.selected[0] }, bubbles: !0, composed: !0 }))}
          >
            ${t.detail}<span aria-hidden="true"> ›</span>
          </button>` : p}
    `;
  }
  renderManualFor(t) {
    const e = this.texts;
    if (!Ze(this.hass)) return p;
    const n = t === "off", o = t === "manual" || t === "boost" || n, s = this.draft.manualFor ?? (t === "boost" ? "30" : n ? "forever" : "next"), a = Number(s), r = () => this.i18n.time(Date.now() + a * 6e4), l = o ? n ? s === "next" ? e.offUntilNextPlan : s === "forever" ? e.offUntilChanged : e.offUntilTime(r()) : s === "next" ? e.untilNextPlan : s === "forever" ? e.untilChanged : e.untilTime(r()) : "", d = n ? e.offFor : e.manualFor;
    return u`<h3>${d}</h3>
      ${fe(this.prefix, {
      label: d,
      options: ss.map((h) => ({ value: h, label: e.manualForChoices[h] })),
      value: s,
      disabled: !o,
      wrap: !0,
      onSelect: (h) => this.change({ manualFor: h, ...this.draft.mode === void 0 && t ? { mode: t } : {} })
    })}
      <div class="footer">${l}</div>`;
  }
  /** Síla větru or Směr proudění: the choices every selected air conditioner offers; none, no section. */
  renderAttribute(t) {
    const e = this.texts, n = Jo(this.hass, this.selected, t === "fan" ? "fan_modes" : "swing_modes");
    if (!n.length) return p;
    const o = t === "fan" ? e.fanModes : e.swingModes, s = this.draft[t] ?? Qo(this.hass, this.selected, t === "fan" ? "fan_mode" : "swing_mode") ?? "", a = t === "fan" ? e.fan : e.swing;
    return u`<h3>${a}</h3>
      ${fe(this.prefix, {
      label: a,
      options: n.map((r) => ({ value: r, label: o[r] ?? r })),
      value: s,
      onSelect: (r) => this.change(t === "fan" ? { fan: r } : { swing: r })
    })}`;
  }
  renderOffAfter(t) {
    const e = this.texts, n = this.draft.offAfter ?? 0, o = t !== void 0 ? t !== "off" : this.selected.length > 0 && this.selected.every((a) => Re(this.system, this.hass?.states[a]) === !0), s = o ? n === 0 ? e.runsUntilOff : e.offAt(this.i18n.time(Date.now() + n * 6e4)) : "";
    return u`<h3>${e.offAfter}</h3>
      ${fe(this.prefix, {
      label: e.offAfter,
      options: as.map((a) => ({ value: String(a), label: e.offAfterChoices[String(a)] })),
      value: String(n),
      disabled: !o,
      onSelect: (a) => this.change({ offAfter: Number(a) })
    })}
      <div class="footer">${s}</div>`;
  }
};
ji.styles = [Ve, Ti, ot`
    :host {
      display: block;
    }
    .rooms {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }
    .target {
      position: relative;
      margin: 18px 0 4px;
      text-align: center;
    }
    .big {
      font-size: 64px;
      font-weight: 600;
      line-height: 72px;
      letter-spacing: -1px;
      font-variant-numeric: tabular-nums;
    }
    .big.word {
      font-size: 40px;
      line-height: 72px;
    }
    .sub,
    .note,
    .footer {
      color: var(--hdk-secondary, #98989f);
      font-size: 15px;
      line-height: 20px;
    }
    .sub {
      min-height: 20px;
    }
    .busy {
      position: absolute;
      top: 6px;
      right: 0;
      width: 20px;
      height: 20px;
      color: var(--hdk-secondary, #98989f);
    }
    .busy svg {
      width: 20px;
      height: 20px;
      animation: spin 1s linear infinite;
    }
    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .busy svg {
        animation: none;
      }
    }
    .slider {
      margin: 12px 0 0;
    }
    h3 {
      margin: 20px 4px 8px;
      color: var(--hdk-secondary, #98989f);
      font-size: 13px;
      font-weight: 400;
      line-height: 18px;
      text-transform: uppercase;
    }
    .modes {
      display: grid;
      /* Four in a row on a phone, three on the narrowest one: a mode never gets a tile too narrow for its name. */
      grid-template-columns: repeat(auto-fill, minmax(78px, 1fr));
      gap: 8px;
    }
    .note,
    .footer {
      margin: 8px 4px 0;
      min-height: 20px;
    }
    .detail {
      display: block;
      min-height: 44px;
      margin: 12px 0 0;
      padding: 0 4px;
      border: 0;
      background: none;
      color: var(--hdk-accent, #0a84ff);
      font: inherit;
      font-size: 17px;
      line-height: 22px;
      cursor: pointer;
    }
    .detail:focus-visible {
      outline: 2px solid var(--hdk-accent, #0a84ff);
      outline-offset: -2px;
      border-radius: 8px;
    }
    .error {
      margin: 8px 4px 0;
      color: var(--hdk-error, #ff6961);
      font-size: 15px;
      line-height: 20px;
    }
  `];
let Q = ji;
rt([
  y({ attribute: !1 })
], Q.prototype, "hass");
rt([
  y({ attribute: !1 })
], Q.prototype, "i18n");
rt([
  y({ attribute: !1 })
], Q.prototype, "texts");
rt([
  y()
], Q.prototype, "system");
rt([
  y({ attribute: !1 })
], Q.prototype, "rooms");
rt([
  y({ attribute: !1 })
], Q.prototype, "selected");
rt([
  y()
], Q.prototype, "prefix");
rt([
  y({ type: Number })
], Q.prototype, "delayMs");
rt([
  N()
], Q.prototype, "draft");
rt([
  N()
], Q.prototype, "busy");
rt([
  N()
], Q.prototype, "error");
function gn(i, t) {
  const e = _i(`${i}-tile`);
  return Si`<${e}
    kind="action"
    ?centered=${t.centered ?? !1}
    .name=${t.name}
    .text=${t.text ?? ""}
    .state=${t.state}
    .disabled=${t.disabled ?? !1}
    .label=${t.label ?? ""}
    .pressed=${t.pressed}
    @hdk-press=${(n) => {
    n.stopPropagation(), t.onPress();
  }}
  ></${e}>`;
}
function fe(i, t) {
  const e = _i(`${i}-segmented`);
  return Si`<${e}
    .label=${t.label}
    .options=${t.options}
    .value=${t.value}
    .disabled=${t.disabled ?? !1}
    ?wrap=${t.wrap ?? !1}
    @hdk-select=${(n) => {
    n.stopPropagation(), t.onSelect(n.detail.value);
  }}
  ></${e}>`;
}
function rs(i, t) {
  const e = _i(`${i}-slider`);
  return Si`<${e}
    .min=${t.min}
    .max=${t.max}
    .step=${t.step}
    .tickStep=${1}
    .value=${t.value}
    ?mixed=${t.mixed}
    .marks=${t.marks}
    .label=${t.label}
    .valueText=${t.valueText}
    .minLabel=${t.minLabel}
    .maxLabel=${t.maxLabel}
    .disabled=${t.disabled}
    @hdk-input=${(n) => n.stopPropagation()}
    @hdk-change=${(n) => {
    n.stopPropagation(), t.onChange(n.detail.value);
  }}
  ></${e}>`;
}
function ls(i) {
  if (!customElements.get(`${i}-climate`)) {
    const t = class extends Q {
      constructor() {
        super(), this.prefix = i;
      }
    };
    customElements.define(`${i}-climate`, t);
  }
}
var ds = Object.defineProperty, Oi = (i, t, e, n) => {
  for (var o = void 0, s = i.length - 1, a; s >= 0; s--)
    (a = i[s]) && (o = a(t, e, o) || o);
  return o && ds(t, e, o), o;
};
let mt;
const Ii = class Ii extends it {
  constructor() {
    super(...arguments), this.label = "", this.text = "", this.open = !1, this.onKey = (t) => {
      this.open && t.key === "Escape" && (this.open = !1);
    };
  }
  connectedCallback() {
    super.connectedCallback(), document.addEventListener("keydown", this.onKey);
  }
  disconnectedCallback() {
    document.removeEventListener("keydown", this.onKey), mt === this && (mt = void 0), this.open = !1, super.disconnectedCallback();
  }
  /** Closes the bubble (the card can close it, e.g. when it switches a tab). */
  close() {
    this.open = !1;
  }
  updated(t) {
    t.has("open") && (this.open ? (mt && mt !== this && mt.close(), mt = this) : mt === this && (mt = void 0));
  }
  render() {
    return u`<button type="button" aria-label=${this.label} aria-expanded=${this.open ? "true" : "false"} @click=${() => {
      this.open = !this.open;
    }}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2"></circle><path d="M12 11v5.2"></path><circle cx="12" cy="7.6" r="0.7"></circle></svg>
      </button>${this.open ? u`<div class="note" role="note" @click=${() => {
      this.open = !1;
    }}>${this.text}</div>` : p}`;
  }
};
Ii.styles = [
  Ve,
  ot`
      :host {
        display: inline-flex;
        flex: none;
      }
      button {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        margin: -13px -13px -13px 0;
        padding: 0;
        border: 0;
        border-radius: 22px;
        background: none;
        cursor: pointer;
      }
      button:focus-visible {
        outline: 2px solid var(--hdk-accent, #0a84ff);
        outline-offset: -6px;
      }
      svg {
        width: 18px;
        height: 18px;
        fill: none;
        stroke: var(--hdk-secondary, #98989f);
        stroke-width: 1.8;
        stroke-linecap: round;
      }
      svg circle:last-child {
        fill: var(--hdk-secondary, #98989f);
        stroke: none;
      }
      .note {
        position: absolute;
        z-index: 5;
        inset: 48px 12px auto;
        padding: 12px 14px;
        border-radius: 14px;
        background: var(--hdk-bubble, #3a3a3c);
        box-shadow: 0 8px 24px var(--hdk-pop-shadow, rgb(0 0 0 / 55%));
        color: var(--hdk-bubble-text, #ffffff);
        font-size: 13px;
        line-height: 19px;
        text-align: left;
        cursor: pointer;
      }
    `
];
let qt = Ii;
Oi([
  y()
], qt.prototype, "label");
Oi([
  y()
], qt.prototype, "text");
Oi([
  N()
], qt.prototype, "open");
var hs = Object.defineProperty, Wt = (i, t, e, n) => {
  for (var o = void 0, s = i.length - 1, a; s >= 0; s--)
    (a = i[s]) && (o = a(t, e, o) || o);
  return o && hs(t, e, o), o;
};
const Hi = class Hi extends it {
  constructor() {
    super(...arguments), this.fraction = 0, this.size = 40, this.stroke = 6, this.num = "", this.unit = "", this.label = "";
  }
  render() {
    const { size: t, stroke: e } = this, n = (t - e) / 2, o = 2 * Math.PI * n, s = Math.min(1, Math.max(0, Number.isFinite(this.fraction) ? this.fraction : 0)), a = t / 2;
    return u`<div class="ring" style="width:${t}px;height:${t}px" role="img" aria-label=${this.label}>
      <svg viewBox="0 0 ${t} ${t}" aria-hidden="true">
        <circle class="track" cx=${a} cy=${a} r=${n} fill="none" stroke-width=${e}></circle>
        <circle
          class="fill"
          cx=${a}
          cy=${a}
          r=${n}
          fill="none"
          stroke-width=${e}
          stroke-linecap="round"
          stroke-dasharray="${(o * s).toFixed(1)} ${o.toFixed(1)}"
          transform="rotate(-90 ${a} ${a})"
        ></circle>
      </svg>
      ${this.num ? u`<span class="num ${this.unit ? "with-unit" : ""}" style="font-size:${Math.round(t * (t <= 44 ? 0.3 : 0.27))}px">${this.num}</span>${this.unit ? u`<span class="unit">${this.unit}</span>` : p}` : p}
    </div>`;
  }
};
Hi.styles = ot`
    :host {
      display: inline-block;
      position: relative;
      flex: none;
      line-height: 0;
    }
    .ring {
      position: relative;
    }
    svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    .track {
      stroke: var(--hdk-ring-track, rgb(118 118 128 / 24%));
    }
    .fill {
      stroke: var(--hdk-ring-fill, var(--hdk-accent, #0a84ff));
    }
    .num,
    .unit {
      position: absolute;
      inset: 50% 0 auto;
      text-align: center;
    }
    .num {
      transform: translateY(-50%);
      color: var(--hdk-ring-text, currentColor);
      font-weight: 700;
      line-height: 1;
      font-variant-numeric: tabular-nums;
    }
    /* With a unit the number rises a little to make room for it under the number. */
    .num.with-unit {
      transform: translateY(-62%);
    }
    .unit {
      margin-top: 8px;
      color: var(--hdk-ring-sub, var(--hdk-secondary, #98989f));
      font-size: 10px;
      line-height: 1;
    }
  `;
let ft = Hi;
Wt([
  y({ type: Number })
], ft.prototype, "fraction");
Wt([
  y({ type: Number })
], ft.prototype, "size");
Wt([
  y({ type: Number })
], ft.prototype, "stroke");
Wt([
  y()
], ft.prototype, "num");
Wt([
  y()
], ft.prototype, "unit");
Wt([
  y()
], ft.prototype, "label");
class qe {
  /** `times` is read at every press, so changed properties apply at once. */
  constructor(t) {
    this.times = t, this.pressing = !1, this.fired = !1;
  }
  /** A press began: `onHold` runs when it lasts `holdMs`. */
  start(t) {
    window.clearTimeout(this.timer), this.pressing = !0, this.fired = !1, this.timer = window.setTimeout(() => {
      this.fired = !0, this.last = void 0, t();
    }, this.times().holdMs);
  }
  /** The pointer was lifted or left: a hold that has not fired yet is cancelled. */
  release() {
    window.clearTimeout(this.timer);
  }
  /** The press was interrupted (pointercancel, leaving the control): nothing follows. */
  cancel() {
    window.clearTimeout(this.timer), this.pressing = !1, this.fired = !1;
  }
  /**
   * The press ended in a tap on `key` at `time` (ms, monotonic). "none": the press was a hold that
   * has fired already (or no press began); "double": the second tap of `key` within `doubleTapMs`;
   * "single": the first tap, remembered for a following second one.
   */
  tap(t, e) {
    window.clearTimeout(this.timer);
    const n = this.pressing, o = this.fired;
    return this.pressing = !1, this.fired = !1, !n || o ? "none" : this.last && this.last.key === t && e - this.last.time <= this.times().doubleTapMs ? (this.last = void 0, "double") : (this.last = { key: t, time: e }, "single");
  }
  /** Whether `key` was tapped once and no second tap has followed yet. */
  pending(t) {
    return this.last?.key === t;
  }
  /** Forget the remembered first tap (a hint was shown, the action was sent …). */
  forget() {
    this.last = void 0;
  }
  dispose() {
    window.clearTimeout(this.timer), this.pressing = !1, this.fired = !1, this.last = void 0;
  }
}
class Pi {
  constructor(t) {
    this.host = t, this.nudge = !1, this.hint = !1;
  }
  show(t) {
    this.nudge = !0, this.hint = !0, window.clearTimeout(this.nudgeTimer), window.clearTimeout(this.hintTimer), this.nudgeTimer = window.setTimeout(() => {
      this.nudge = !1, this.host.requestUpdate();
    }, 450), this.hintTimer = window.setTimeout(() => {
      this.hint = !1, this.host.requestUpdate();
    }, t * 1e3), this.host.requestUpdate();
  }
  hide() {
    window.clearTimeout(this.nudgeTimer), window.clearTimeout(this.hintTimer), this.nudge = !1, this.hint = !1, this.host.requestUpdate();
  }
  dispose() {
    window.clearTimeout(this.nudgeTimer), window.clearTimeout(this.hintTimer);
  }
}
const zi = ot`
  .hint {
    position: absolute;
    z-index: 6;
    right: 0;
    padding: 8px 12px;
    border-radius: 12px;
    background: var(--hdk-bubble, #3a3a3c);
    color: var(--hdk-bubble-text, #ffffff);
    box-shadow: 0 6px 20px rgb(0 0 0 / 55%);
    font-size: 13px;
    line-height: 18px;
    width: max-content;
    max-width: 240px;
    pointer-events: none;
    animation: hint-in 0.18s ease-out;
  }
  .hint.below {
    top: calc(100% + 10px);
  }
  .hint.above {
    bottom: calc(100% + 4px);
  }
  .hint.center {
    right: auto;
    left: 50%;
    transform: translateX(-50%);
    animation-name: hint-in-center;
  }
  .hint i {
    position: absolute;
    width: 10px;
    height: 10px;
    border-radius: 2px;
    background: var(--hdk-bubble, #3a3a3c);
    transform: rotate(45deg);
  }
  .hint.below i {
    top: -5px;
  }
  .hint.above i {
    bottom: -5px;
  }
  .hint.end i {
    right: var(--arrow, 25px);
  }
  .hint.center i {
    left: 50%;
    margin-left: -5px;
  }
  @keyframes hint-in {
    from {
      opacity: 0;
      transform: scale(0.96);
    }
    to {
      opacity: 1;
    }
  }
  @keyframes hint-in-center {
    from {
      opacity: 0;
      transform: translateX(-50%) scale(0.96);
    }
    to {
      opacity: 1;
      transform: translateX(-50%);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .hint {
      animation: none;
    }
  }
`;
var cs = Object.defineProperty, tt = (i, t, e, n) => {
  for (var o = void 0, s = i.length - 1, a; s >= 0; s--)
    (a = i[s]) && (o = a(t, e, o) || o);
  return o && cs(t, e, o), o;
};
const Ui = class Ui extends it {
  constructor() {
    super(...arguments), this.options = [], this.value = "", this.label = "", this.disabled = !1, this.pending = !1, this.compact = !1, this.wrap = !1, this.guarded = !1, this.holdMs = 550, this.doubleTapMs = 400, this.hintSeconds = 3, this.hint = "Press and hold, drag, or tap twice.", this._dx = 0, this._dragging = !1, this.hints = new Pi(this), this.nudgeIndex = 0, this.gesture = new qe(() => ({ holdMs: this.holdMs, doubleTapMs: this.doubleTapMs })), this.swallowClick = !1;
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.gesture.dispose(), this.hints.dispose();
  }
  render() {
    const t = this.options.findIndex((r) => r.value === this.value), e = this.options.filter((r) => !r.disabled), n = this.options[t]?.value ?? e[0]?.value, o = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, s = this.hints.nudge && !o ? Math.sign(this.nudgeIndex - t) * 14 : 0, a = this._dragging ? this._dx : s;
    return u`<div
        class="track ${this.compact ? "compact" : ""} ${this.guarded ? "guarded" : ""} ${this._dragging ? "dragging" : ""} ${this.options.some((r) => r.detail) ? "tall" : ""} ${this.wrap ? "wrap" : !this.compact && this.options.length >= 5 ? "many" : ""} ${this.disabled ? "off" : ""}"
        role="radiogroup"
        aria-busy=${this.pending ? "true" : p}
        aria-label=${this.label}
        style="--n:${Math.max(1, this.options.length)};--i:${Math.max(0, t)};--dx:${a}px"
        @keydown=${this.onKey}
        @pointerdown=${this.onDown}
        @pointermove=${this.onMove}
        @pointerup=${this.onUp}
        @pointercancel=${this.onCancel}
        @contextmenu=${(r) => this.guarded && r.preventDefault()}
      >
        <span class="thumb" aria-hidden="true" ?hidden=${t < 0}></span>
        ${this.options.map(
      (r, l) => u`<button
            type="button"
            role="radio"
            aria-checked=${r.value === this.value ? "true" : "false"}
            tabindex=${r.value === n ? 0 : -1}
            ?disabled=${this.disabled || r.disabled}
            data-value=${r.value}
            data-index=${l}
            @click=${(d) => this.onClick(d, r.value, l)}
          >
            <span>${r.label}</span>${r.detail ? u`<span class="detail">${r.detail}</span>` : null}
          </button>`
    )}
      </div>
      <span class="sr" aria-live="polite">${this.hints.hint ? this.hint : ""}</span>
      ${this.hints.hint ? u`<div class="hint above ${this.compact ? "end" : "center"}" aria-hidden="true"><i></i><span style="position: relative">${this.hint}</span></div>` : null}`;
  }
  select(t) {
    this.disabled || t === this.value || (this.gesture.release(), this.hints.hide(), this.dispatchEvent(new CustomEvent("hdk-select", { detail: { value: t }, bubbles: !0, composed: !0 })));
  }
  onClick(t, e, n) {
    if (this.disabled || e === this.value) return;
    if (!this.guarded) {
      this.select(e);
      return;
    }
    if (t.detail === 0) {
      this.gesture.cancel(), this.select(e);
      return;
    }
    const o = this.gesture.tap(String(n), t.timeStamp);
    if (this.swallowClick || o === "none") {
      this.swallowClick = !1;
      return;
    }
    o === "double" ? this.select(e) : (this.nudgeIndex = n, this.hints.show(this.hintSeconds));
  }
  onDown(t) {
    if (!this.guarded || this.disabled || t.button > 0) return;
    const e = t.currentTarget, n = this.options.findIndex((r) => r.value === this.value);
    this.swallowClick = !1, this.drag = { x: t.clientX, width: (e.getBoundingClientRect().width - 6) / Math.max(1, this.options.length), index: n, moved: !1, id: t.pointerId };
    const o = t.target.closest("button[data-index]"), s = o ? Number(o.dataset.index) : -1, a = s >= 0 && s !== n && !this.options[s]?.disabled;
    this.gesture.start(() => {
      a && (this.drag = void 0, this.select(this.options[s].value));
    });
  }
  onMove(t) {
    const e = this.drag;
    if (!e || e.id !== t.pointerId) return;
    const n = t.clientX - e.x;
    if (!e.moved && Math.abs(n) < 6) return;
    e.moved || (e.moved = !0, this.gesture.release(), this.hints.hide(), t.currentTarget.setPointerCapture?.(t.pointerId));
    const o = this.options.length - 1;
    this._dx = Math.max(-e.index * e.width, Math.min((o - e.index) * e.width, n)), this._dragging = !0;
  }
  onUp(t) {
    const e = this.drag;
    if (this.gesture.release(), !e || e.id !== t.pointerId || (this.drag = void 0, !e.moved)) return;
    this.swallowClick = !0;
    const n = Math.max(0, Math.min(this.options.length - 1, e.index + Math.round(this._dx / e.width)));
    this._dx = 0, this._dragging = !1;
    const o = this.options[n];
    o && !o.disabled && n !== e.index && this.select(o.value);
  }
  onCancel() {
    this.gesture.cancel(), this.drag = void 0, this._dx = 0, this._dragging = !1;
  }
  onKey(t) {
    if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(t.key)) return;
    const n = this.options.filter((r) => !r.disabled);
    if (!n.length) return;
    const o = n.findIndex((r) => r.value === this.value), s = t.key === "ArrowRight" || t.key === "ArrowDown" ? 1 : -1, a = n[(o + s + n.length) % n.length];
    t.preventDefault(), this.select(a.value), this.updateComplete.then(() => this.renderRoot.querySelector(`[data-value="${a.value}"]`)?.focus());
  }
};
Ui.styles = [
  zi,
  ot`
      :host {
        position: relative;
        display: block;
      }
      .track {
        position: relative;
        display: grid;
        grid-template-columns: repeat(var(--n), minmax(0, 1fr));
        box-sizing: border-box;
        min-height: 48px;
        padding: 3px;
        border-radius: 999px;
        background: var(--hdk-track, #2c2c2e);
        user-select: none;
        -webkit-user-select: none;
      }
      .track.guarded {
        touch-action: pan-y;
      }
      .track.compact {
        min-height: 40px;
        background: var(--hdk-track-compact, #3a3a3c);
      }
      .track.tall {
        min-height: 66px;
      }
      .track.wrap button {
        padding: 0 4px;
        font-size: 13px;
        line-height: 16px;
        text-align: center;
      }
      /* Five and more options: a smaller text and a narrower padding, so neighbouring labels do not touch („Střední“, „Vysoká“). */
      .track.many button {
        padding: 0 4px;
        font-size: 15px;
        line-height: 20px;
      }
      /* A control that cannot be used now does not look chosen: the thumb fades with the labels. */
      .track.off .thumb {
        opacity: 0.5;
        box-shadow: none;
      }
      .thumb {
        position: absolute;
        top: 3px;
        bottom: 3px;
        left: 3px;
        width: calc((100% - 6px) / var(--n));
        box-sizing: border-box;
        border-radius: 999px;
        background: var(--hdk-seg-thumb, #fff);
        box-shadow: 0 2px 6px rgb(0 0 0 / 30%);
        transform: translateX(calc(var(--i) * 100% + var(--dx, 0px)));
        transition: transform 0.28s cubic-bezier(0.3, 1.2, 0.5, 1);
      }
      .track.dragging .thumb {
        transition: none;
      }
      :host([pending]) .thumb {
        animation: hdk-seg-pending 1.3s ease-in-out infinite alternate;
      }
      @keyframes hdk-seg-pending {
        to {
          opacity: 0.45;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host([pending]) .thumb {
          animation: none;
          outline: 1.5px dashed var(--hdk-accent, #0a84ff);
          outline-offset: -1.5px;
        }
      }
      .thumb[hidden] {
        display: none;
      }
      button {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-width: 0;
        min-height: 44px;
        padding: 0 8px;
        border: 0;
        border-radius: 999px;
        background: transparent;
        color: var(--hdk-seg-text, #ebebf5);
        font: inherit;
        font-size: 17px;
        font-weight: 400;
        line-height: 22px;
        cursor: pointer;
        transition: color 0.2s;
        touch-action: manipulation;
        -webkit-touch-callout: none;
      }
      .track.compact button {
        min-height: 34px;
        padding: 0 2px;
        font-size: 14px;
        line-height: 20px;
      }
      .track.guarded button {
        touch-action: pan-y;
      }
      button .detail {
        font-size: 13px;
        line-height: 18px;
      }
      button[aria-checked="true"] {
        color: var(--hdk-seg-selected, #000);
        font-weight: 600;
      }
      button:focus-visible {
        outline: 2px solid var(--hdk-accent, #0a84ff);
        outline-offset: -3px;
      }
      button:disabled {
        cursor: default;
        opacity: 0.5;
      }
      .sr {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
      @media (prefers-reduced-motion: reduce) {
        .thumb,
        button {
          transition: none;
        }
      }
    `
];
let V = Ui;
tt([
  y({ attribute: !1 })
], V.prototype, "options");
tt([
  y()
], V.prototype, "value");
tt([
  y()
], V.prototype, "label");
tt([
  y({ type: Boolean })
], V.prototype, "disabled");
tt([
  y({ type: Boolean, reflect: !0 })
], V.prototype, "pending");
tt([
  y({ type: Boolean })
], V.prototype, "compact");
tt([
  y({ type: Boolean })
], V.prototype, "wrap");
tt([
  y({ type: Boolean })
], V.prototype, "guarded");
tt([
  y({ type: Number })
], V.prototype, "holdMs");
tt([
  y({ type: Number })
], V.prototype, "doubleTapMs");
tt([
  y({ type: Number })
], V.prototype, "hintSeconds");
tt([
  y()
], V.prototype, "hint");
tt([
  N()
], V.prototype, "_dx");
tt([
  N()
], V.prototype, "_dragging");
var us = Object.defineProperty, Lt = (i, t, e, n) => {
  for (var o = void 0, s = i.length - 1, a; s >= 0; s--)
    (a = i[s]) && (o = a(t, e, o) || o);
  return o && us(t, e, o), o;
};
const ps = 100, fs = 0.6, ms = 6, Bi = class Bi extends it {
  constructor() {
    super(...arguments), this.open = !1, this.heading = "", this.sub = "", this.closeLabel = "Close", this.wide = !1, this.dragY = 0, this.dragging = !1, this.touchOnSlider = !1, this.keydown = (t) => {
      if (t.key === "Escape") {
        t.stopPropagation(), this.close();
        return;
      }
      if (t.key !== "Tab") return;
      const e = this.focusable();
      if (!e.length) return;
      const n = t.composedPath(), o = e.findIndex((a) => n.includes(a)), s = t.shiftKey ? e[o <= 0 ? e.length - 1 : o - 1] : e[o === -1 || o === e.length - 1 ? 0 : o + 1];
      t.preventDefault(), s.focus();
    }, this.touchStart = (t) => {
      this.touchY = t.touches[0]?.clientY, this.touchOnSlider = t.composedPath().some((e) => e instanceof HTMLElement && (e.localName.endsWith("-slider") || "drag" in e.dataset || e instanceof HTMLInputElement && e.type === "range"));
    }, this.touchMove = (t) => {
      !this.touchOnSlider && t.cancelable && this.cannotScroll(t, (t.touches[0]?.clientY ?? 0) - (this.touchY ?? 0)) && t.preventDefault();
    }, this.wheel = (t) => {
      t.cancelable && !t.ctrlKey && this.cannotScroll(t, -t.deltaY) && t.preventDefault();
    }, this.dragStart = (t) => {
      t.button === 0 && (this.drag = { pointerId: t.pointerId, startY: t.clientY, startTime: performance.now() });
    }, this.dragMove = (t) => {
      const e = this.drag;
      if (!e || e.pointerId !== t.pointerId) return;
      const n = t.clientY - e.startY;
      if (!this.dragging) {
        if (n < ms) return;
        this.dragging = !0, t.currentTarget.setPointerCapture(t.pointerId);
      }
      this.dragY = Math.max(0, n);
    }, this.dragEnd = (t) => {
      const e = this.drag;
      if (this.drag = void 0, !e || !this.dragging) return;
      this.dragging = !1;
      const n = Math.max(0, t.clientY - e.startY), o = n / Math.max(1, performance.now() - e.startTime);
      t.type === "pointerup" && (n > ps || o > fs) ? this.close() : this.dragY = 0;
    };
  }
  willUpdate(t) {
    if (t.has("open") && this.open && !t.get("open")) {
      let e = document.activeElement;
      for (; e?.shadowRoot?.activeElement; ) e = e.shadowRoot.activeElement;
      this.returnFocus = e, this.dragY = 0;
    }
  }
  updated(t) {
    t.has("open") && (this.open ? this.renderRoot.querySelector(".panel")?.focus() : t.get("open") && (this.returnFocus?.focus?.(), this.returnFocus = void 0));
  }
  close() {
    this.dispatchEvent(new CustomEvent("hdk-close", { bubbles: !0, composed: !0 }));
  }
  /** The focusable elements of the sheet: its ✕ and the slotted content, inside shadow roots too (the controls of the kit). */
  focusable() {
    const t = 'button:not([disabled]):not([tabindex="-1"]), input:not([disabled]), [tabindex]:not([tabindex="-1"])', e = (o) => [...o.querySelectorAll("*")].flatMap((s) => [
      ...s.matches(t) ? [s] : [],
      ...s.shadowRoot ? e(s.shadowRoot) : []
    ]), n = this.renderRoot.querySelector(".close");
    return [...n ? [n] : [], ...e(this).filter((o) => o.getClientRects().length > 0)];
  }
  /** `movement` > 0 pulls the content down (towards its top), < 0 up. Outside the sheet nothing scrolls. */
  cannotScroll(t, e) {
    const n = this.renderRoot.querySelector(".panel");
    return !n || !t.composedPath().includes(n) ? !0 : !(n.scrollHeight > n.clientHeight + 1) || e > 0 && n.scrollTop <= 0 || e < 0 && n.scrollTop + n.clientHeight >= n.scrollHeight - 1;
  }
  render() {
    return this.open ? u`<div
      class="backdrop"
      part="backdrop"
      style=${`--backdrop-opacity: ${Math.max(0, 1 - this.dragY / 400).toFixed(2)}`}
      @click=${() => this.close()}
      @keydown=${this.keydown}
      @touchstart=${this.touchStart}
      @touchmove=${this.touchMove}
      @wheel=${this.wheel}
    >
      <div
        class="panel ${this.wide ? "wide" : ""} ${this.dragging ? "dragging" : ""}"
        part="sheet"
        style=${this.dragY > 0 ? `transform: translateY(${this.dragY}px)` : ""}
        role="dialog"
        aria-modal="true"
        aria-labelledby="title"
        tabindex="-1"
        @click=${(t) => t.stopPropagation()}
      >
        <div class="top" @pointerdown=${this.dragStart} @pointermove=${this.dragMove} @pointerup=${this.dragEnd} @pointercancel=${this.dragEnd}>
          <div class="grabber" aria-hidden="true"></div>
          <div class="head">
            <div>
              <h2 id="title">${this.heading}</h2>
              ${this.sub ? u`<div class="sub">${this.sub}</div>` : p}
            </div>
            <button type="button" class="close" aria-label=${this.closeLabel} @click=${() => this.close()}>
              <span aria-hidden="true"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8"></path></svg></span>
            </button>
          </div>
        </div>
        <slot></slot>
      </div>
    </div>` : p;
  }
};
Bi.styles = [Ve, ot`
    :host {
      display: contents;
    }
    .backdrop {
      position: fixed;
      z-index: 9;
      inset: 0;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      background: rgb(0 0 0 / calc(var(--hdk-sheet-backdrop, 60%) * var(--backdrop-opacity, 1)));
      overscroll-behavior: contain;
      touch-action: none;
    }
    .panel {
      box-sizing: border-box;
      width: 100%;
      max-width: 460px;
      max-height: 90vh;
      overflow: auto;
      overscroll-behavior: contain;
      padding: 16px 16px max(16px, env(safe-area-inset-bottom));
      border: 1px solid var(--hdk-sheet-border, rgb(255 255 255 / 10%));
      border-bottom: 0;
      border-radius: 24px 24px 0 0;
      background: var(--hdk-sheet-bg, #1c1c1e);
      color: var(--hdk-sheet-text, #ffffff);
      animation: rise 220ms ease-out;
      transition: transform 220ms ease-out;
    }
    .panel:focus {
      outline: none;
    }
    .panel.dragging {
      transition: none;
    }
    .top {
      margin: -8px -16px 0;
      padding: 8px 16px 0;
      touch-action: none;
      cursor: grab;
    }
    .grabber {
      width: 36px;
      height: 5px;
      margin: 0 auto 10px;
      border-radius: 3px;
      background: var(--hdk-sheet-grabber, rgb(255 255 255 / 28%));
    }
    .head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 12px;
    }
    /* The type scale of DASHBOARD_UX_SYSTEM.md (Písmo): Title 2 22/28 and Subhead 15/20 (uživatel 13. 11. 2026: „Q209 ano“). */
    h2 {
      margin: 0;
      font-size: 22px;
      font-weight: 600;
      line-height: 28px;
    }
    .sub {
      color: var(--hdk-secondary, #9a9aa0);
      font-size: 15px;
      line-height: 20px;
    }
    .close {
      display: flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 44px;
      width: 44px;
      height: 44px;
      margin: -8px -8px 0 0;
      padding: 0;
      border: 0;
      background: none;
      color: var(--hdk-secondary, #9a9aa0);
      cursor: pointer;
    }
    .close span {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: var(--hdk-sheet-button, rgb(118 118 128 / 24%));
    }
    .close svg {
      width: 12px;
      height: 12px;
    }
    .close:focus-visible {
      border-radius: 50%;
      outline: 2px solid var(--hdk-accent, #0a84ff);
      outline-offset: -2px;
    }
    @keyframes rise {
      from {
        transform: translateY(24px);
        opacity: 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .panel {
        animation: none;
        transition: none;
      }
    }
    @media (min-width: 600px) {
      .backdrop {
        align-items: center;
      }
      .panel {
        border-bottom: 1px solid var(--hdk-sheet-border, rgb(255 255 255 / 10%));
        border-radius: 24px;
      }
      .grabber {
        display: none;
      }
    }
    @media (orientation: landscape) and (max-height: 600px) {
      .panel.wide {
        max-width: min(960px, calc(100% - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)));
        max-height: calc(100% - 16px);
      }
    }
  `];
let ut = Bi;
Lt([
  y({ type: Boolean, reflect: !0 })
], ut.prototype, "open");
Lt([
  y()
], ut.prototype, "heading");
Lt([
  y()
], ut.prototype, "sub");
Lt([
  y()
], ut.prototype, "closeLabel");
Lt([
  y({ type: Boolean })
], ut.prototype, "wide");
Lt([
  N()
], ut.prototype, "dragY");
Lt([
  N()
], ut.prototype, "dragging");
var gs = Object.defineProperty, et = (i, t, e, n) => {
  for (var o = void 0, s = i.length - 1, a; s >= 0; s--)
    (a = i[s]) && (o = a(t, e, o) || o);
  return o && gs(t, e, o), o;
};
const Vi = class Vi extends it {
  constructor() {
    super(...arguments), this.min = 0, this.max = 100, this.step = 1, this.tickStep = 0, this.value = 0, this.label = "", this.valueText = "", this.minLabel = "", this.maxLabel = "", this.disabled = !1, this.mixed = !1, this.marks = [], this.track = "";
  }
  render() {
    const t = this._drag ?? this.value, e = this.max - this.min || 1, n = Math.max(0, Math.min(1, (t - this.min) / e)), o = this.mixed && this._drag === void 0 ? "0%" : `calc(19px + (100% - 38px) * ${n})`, s = this.mixed && this._drag === void 0 ? this.marks.map((d) => u`<i style="left:${(Math.max(0, Math.min(1, (d - this.min) / e)) * 100).toFixed(2)}%"></i>`) : [], a = this.tickStep || this.step || 1, r = Math.floor(e / a + 1e-9) + 1, l = r >= 2 && r <= 40 ? Array.from({ length: r }, (d, h) => u`<i style="left:${(h * a / e * 100).toFixed(2)}%"></i>`) : [];
    return u`<div class="wrap">
        <input
          type="range"
          min=${this.min}
          max=${this.max}
          step=${this.step}
          .value=${String(t)}
          aria-label=${this.label}
          aria-valuetext=${this.valueText || String(t)}
          ?disabled=${this.disabled}
          class=${this.track ? "painted" : ""}
          style="--fill: ${o}${this.track ? `; --track: ${this.track}` : ""}"
          @input=${this.onInput}
          @change=${this.onChange}
        />
        <div class="ticks" aria-hidden="true">${l}</div>
        ${s.length ? u`<div class="marks" aria-hidden="true">${s}</div>` : null}
      </div>
      ${this.minLabel || this.maxLabel ? u`<div class="ends" aria-hidden="true"><span>${this.minLabel}</span><span>${this.maxLabel}</span></div>` : null}`;
  }
  onInput(t) {
    this._drag = Number(t.target.value), this.dispatchEvent(new CustomEvent("hdk-input", { detail: { value: this._drag }, bubbles: !0, composed: !0 }));
  }
  onChange(t) {
    const e = Number(t.target.value);
    this._drag = void 0, this.dispatchEvent(new CustomEvent("hdk-change", { detail: { value: e }, bubbles: !0, composed: !0 }));
  }
};
Vi.styles = ot`
    :host {
      display: block;
    }
    .wrap {
      position: relative;
      height: 52px;
    }
    input {
      -webkit-appearance: none;
      appearance: none;
      display: block;
      box-sizing: border-box;
      width: 100%;
      height: 52px;
      margin: 0;
      padding: 0 14px;
      border-radius: 26px;
      background: var(--hdk-track, #2c2c2e);
      cursor: pointer;
      touch-action: pan-y;
    }
    input:disabled {
      cursor: default;
      opacity: 0.45;
    }
    input::-webkit-slider-runnable-track {
      height: 6px;
      border-radius: 3px;
      background: linear-gradient(to right, var(--hdk-accent, #0a84ff) 0%, var(--hdk-accent, #0a84ff) var(--fill), var(--hdk-bar, rgb(255 255 255 / 14%)) var(--fill), var(--hdk-bar, rgb(255 255 255 / 14%)) 100%);
    }
    input::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      box-sizing: border-box;
      width: 38px;
      height: 24px;
      margin-top: -9px;
      border: 0;
      border-radius: 12px;
      background: #fff;
      box-shadow: 0 2px 6px rgb(0 0 0 / 40%);
    }
    input::-moz-range-track {
      height: 6px;
      border-radius: 3px;
      background: var(--hdk-bar, rgb(255 255 255 / 14%));
    }
    input::-moz-range-progress {
      height: 6px;
      border-radius: 3px;
      background: var(--hdk-accent, #0a84ff);
    }
    input::-moz-range-thumb {
      box-sizing: border-box;
      width: 38px;
      height: 24px;
      border: 0;
      border-radius: 12px;
      background: #fff;
      box-shadow: 0 2px 6px rgb(0 0 0 / 40%);
    }
    /* A painted bar has a thin outline, so its light end stays visible on the light capsule. */
    input.painted::-webkit-slider-runnable-track {
      background: var(--track);
      box-shadow: inset 0 0 0 1px var(--hdk-track-outline, rgb(128 128 128 / 45%));
    }
    input.painted::-moz-range-track {
      background: var(--track);
      box-shadow: inset 0 0 0 1px var(--hdk-track-outline, rgb(128 128 128 / 45%));
    }
    input.painted::-moz-range-progress {
      background: transparent;
    }
    :host([mixed]) input::-webkit-slider-thumb {
      opacity: 0;
    }
    :host([mixed]) input::-moz-range-thumb {
      opacity: 0;
    }
    :host([mixed]) input::-moz-range-progress {
      background: transparent;
    }
    .marks {
      position: absolute;
      left: 33px;
      right: 33px;
      top: 16px;
      height: 20px;
      pointer-events: none;
    }
    .marks i {
      position: absolute;
      top: 0;
      margin-left: -1.5px;
      width: 3px;
      height: 20px;
      border-radius: 1.5px;
      background: var(--hdk-accent, #0a84ff);
    }
    input:focus-visible {
      outline: 2px solid var(--hdk-accent, #0a84ff);
      outline-offset: 2px;
    }
    /* Ticks at the steps, between the thumb centres at both ends. */
    .ticks {
      position: absolute;
      left: 33px;
      right: 33px;
      bottom: 7px;
      height: 5px;
      pointer-events: none;
    }
    .ticks i {
      position: absolute;
      top: 0;
      margin-left: -1px;
      width: 2px;
      height: 5px;
      border-radius: 1px;
      background: var(--hdk-tick, rgb(255 255 255 / 28%));
    }
    .ends {
      display: flex;
      justify-content: space-between;
      padding: 4px 14px 0;
      color: var(--hdk-secondary, #98989f);
      font-size: 13px;
      line-height: 18px;
    }
  `;
let q = Vi;
et([
  y({ type: Number })
], q.prototype, "min");
et([
  y({ type: Number })
], q.prototype, "max");
et([
  y({ type: Number })
], q.prototype, "step");
et([
  y({ type: Number })
], q.prototype, "tickStep");
et([
  y({ type: Number })
], q.prototype, "value");
et([
  y()
], q.prototype, "label");
et([
  y()
], q.prototype, "valueText");
et([
  y()
], q.prototype, "minLabel");
et([
  y()
], q.prototype, "maxLabel");
et([
  y({ type: Boolean })
], q.prototype, "disabled");
et([
  y({ type: Boolean, reflect: !0 })
], q.prototype, "mixed");
et([
  y({ attribute: !1 })
], q.prototype, "marks");
et([
  y()
], q.prototype, "track");
et([
  N()
], q.prototype, "_drag");
var vs = Object.defineProperty, pt = (i, t, e, n) => {
  for (var o = void 0, s = i.length - 1, a; s >= 0; s--)
    (a = i[s]) && (o = a(t, e, o) || o);
  return o && vs(t, e, o), o;
};
const qi = class qi extends it {
  constructor() {
    super(...arguments), this.checked = !1, this.disabled = !1, this.pending = !1, this.label = "", this.guarded = !1, this.holdMs = 550, this.doubleTapMs = 400, this.hintSeconds = 3, this.hintPlacement = "above", this.hint = "Press and hold, or tap twice.", this.hints = new Pi(this), this.gesture = new qe(() => ({ holdMs: this.holdMs, doubleTapMs: this.doubleTapMs })), this.release = () => {
      this.gesture.release();
    };
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.gesture.dispose(), this.hints.dispose();
  }
  render() {
    return u`<button
        type="button"
        role="switch"
        class=${this.hints.nudge ? "nudge" : ""}
        aria-checked=${this.checked ? "true" : "false"}
        aria-busy=${this.pending ? "true" : p}
        aria-label=${this.label}
        ?disabled=${this.disabled}
        @click=${this.onClick}
        @pointerdown=${this.onDown}
        @pointerup=${this.release}
        @pointerleave=${this.release}
        @pointercancel=${this.release}
        @contextmenu=${(t) => this.guarded && t.preventDefault()}
      ><span class="thumb"></span></button>
      <span class="sr" aria-live="polite">${this.hints.hint ? this.hint : ""}</span>
      ${this.hints.hint ? u`<div class="hint ${this.hintPlacement} end" aria-hidden="true"><i></i><span style="position: relative">${this.hint}</span></div>` : null}`;
  }
  emit() {
    this.hints.hide(), this.dispatchEvent(new CustomEvent("hdk-toggle", { detail: { checked: !this.checked }, bubbles: !0, composed: !0 }));
  }
  onDown(t) {
    !this.guarded || this.disabled || t.button > 0 || this.gesture.start(() => this.emit());
  }
  onClick(t) {
    if (this.disabled) return;
    if (!this.guarded) {
      this.emit();
      return;
    }
    if (t.detail === 0) {
      this.gesture.cancel(), this.emit();
      return;
    }
    const e = this.gesture.tap("switch", t.timeStamp);
    e === "double" ? this.emit() : e === "single" && this.hints.show(this.hintSeconds);
  }
};
qi.styles = [
  zi,
  ot`
      :host {
        position: relative;
        display: inline-block;
        flex: none;
      }
      button {
        position: relative;
        display: block;
        box-sizing: border-box;
        width: 60px;
        height: 32px;
        padding: 0;
        border: 0;
        border-radius: 16px;
        background: var(--hdk-switch-off, rgb(120 120 128 / 36%));
        cursor: pointer;
        transition: background 0.2s;
        touch-action: manipulation;
        -webkit-touch-callout: none;
        user-select: none;
        -webkit-user-select: none;
      }
      button[aria-checked="true"] {
        background: var(--hdk-accent, #0a84ff);
      }
      :host([pending]) button {
        animation: hdk-switch-pending 1.3s ease-in-out infinite alternate;
      }
      @keyframes hdk-switch-pending {
        to {
          opacity: 0.5;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host([pending]) button {
          animation: none;
          outline: 1.5px dashed var(--hdk-accent, #0a84ff);
          outline-offset: 2px;
        }
      }
      /* Invisible extension of the touch target to 44 px. */
      button::after {
        content: "";
        position: absolute;
        inset: -6px -4px;
      }
      .thumb {
        position: absolute;
        top: 3px;
        left: 3px;
        width: 40px;
        height: 26px;
        box-sizing: border-box;
        border-radius: 13px;
        background: #fff;
        box-shadow: 0 2px 6px rgb(0 0 0 / 40%);
        transition: left 0.25s cubic-bezier(0.3, 1.2, 0.5, 1);
      }
      button[aria-checked="true"] .thumb {
        left: 17px;
      }
      /* One tap on a protected switch: the thumb moves toward the new position and back. */
      button.nudge[aria-checked="false"] .thumb {
        left: 9px;
      }
      button.nudge[aria-checked="true"] .thumb {
        left: 11px;
      }
      button:disabled {
        cursor: default;
        opacity: 0.45;
      }
      button:focus-visible {
        outline: 2px solid var(--hdk-accent, #0a84ff);
        outline-offset: 3px;
      }
      .sr {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
      @media (prefers-reduced-motion: reduce) {
        button,
        .thumb {
          transition: none;
        }
        button.nudge[aria-checked="false"] .thumb {
          left: 3px;
        }
        button.nudge[aria-checked="true"] .thumb {
          left: 17px;
        }
      }
    `
];
let nt = qi;
pt([
  y({ type: Boolean })
], nt.prototype, "checked");
pt([
  y({ type: Boolean })
], nt.prototype, "disabled");
pt([
  y({ type: Boolean, reflect: !0 })
], nt.prototype, "pending");
pt([
  y()
], nt.prototype, "label");
pt([
  y({ type: Boolean })
], nt.prototype, "guarded");
pt([
  y({ type: Number })
], nt.prototype, "holdMs");
pt([
  y({ type: Number })
], nt.prototype, "doubleTapMs");
pt([
  y({ type: Number })
], nt.prototype, "hintSeconds");
pt([
  y()
], nt.prototype, "hintPlacement");
pt([
  y()
], nt.prototype, "hint");
var bs = Object.defineProperty, W = (i, t, e, n) => {
  for (var o = void 0, s = i.length - 1, a; s >= 0; s--)
    (a = i[s]) && (o = a(t, e, o) || o);
  return o && bs(t, e, o), o;
};
const Wi = class Wi extends it {
  constructor() {
    super(...arguments), this.name = "", this.text = "", this.state = "idle", this.kind = "toggle", this.corner = "", this.centered = !1, this.disabled = !1, this.pending = !1, this.label = "", this.guarded = !1, this.holdMs = 550, this.doubleTapMs = 400, this.hintSeconds = 3, this.hint = "Press and hold, or tap twice.", this.hintAlign = "center", this.hints = new Pi(this), this.gesture = new qe(() => ({ holdMs: this.holdMs, doubleTapMs: this.doubleTapMs })), this.release = () => {
      this.gesture.release();
    };
  }
  /** The state line is text from parts („WindFree · 24°“): it breaks only at the dot, and the dot goes (Text z částí). */
  updated() {
    Mi(this.renderRoot, String(Math.round(this.getBoundingClientRect().width)));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.gesture.dispose(), this.hints.dispose();
  }
  render() {
    const t = this.kind === "toggle", e = this.count === void 0 ? null : u`<span class="count">${this.count}</span>`;
    return u`<button
        type="button"
        role=${t ? "switch" : "button"}
        class=${this.hints.nudge ? "nudge" : ""}
        aria-checked=${t ? this.state === "on" ? "true" : "false" : p}
        aria-pressed=${this.kind === "action" && this.pressed !== void 0 ? this.pressed ? "true" : "false" : p}
        aria-busy=${this.pending ? "true" : p}
        aria-haspopup=${this.kind === "open" ? "dialog" : p}
        aria-label=${this.label || p}
        ?disabled=${this.disabled}
        @click=${this.onClick}
        @pointerdown=${this.onDown}
        @pointerup=${this.release}
        @pointerleave=${this.release}
        @pointercancel=${this.release}
        @contextmenu=${(n) => this.protected && n.preventDefault()}
      ><span class="name"><span>${this.name}</span>${this.kind === "open" ? u`<span class="chevron" aria-hidden="true">›</span>` : null}</span>${this.centered ? e : u`<span class="text">${se(this.text)}${e}${this.corner ? u`<span class="corner">${this.corner}</span>` : null}</span>`}</button>
      <span class="sr" aria-live="polite">${this.hints.hint ? this.hint : ""}</span>
      ${this.hints.hint ? u`<div class="hint above ${this.hintAlign}" aria-hidden="true"><i></i><span style="position: relative">${this.hint}</span></div>` : null}`;
  }
  /** Opening a popup changes nothing, so an `open` tile is never protected. */
  get protected() {
    return this.guarded && this.kind !== "open";
  }
  emit() {
    this.hints.hide();
    const [t, e] = this.kind === "toggle" ? ["hdk-toggle", { checked: this.state !== "on" }] : this.kind === "open" ? ["hdk-open", {}] : ["hdk-press", {}];
    this.dispatchEvent(new CustomEvent(t, { detail: e, bubbles: !0, composed: !0 }));
  }
  onDown(t) {
    !this.protected || this.disabled || t.button > 0 || this.gesture.start(() => this.emit());
  }
  onClick(t) {
    if (this.disabled) return;
    if (!this.protected) {
      this.emit();
      return;
    }
    if (t.detail === 0) {
      this.gesture.cancel(), this.emit();
      return;
    }
    const e = this.gesture.tap("tile", t.timeStamp);
    e === "double" ? this.emit() : e === "single" && this.hints.show(this.hintSeconds);
  }
};
Wi.styles = [
  zi,
  Ti,
  ot`
      :host {
        position: relative;
        display: block;
        min-width: 0;
        container-type: inline-size;
      }
      button {
        position: relative;
        /* The name starts at the top in every tile of a row, whatever the height of the tallest one. */
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        min-height: 60px;
        margin: 0;
        padding: 10px 12px;
        border: 0;
        border-radius: 12px;
        background: var(--hdk-tile, #1c1c1e);
        color: var(--hdk-tile-text, #fff);
        font: inherit;
        text-align: start;
        cursor: pointer;
        touch-action: manipulation;
        -webkit-touch-callout: none;
        user-select: none;
        -webkit-user-select: none;
      }
      :host([state="off"]) button {
        background: transparent;
        box-shadow: inset 0 0 0 1px var(--hdk-tile-border, rgb(84 84 88 / 65%));
      }
      :host([state="on"]) button {
        background: var(--hdk-tile-on, #0a6ed1);
        color: var(--hdk-tile-on-text, #fff);
        box-shadow: inset 0 0 0 1.5px var(--hdk-tile-on-border, transparent);
      }
      :host([state="mixed"]) button {
        background: var(--hdk-tile-mixed, #17395d);
      }
      /* Sent and on its way: the fill goes between its own and the accent until Home Assistant reports the result. */
      :host([pending]) button {
        animation: hdk-pending 1.3s ease-in-out infinite alternate;
      }
      @keyframes hdk-pending {
        to {
          background: var(--hdk-tile-on, #0a6ed1);
          color: var(--hdk-tile-on-text, #fff);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host([pending]) button {
          animation: none;
          background: var(--hdk-tile-mixed, #17395d);
          /* Not by colour alone: a dashed accent outline marks the command on its way. */
          outline: 1.5px dashed var(--hdk-tile-on, #0a6ed1);
          outline-offset: -1.5px;
        }
      }
      .name {
        display: flex;
        align-items: flex-start;
        gap: 6px;
        font-size: 15px;
        line-height: 20px;
        font-weight: 600;
        overflow-wrap: anywhere;
      }
      .name > span:first-child {
        flex: 1;
        min-width: 0;
      }
      .corner {
        float: right;
        margin-inline-start: 8px;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        color: var(--hdk-secondary, #98989f);
      }
      .chevron {
        flex: none;
        font-weight: 400;
        color: var(--hdk-secondary, #98989f);
      }
      .text {
        display: block;
        font-size: 13px;
        line-height: 18px;
        color: var(--hdk-secondary, #98989f);
      }
      :host([state="on"]) .text,
      :host([state="on"]) .corner,
      :host([state="on"]) .chevron {
        color: var(--hdk-tile-on-sub, #fff);
      }
      :host([centered]) button {
        flex-direction: row;
        align-items: center;
        justify-content: center;
        gap: 8px;
        min-height: 52px;
        text-align: center;
      }
      :host([centered]) .name {
        font-size: 17px;
        line-height: 22px;
      }
      :host([centered]) .name > span:first-child {
        flex: 0 1 auto;
      }
      /* A narrow centred tile (four modes in a row on a phone): a smaller name and less padding, so „Chlazení“ and „WindFree“ keep clear of the edges. */
      @container (max-width: 100px) {
        :host([centered]) button {
          padding: 10px 6px;
        }
        :host([centered]) .name {
          font-size: 15px;
          line-height: 20px;
        }
      }
      .count {
        flex: none;
        display: grid;
        place-items: center;
        min-width: 22px;
        height: 22px;
        box-sizing: border-box;
        padding: 0 6px;
        border-radius: 11px;
        background: var(--hdk-tile-badge, rgb(255 255 255 / 16%));
        font-size: 13px;
        line-height: 18px;
        font-weight: 600;
      }
      button:active:not(:disabled),
      button.nudge {
        filter: brightness(1.18);
      }
      button:disabled {
        cursor: default;
        opacity: 0.45;
      }
      button:focus-visible {
        outline: 2px solid var(--hdk-accent, #0a84ff);
        outline-offset: 2px;
      }
      .hint.start {
        right: auto;
        left: 0;
      }
      .hint.start i {
        left: 25px;
      }
      .sr {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `
];
let B = Wi;
W([
  y()
], B.prototype, "name");
W([
  y()
], B.prototype, "text");
W([
  y({ reflect: !0 })
], B.prototype, "state");
W([
  y()
], B.prototype, "kind");
W([
  y()
], B.prototype, "corner");
W([
  y({ type: Number })
], B.prototype, "count");
W([
  y({ type: Boolean, reflect: !0 })
], B.prototype, "centered");
W([
  y({ type: Boolean })
], B.prototype, "disabled");
W([
  y({ type: Boolean, reflect: !0 })
], B.prototype, "pending");
W([
  y({ type: Boolean })
], B.prototype, "pressed");
W([
  y()
], B.prototype, "label");
W([
  y({ type: Boolean })
], B.prototype, "guarded");
W([
  y({ type: Number })
], B.prototype, "holdMs");
W([
  y({ type: Number })
], B.prototype, "doubleTapMs");
W([
  y({ type: Number })
], B.prototype, "hintSeconds");
W([
  y()
], B.prototype, "hint");
W([
  y()
], B.prototype, "hintAlign");
function $s(i) {
  const t = [
    [`${i}-switch`, nt],
    [`${i}-segmented`, V],
    [`${i}-slider`, q],
    [`${i}-ring`, ft],
    [`${i}-tile`, B],
    [`${i}-sheet`, ut],
    [`${i}-info`, qt]
  ];
  for (const [e, n] of t)
    customElements.get(e) || customElements.define(e, n);
}
const Ee = 60, hi = 142, vn = 11, me = 3, ys = 0.8, bn = 2, ws = "fill: var(--kd-blind); opacity: var(--kd-blind-opacity)", xs = "fill: var(--kd-sky); opacity: var(--kd-window-opacity)", ks = "fill: var(--kd-blind); opacity: var(--kd-rail-opacity)";
function _s(i, t) {
  if (i === void 0 || t === void 0)
    return x`<rect
      x="0.75"
      y="0.75"
      width=${Ee - 1.5}
      height=${hi - 1.5}
      rx="6"
      fill="none"
      style="stroke: var(--kd-off)"
      stroke-width="1.5"
      stroke-dasharray="3 3"
    ></rect>`;
  const e = hi - me - 1, n = e / vn, o = n - ys, s = o - t / 100 * (o - bn), a = me + 1 + (100 - i) / 100 * e, r = Array.from({ length: vn }, (l, d) => {
    const h = me + 1 + d * n + n / 2, c = h <= a, m = c ? s : bn;
    return x`<rect
      x="0"
      y=${(h - m / 2).toFixed(2)}
      width=${Ee}
      height=${m.toFixed(2)}
      rx=${Math.min(1.5, m / 2).toFixed(2)}
      style=${c ? ws : xs}
    ></rect>`;
  });
  return x`<rect
      class="rail"
      x="0"
      y="0"
      width=${Ee}
      height=${me}
      rx="1.5"
      style=${ks}
    ></rect>${r}`;
}
const Ss = ["cs", "en", "sv"];
class Kn extends Error {
}
function P(i) {
  throw new Kn(i);
}
function Ms(i, t) {
  try {
    return t();
  } catch (e) {
    throw e instanceof Kn ? new Error(`${i}: ${e.message}`) : e;
  }
}
function Ot(i) {
  return typeof i == "object" && i !== null && !Array.isArray(i);
}
function vt(i, t) {
  return i == null ? {} : (Ot(i) || P(`"${t}" must be a mapping of keys.`), i);
}
function Pt(i, t, e) {
  for (const n of Object.keys(i))
    t.includes(n) || P(`${e}: unknown key "${n}" (allowed: ${t.join(", ")}).`);
}
function Ts(i, t, e = {}) {
  if (i == null)
    return;
  const n = typeof i == "string" ? i.trim() : "";
  return /^[a-z0-9_]+\.[a-z0-9_]+$/.test(n) || P(`${t} must be an entity ID such as ${e.example ?? `${e.domain ?? "sensor"}.example`}.`), e.domain && !n.startsWith(`${e.domain}.`) && P(`${t} must be a ${e.domain} entity (${e.domain}.…), not ${n}.`), n;
}
function ci(i, t) {
  if (i != null)
    return (typeof i != "string" || !i.trim()) && P(`${t} must be a non-empty text.`), i.trim();
}
function Fe(i, t) {
  if (i != null) {
    if (typeof i == "string" && i.trim())
      return i.trim();
    if (Ot(i) && Object.keys(i).length > 0) {
      const e = Object.entries(i);
      if (e.every(([n, o]) => /^[a-z]{2}(-[A-Za-z]+)?$/.test(n) && typeof o == "string" && o.trim()))
        return Object.fromEntries(e.map(([n, o]) => [n, o.trim()]));
    }
    return P(`${t} must be a text or a mapping of the language to the text, like {cs: Vaření, en: Cooking}.`);
  }
}
function We(i, t) {
  if (i === void 0 || typeof i == "string")
    return i;
  const e = t.toLowerCase();
  return i[e] ?? i[e.split("-")[0]] ?? i.en ?? Object.values(i)[0];
}
function Cs(i) {
  return i === void 0 ? [] : typeof i == "string" ? [i] : Object.values(i);
}
const $n = ["auto", ...Ss];
function As(i) {
  const t = i ?? "auto";
  return $n.includes(t) || P(`language must be one of ${$n.join(", ")}.`), t;
}
const ui = ["open", "shade", "dark"], Es = /* @__PURE__ */ new Set(["unavailable", "unknown", ""]);
function Os(i) {
  return Es.has(i);
}
function yn(i, t) {
  return t ? i?.states?.[t] : void 0;
}
const Yn = {
  open: { position: 100, tilt: 100 },
  shade: { position: 0, tilt: 100 },
  dark: { position: 0, tilt: 0 }
};
function Je(i, t, e, n) {
  return i !== void 0 && t !== void 0 && Math.abs(i - e.position) <= n && Math.abs(t - e.tilt) <= n;
}
function Xt(i, t) {
  return t === "temperature" ? i.temperature_step : t === "co2" ? i.co2_step : i.pm25_step;
}
const v = {
  /** Main text and the temperature curve. */
  white: "var(--kd-text)",
  /** Topení "Vypnuto" strip in the history chart. */
  closed: "var(--kd-closed)",
  /** Lowered blind (champagne) and the window behind it (sky). */
  blind: "var(--kd-blind)",
  sky: "var(--kd-sky)",
  /** CO₂ icon and its micro trend (muted sage green) and PM2.5 icon and its micro trend (muted lavender). */
  co2: "var(--kd-co2)",
  pm25: "var(--kd-pm25)",
  /** Temperature micro trend. */
  peach: "var(--kd-peach)",
  /** Humidity value: deliberately uncoloured. */
  neutral: "var(--kd-neutral)",
  /** Dashed humidity curve in the room history. */
  humidityLine: "var(--kd-humidity)",
  label: "var(--kd-label)",
  off: "var(--kd-off)",
  plan: "var(--kd-plan)",
  /** The running ventilation mode (fresh green). */
  fresh: "var(--kd-fresh)",
  warning: "var(--kd-warning)",
  alert: "var(--kd-alert)",
  /** The critical red on the lighter ground of a popup option (contrast 4.5 : 1 for 17 px text). */
  alertOnPopup: "var(--kd-alert-popup)",
  cold: "var(--kd-sky)",
  cool: "var(--kd-sky)",
  dry: "var(--kd-dry)",
  heat: "var(--kd-warning)",
  auto: "var(--kd-auto)"
}, Li = {
  off: v.off,
  cool: v.cool,
  wind_free: v.cool,
  dry: v.dry,
  fan: v.plan,
  heat: v.heat,
  auto: v.auto,
  unknown: v.off
}, Ps = {
  sleep: "Sleep",
  boost: "Boost",
  wind_free: "WindFree",
  wind_free_sleep: "WindFree Sleep"
};
function zs(i) {
  const t = Ps[i];
  if (t)
    return t;
  const e = i.replace(/_/g, " ");
  return e.charAt(0).toUpperCase() + e.slice(1);
}
function Ls(i) {
  switch (i?.toLowerCase()) {
    case "off":
      return "off";
    case "cool":
      return "cool";
    case "dry":
      return "dry";
    case "fan_only":
      return "fan";
    case "heat":
      return "heat";
    case "auto":
    case "heat_cool":
      return "auto";
    default:
      return "unknown";
  }
}
function Qe(i, t, e, n, o) {
  const { thresholds: s } = n, a = [
    [o.required.temperature, i.temperature],
    [o.required.humidity, i.humidity],
    ...n.hasCo2 ? [[o.required.co2, i.co2]] : [],
    ...n.hasPm25 ? [[o.required.pm25, i.pm25]] : [],
    [o.required.houseMode, e ? { value: 1 } : void 0]
  ];
  for (const [b, f] of a) {
    if (f?.value === void 0)
      return { id: "noData", label: o.noData(b), color: v.label, kind: "unknown" };
    if (f.stale) {
      const _ = f.ageMinutes === void 0 ? void 0 : Xn(f.ageMinutes);
      return { id: "noData", label: o.noData(b, _), color: v.label, kind: "unknown" };
    }
  }
  const r = i.temperature.value, l = i.humidity.value, d = n.hasCo2 ? i.co2.value : Number.NEGATIVE_INFINITY;
  if ((n.hasPm25 ? i.pm25.value : Number.NEGATIVE_INFINITY) >= s.pm25_critical)
    return { id: "polluted", label: o.status.polluted, color: v.alert, kind: "critical", cause: "pm25" };
  if (d >= s.co2_critical)
    return { id: "veryStuffy", label: o.status.veryStuffy, color: v.alert, kind: "critical", cause: "co2" };
  if (d >= s.co2_warning)
    return { id: "stuffy", label: o.status.stuffy, color: v.warning, kind: "warning", cause: "co2" };
  if (l > s.humidity_max)
    return { id: "humid", label: o.status.humid, color: v.warning, kind: "warning", cause: "humidity" };
  if (l < s.humidity_min)
    return { id: "dry", label: o.status.dry, color: v.warning, kind: "warning", cause: "humidity" };
  const c = t ? s.summer_min : s.winter_min, m = t ? s.summer_max : s.winter_max;
  return r > m ? { id: "warm", label: o.status.warm, color: v.warning, kind: "warning", cause: "temperature" } : r < c ? { id: "cold", label: o.status.cold, color: v.cold, kind: "warning", cause: "temperature" } : { id: "comfortable", label: o.status.comfortable, color: v.label, kind: "normal" };
}
function ct(i) {
  return Os(i) || i === "none";
}
function St(i) {
  if (i == null || i === "")
    return;
  const t = typeof i == "number" ? i : Number.parseFloat(String(i));
  return Number.isFinite(t) && t >= 0 && t <= 100 ? t : void 0;
}
function Gn(i, t) {
  return i === void 0 || i <= 0 ? 0 : i >= t.heating_waves_3 ? 3 : i >= t.heating_waves_2 ? 2 : 1;
}
function Ns(i) {
  const t = /* @__PURE__ */ new Set(), e = (n) => {
    n && t.add(n);
  };
  e(i.houseModeEntity), e(i.ventilationEntity), e(i.ventilationTimerEntity), e(i.outside?.temperature), e(i.outside?.minimum), e(i.outside?.maximum), e(i.outside?.rain_probability), e(i.outside?.pm25), e(i.outside?.weather), e(i.outside?.humidity), e(i.outside?.illuminance);
  for (const n of i.rooms)
    e(n.temperature), e(n.humidity), e(n.carbon_dioxide), e(n.pm25), n.windows.forEach((o) => e(o.entity)), e(n.cover), e(n.heating?.climate), e(n.heating?.overlay), e(n.heating?.target), e(n.heating?.intensity), e(n.air_conditioner);
  return t;
}
function Rs(i) {
  const t = /* @__PURE__ */ new Set();
  for (const e of i.rooms)
    for (const n of [e.temperature, e.carbon_dioxide, e.pm25])
      n && t.add(n);
  return [...t];
}
function Fs(i, t) {
  if (i === t)
    return !0;
  if (!i || !t)
    return !1;
  const e = Object.keys(i), n = Object.keys(t);
  return e.length === n.length && e.every((o) => Object.hasOwn(t, o) && i[o] === t[o]);
}
function Xn(i) {
  return i < 60 ? `${Math.max(1, Math.round(i))} min` : i < 2880 ? `${Math.floor(i / 60)} h` : `${Math.floor(i / 1440)} d`;
}
function wn(i, t) {
  const e = (i ?? []).filter((o) => o !== void 0);
  if (e.length < 2)
    return;
  const n = e[e.length - 1] - e[0];
  return n >= t / 2 ? "rising" : n <= -t / 2 ? "falling" : "stable";
}
function xn(i, t) {
  const e = Math.max(0, Math.floor(i));
  if (e < 1)
    return t.duration.lessThanMinute;
  if (e < 60)
    return t.duration.minute(e);
  if (e < 1440) {
    const [a, r] = [Math.floor(e / 60), e % 60], l = t.duration.hour(a);
    return r === 0 ? l : `${l} ${t.duration.minute(r)}`;
  }
  const [n, o] = [Math.floor(e / 1440), Math.floor(e % 1440 / 60)], s = t.duration.day(n);
  return o === 0 ? s : `${s} ${t.duration.hour(o)}`;
}
function ti(i, t) {
  const e = Math.max(1, Math.round(i));
  return e % 60 === 0 ? t.period.hour(e / 60) : t.period.minute(e);
}
function Zn(i, t) {
  return We(i.label, t) ?? i.name;
}
function kn(i, t, e) {
  return We(i.label, e) ?? t.cover.presetName[i.icon];
}
function _n(i, t, e) {
  if (i.description !== void 0)
    return We(i.description, e) ?? "";
  const n = Yn[i.icon];
  return i.label === void 0 && n.position === i.position && n.tilt === i.tilt ? t.cover.presetDescription[i.icon] : t.cover.position(Math.round(i.position), Math.round(i.tilt));
}
function Ds(i) {
  const t = /* @__PURE__ */ new Set();
  for (const e of i.rooms)
    for (const n of [e.temperature, e.humidity, e.carbon_dioxide, e.pm25])
      n && t.add(n);
  return [...t];
}
const js = "input_select.house_mode", Is = 500, Hs = 420, Us = 25, Bs = {
  humidity_min: 35,
  humidity_max: 70,
  co2_warning: 1e3,
  co2_critical: 1500,
  pm25_warning: 15,
  pm25_critical: 35,
  winter_min: 20,
  winter_max: 24,
  summer_min: 21,
  summer_max: 25,
  stale_minutes: 30,
  heating_waves_2: 35,
  heating_waves_3: 68
}, Vs = {
  minutes: 120,
  samples: 12,
  temperature_step: 1,
  co2_step: 100,
  pm25_step: 5
}, qs = {
  hours: 24,
  min_temperature_span: 1.5
}, ei = {
  script: "script.zaluzie_posun",
  tolerance: 5,
  stall_seconds: 5
}, Ws = ui.map((i) => ({ icon: i, ...Yn[i] })), Sn = { winter: "Zima", summer: "Léto" }, Mn = 3, Ks = [
  "name",
  "temperature",
  "humidity",
  "carbon_dioxide",
  "pm25",
  "window",
  "cover",
  "cover_presets",
  "thresholds",
  "heating",
  "air_conditioner",
  "image",
  "scene",
  "link"
], Ys = ["climate", "overlay", "target", "intensity"], Tn = ["temperature", "minimum", "maximum", "rain_probability", "pm25", "weather", "humidity", "forecast", "illuminance"], Gs = ["name", "position", "tilt", "icon", "description"], Xs = ["entity", "name"];
function ee(i) {
  return i.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim().replace(/\s+/g, " ");
}
function G(i, t) {
  return Ts(i, t, { example: "sensor.loznice_teplota" });
}
function Qt(i, t, e, n = {}) {
  Pt(i, Object.keys(t), e);
  const o = { ...t };
  for (const [s, a] of Object.entries(i)) {
    if (a === null)
      continue;
    (typeof a != "number" || !Number.isFinite(a)) && P(`${e}.${s} must be a number.`);
    const r = n[s];
    if (r) {
      const [l, d, h] = r;
      (a < l || a > d || h && !Number.isInteger(a)) && P(`${e}.${s} must be ${h ? "a whole number " : ""}from ${l} to ${d}.`);
    }
    o[s] = a;
  }
  return o;
}
function Jn(i, t) {
  const e = [
    ["humidity_min", "humidity_max", !0],
    ["co2_warning", "co2_critical", !0],
    ["pm25_warning", "pm25_critical", !0],
    ["winter_min", "winter_max", !1],
    ["summer_min", "summer_max", !1],
    ["heating_waves_2", "heating_waves_3", !0]
  ];
  for (const [n, o, s] of e)
    (s ? i[n] >= i[o] : i[n] > i[o]) && P(`${t}: ${n} (${i[n]}) must be ${s ? "below" : "at most"} ${o} (${i[o]}).`);
  i.stale_minutes <= 0 && P(`${t}.stale_minutes must be greater than 0.`), (i.heating_waves_2 < 1 || i.heating_waves_3 > 100) && P(`${t}: heating_waves_2 and heating_waves_3 must be from 1 to 100 %.`);
}
function Zs(i, t) {
  return i > 50 ? "open" : t > 50 ? "shade" : "dark";
}
function pi(i, t) {
  return (!Array.isArray(i) || i.length === 0 || i.length > Mn) && P(`${t} must be a list of 1 to ${Mn} presets.`), i.map((e, n) => {
    const o = `${t}[${n + 1}]`;
    Ot(e) || P(`${o} must have a position and a tilt.`), Pt(e, Gs, o);
    const s = Fe(e.name, `${o}.name`), a = (c) => {
      const m = e[c];
      return (typeof m != "number" || !Number.isFinite(m) || m < 0 || m > 100) && P(`${o}.${c} must be a number from 0 to 100.`), m;
    }, r = a("position"), l = a("tilt");
    let d = Zs(r, l);
    e.icon != null && (ui.includes(e.icon) || P(`${o}.icon must be one of ${ui.join(", ")}.`), d = e.icon);
    const h = Fe(e.description, `${o}.description`);
    return { id: `p${n}`, icon: d, label: s, description: h, position: r, tilt: l };
  });
}
function Js(i, t) {
  const e = i.window;
  if (e == null)
    return [];
  const n = Array.isArray(e) ? e : [e];
  n.length === 0 && P(`${t}.window must not be an empty list.`);
  const o = n.map((a, r) => {
    const l = `${t}.window${Array.isArray(e) ? `[${r + 1}]` : ""}`;
    if (Ot(a)) {
      Pt(a, Xs, l);
      const h = G(a.entity, `${l}.entity`);
      return h || P(`${l}.entity is required.`), { entity: h, name: Fe(a.name, `${l}.name`) };
    }
    const d = G(a, l);
    return d || P(`${l} must be an entity ID.`), { entity: d };
  }), s = /* @__PURE__ */ new Set();
  for (const a of o)
    s.has(a.entity) && P(`${t}.window lists ${a.entity} twice.`), s.add(a.entity);
  return o;
}
function Cn(i, t) {
  return i === !1 ? { present: !1 } : { entity: G(i, t), present: !0 };
}
function Qs(i, t) {
  const e = ci(i, `${t}.link`);
  return e !== void 0 && !/^(\/|https?:\/\/)/i.test(e) && P(`${t}.link must be a Home Assistant path (/lovelace/…) or a web address (https://…).`), e;
}
function ta(i, t, e) {
  Ot(i) || P(`room ${t + 1} must be a mapping with at least a name.`);
  const n = Ot(i) && i.name != null ? Fe(i.name, `room ${t + 1} name`) : void 0, o = n === void 0 ? "" : Cs(n)[0];
  (!o || n === void 0) && P(`room ${t + 1} requires a name.`);
  const s = `room "${o}"`, a = i;
  for (const [m, b] of [
    ["tado", "heating"],
    ["samsung", "air_conditioner"]
  ])
    m in a && P(`${s}: key "${m}" was renamed to "${b}".`);
  "windows" in a && P(`${s}: the key is "window" (one entity or a list of them), not "windows".`), Pt(a, Ks, s);
  const r = vt(i.heating, `${s}.heating`);
  "heating" in r && P(`${s}: key "heating.heating" was renamed to "heating.intensity".`), Pt(r, Ys, `${s}.heating`);
  const l = i.heating == null ? void 0 : {
    climate: G(r.climate, `${s}.heating.climate`),
    overlay: G(r.overlay, `${s}.heating.overlay`),
    target: G(r.target, `${s}.heating.target`),
    intensity: G(r.intensity, `${s}.heating.intensity`)
  }, d = Qt(vt(i.thresholds, `${s}.thresholds`), e.thresholds, `${s}.thresholds`);
  Jn(d, `${s}.thresholds`);
  const h = Cn(i.carbon_dioxide, `${s}.carbon_dioxide`), c = Cn(i.pm25, `${s}.pm25`);
  return {
    name: o,
    label: n,
    temperature: G(i.temperature, `${s}.temperature`),
    humidity: G(i.humidity, `${s}.humidity`),
    carbon_dioxide: h.entity,
    hasCo2: h.present,
    pm25: c.entity,
    hasPm25: c.present,
    windows: Js(i, s),
    cover: G(i.cover, `${s}.cover`),
    presets: i.cover_presets == null ? e.presets : pi(i.cover_presets, `${s}.cover_presets`),
    thresholds: d,
    heating: l,
    air_conditioner: G(i.air_conditioner, `${s}.air_conditioner`),
    link: Qs(i.link, s)
  };
}
function ea(i) {
  return Ms("Klima Dashboard", () => ia(i));
}
function ia(i) {
  (!Ot(i) || !Array.isArray(i.rooms) || i.rooms.length === 0) && P("the configuration requires a non-empty rooms list.");
  const t = As(i.language), e = G(i.house_mode_entity, "house_mode_entity") ?? js, n = G(i.ventilation_entity, "ventilation_entity"), o = G(i.ventilation_timer_entity, "ventilation_timer_entity"), s = i.ventilation_co2_target ?? Is;
  (typeof s != "number" || !Number.isFinite(s) || s < 300 || s > 2e3) && P("ventilation_co2_target must be a number of ppm between 300 and 2000.");
  const a = i.ventilation_co2_full ?? Hs;
  (typeof a != "number" || !Number.isFinite(a) || a < 300 || a > s) && P("ventilation_co2_full must be a number of ppm between 300 and ventilation_co2_target.");
  const r = i.ventilation_settle_minutes ?? Us;
  (typeof r != "number" || !Number.isInteger(r) || r < 1 || r > 180) && P("ventilation_settle_minutes must be a whole number of minutes between 1 and 180.");
  const l = i.send_delay_seconds ?? 2;
  (typeof l != "number" || !Number.isFinite(l) || l < 0 || l > 30) && P("send_delay_seconds must be a number of seconds between 0 and 30.");
  const d = vt(i.house_modes, "house_modes");
  Pt(d, ["winter", "summer"], "house_modes");
  const h = {
    winter: ci(d.winter, "house_modes.winter") ?? Sn.winter,
    summer: ci(d.summer, "house_modes.summer") ?? Sn.summer
  };
  ee(h.winter) === ee(h.summer) && P("house_modes.winter and house_modes.summer must differ.");
  const c = i.outside == null ? void 0 : vt(i.outside, "outside");
  if (c) {
    Pt(c, Tn, "outside");
    for (const k of Tn)
      G(c[k], `outside.${k}`);
  }
  const m = Qt(vt(i.thresholds, "thresholds"), Bs, "thresholds");
  Jn(m, "thresholds");
  const b = Qt(vt(i.trends, "trends"), Vs, "trends", {
    minutes: [10, 1440, "integer"],
    samples: [2, 120, "integer"],
    temperature_step: [0.1, 10],
    co2_step: [1, 1e3],
    pm25_step: [0.5, 100]
  }), f = { ...vt(i.history, "history") };
  delete f.night_start, delete f.night_end;
  const _ = Qt(f, qs, "history", {
    hours: [1, 168, "integer"],
    min_temperature_span: [0.5, 20]
  }), w = { ...vt(i.covers, "covers") }, $ = w.presets;
  delete w.presets;
  const S = w.script;
  delete w.script;
  const L = {
    ...Qt(w, { tolerance: ei.tolerance, stall_seconds: ei.stall_seconds }, "covers", {
      tolerance: [0, 25],
      stall_seconds: [1, 120]
    }),
    script: ei.script
  };
  S != null && ((typeof S != "string" || !/^script\.[a-z0-9_]+$/.test(S.trim())) && P("covers.script must be a script entity such as script.zaluzie_posun."), L.script = S.trim());
  const A = $ == null ? pi(Ws, "covers.presets") : pi($, "covers.presets"), T = i.rooms.map((k, I) => ta(k, I, { thresholds: m, presets: A })), M = /* @__PURE__ */ new Set();
  for (const k of T)
    M.has(k.name) && P(`room name "${k.name}" is used twice; room names must be unique.`), M.add(k.name);
  return {
    language: t,
    houseModeEntity: e,
    houseModes: h,
    ventilationEntity: n,
    ventilationTimerEntity: o,
    ventilationCo2Target: s,
    ventilationCo2Full: a,
    ventilationSettleMinutes: r,
    sendDelaySeconds: l,
    outside: c,
    thresholds: m,
    trends: b,
    history: _,
    covers: L,
    rooms: T
  };
}
const Qn = ae;
function ii(i) {
  const t = typeof i == "string" ? Number.parseFloat(i) : i;
  return typeof t == "number" && Number.isFinite(t) ? t : void 0;
}
function to(i, t, e) {
  const n = i?.toLowerCase(), o = t?.toLowerCase();
  if (n === "off")
    return "off";
  const r = (n === "auto" ? "schedule" : n === "heat" ? "manual" : void 0) ?? (o === "off" ? "off" : o === "schedule" || o === "manual" ? o : void 0);
  return r === "manual" && e !== void 0 && e <= Qn ? "off" : r;
}
const zt = 36e5;
function Ni(i) {
  if (i == null) return;
  if (typeof i == "number")
    return Number.isFinite(i) ? i < 1e11 ? i * 1e3 : i : void 0;
  const t = Date.parse(i);
  return Number.isNaN(t) ? void 0 : t;
}
async function eo(i, t, e, n, o = {}) {
  if (t.length === 0) return {};
  const s = o.attributes === !0;
  return await i.callWS({
    type: "history/history_during_period",
    start_time: new Date(e).toISOString(),
    end_time: new Date(n).toISOString(),
    entity_ids: t,
    include_start_time_state: !0,
    significant_changes_only: !1,
    // With attributes every row has them; the minimal response would leave them out of the rows in between.
    minimal_response: !s,
    no_attributes: !s
  }) ?? {};
}
function na(i, t) {
  const e = {};
  for (const [n, o] of Object.entries(i ?? {})) {
    if (!Array.isArray(o)) continue;
    const s = [];
    let a;
    o.forEach((r, l) => {
      const d = r.s ?? r.state, h = Ni(r.lu ?? r.last_updated ?? r.lc ?? r.last_changed) ?? (l === 0 ? t : void 0);
      a = r.a ?? r.attributes ?? a, !(d === void 0 || h === void 0) && s.push(a === void 0 ? { time: Math.max(h, t), state: d } : { time: Math.max(h, t), state: d, attributes: a });
    }), s.sort((r, l) => r.time - l.time), e[n] = s;
  }
  return e;
}
async function ge(i, t, e, n, o = {}) {
  return na(await eo(i, t, e, n, o), e);
}
function re(i, t) {
  let e;
  for (const n of i ?? []) {
    if (n.time > t) break;
    e = n.state;
  }
  return e;
}
function fi(i) {
  if (i === void 0)
    return;
  const t = Number.parseFloat(i);
  return Number.isFinite(t) ? t : void 0;
}
function oa(i, t, e, n) {
  const o = (e - t) / n, s = (i ?? []).filter((a) => fi(a.state) !== void 0);
  return Array.from(
    { length: n },
    (a, r) => fi(re(s, t + (r + 1) * o))
  );
}
function ve(i, t, e, n = !1) {
  const o = [];
  for (const a of i ?? []) {
    const r = fi(a.state);
    r !== void 0 && !(n && r === 0) && a.time <= e && o.push({ t: Math.max(a.time, t), v: r });
  }
  const s = o[o.length - 1];
  return s && s.t < e && o.push({ t: e, v: s.v }), o;
}
function Ft(i, t, e, n) {
  const o = /* @__PURE__ */ new Set([t, e]);
  for (const r of i)
    for (const l of r ?? [])
      l.time > t && l.time < e && o.add(l.time);
  const s = [...o].sort((r, l) => r - l), a = [];
  for (let r = 0; r < s.length - 1; r += 1) {
    const l = n(i.map((h) => re(h, s[r])));
    if (l === void 0)
      continue;
    const d = a[a.length - 1];
    d && d.value === l && d.end === s[r] ? d.end = s[r + 1] : a.push({ start: s[r], end: s[r + 1], value: l });
  }
  return a;
}
function ni(i, t) {
  let e = Number.POSITIVE_INFINITY, n = Number.NEGATIVE_INFINITY;
  for (const a of i)
    for (const r of a ?? [])
      r !== void 0 && Number.isFinite(r) && (e = Math.min(e, r), n = Math.max(n, r));
  if (!Number.isFinite(e) || !Number.isFinite(n) || t <= 0)
    return;
  let o = Math.floor(e / t) * t, s = Math.ceil(n / t) * t;
  return s - o < t && (o -= t, s += t), { min: o, max: s };
}
function sa(i, t) {
  const e = t.max - t.min;
  return i.map(
    (n) => n === void 0 || e <= 0 ? void 0 : Math.min(1, Math.max(0, (n - t.min) / e))
  );
}
function be(i, t = 5 * 6e4, e = 720) {
  if (i.length < 2)
    return i;
  const n = 6e4, o = i[0].t, s = i[i.length - 1].t, a = Math.max(2, Math.floor((s - o) / n) + 1), r = [];
  let l = 0;
  for (let f = 0; f < a; f += 1) {
    const _ = f === a - 1 ? s : o + f * n;
    for (; l + 1 < i.length && i[l + 1].t <= _; )
      l += 1;
    r.push(i[l].v);
  }
  const d = Math.max(0, Math.floor(t / n / 2)), h = [0];
  for (const f of r)
    h.push(h[h.length - 1] + f);
  const c = Math.max(1, Math.ceil(a / e)), m = [];
  for (let f = 0; f < a - 1; f += c)
    m.push(f);
  return m.push(a - 1), m.map((f) => {
    const _ = Math.max(0, f - d), w = Math.min(a - 1, f + d);
    return { t: f === a - 1 ? s : o + f * n, v: (h[w + 1] - h[_]) / (w - _ + 1) };
  });
}
function aa() {
  return u`
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      ${[
    [5.5, 6, 1.9],
    [12.5, 3.8, 1.4],
    [19, 6.5, 2.1],
    [9.5, 11, 2.3],
    [16.5, 12.5, 1.5],
    [4.5, 15.5, 1.5],
    [20, 18.5, 1.7],
    [11.5, 18, 1.7],
    [7, 20.5, 1.9],
    [15, 21, 1.4]
  ].map(([t, e, n]) => x`<circle cx=${t} cy=${e} r=${n}></circle>`)}
    </svg>
  `;
}
function An(i) {
  const t = (o, s, a, r) => x`<rect x=${o} y=${s} width=${a} height=${r} rx=${r / 2 > 1.2 ? 1.2 : r / 2} fill="currentColor" stroke="none"></rect>`, e = (o) => x`<path d="M27.5 6.7V${o}" stroke-width="1.6"></path>
    <circle cx="27.5" cy=${o + 2.4} r="2" fill="currentColor" stroke="none"></circle>`;
  let n;
  switch (i) {
    case "open":
      n = x`${t(4.5, 8.6, 20.5, 2.4)}${t(4.5, 12.2, 20.5, 2)}${e(21)}`;
      break;
    case "shade":
      n = x`<path d="M4.5 11.4h20.5M4.5 16.2h20.5M4.5 21h20.5M4.5 25.8h20.5" stroke-width="1.8"></path>${e(26)}`;
      break;
    default:
      n = x`${t(4.5, 8.8, 20.5, 3.8)}${t(4.5, 13.6, 20.5, 3.8)}${t(4.5, 18.4, 20.5, 3.8)}${t(4.5, 23.2, 20.5, 3.8)}${e(26)}`;
  }
  return u`
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="3.5" width="27" height="3.2" rx="1.6" fill="currentColor" stroke="none"></rect>
      ${n}
    </svg>
  `;
}
function ra() {
  return u`
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.4"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9"></circle>
      <path d="M12 7v5.2l3.4 2"></path>
    </svg>
  `;
}
function io(i, t) {
  return x`${[0, 1, 2].map(
    (e) => x`<path
      d="M${6 + 6 * e} 20q-3-2.4 0-4.8t0-4.8t0-4.8"
      style=${`stroke: ${e < i ? v.warning : v.off}`}
      stroke-dasharray=${t ? "1.6 2.6" : p}
    ></path>`
  )}`;
}
function Oe(i, t) {
  return u`
    <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
      ${io(i, t)}
    </svg>
  `;
}
function mi(i) {
  let t;
  const e = x`<path d="M12 3v18M9.9 5.1 12 3l2.1 2.1M9.9 18.9 12 21l2.1-2.1"></path>`, n = x`<path d="M12 12c0-5 2.4-8.1 5.8-6.8 1.2 3.2-1.3 6.1-5.8 6.8z"></path>`;
  switch (i) {
    case "cool":
    case "wind_free":
      t = x`${e}
        <g transform="rotate(60 12 12)">${e}</g>
        <g transform="rotate(120 12 12)">${e}</g>`;
      break;
    case "dry":
      t = x`<path d="M12 3.5S5.5 10.2 5.5 14.6a6.5 6.5 0 0 0 13 0C18.5 10.2 12 3.5 12 3.5z"></path>`;
      break;
    case "fan":
      t = x`${n}<g transform="rotate(120 12 12)">${n}</g>
        <g transform="rotate(240 12 12)">${n}</g>`;
      break;
    case "heat":
      t = x`<circle cx="12" cy="12" r="4"></circle>
        ${[0, 1, 2, 3, 4, 5, 6, 7].map(
        (o) => x`<path d="M12 3v2.5" transform=${`rotate(${45 * o} 12 12)`}></path>`
      )}`;
      break;
    case "auto":
      t = x`<circle cx="12" cy="12" r="9"></circle>
        <path d="M8.3 16.3 12 7.7l3.7 8.6M9.7 13.6h4.6"></path>`;
      break;
    default:
      t = x`<rect x="3" y="5" width="18" height="8" rx="2"></rect>
        <path d="M7 9.5h10M8 16.5v2.5M12 16.5v2.5M16 16.5v2.5"></path>`;
  }
  return t;
}
function Pe(i, t, e) {
  return u`
    <svg
      viewBox="0 0 24 24"
      fill="none"
      style=${`stroke: ${t}`}
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-dasharray=${e ? "2 2.4" : p}
      aria-hidden="true"
    >
      ${mi(i)}
    </svg>
  `;
}
function no() {
  return x`<rect x="5" y="3.5" width="14" height="17" rx="1.5"></rect><path d="M12 3.5v17M5 12h14"></path>`;
}
function oi(i, t) {
  return u`
    <svg
      viewBox="0 0 24 24"
      fill="none"
      style=${`stroke: ${i}`}
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-dasharray=${t ? "2 2.4" : p}
      aria-hidden="true"
    >
      ${no()}
    </svg>
  `;
}
function la(i) {
  let t;
  switch (i) {
    case "off":
      t = x`<path d="M12 3.5v8M7.2 6.6a7.5 7.5 0 1 0 9.6 0"></path>`;
      break;
    case "auto":
      t = x`<rect x="4" y="5" width="16" height="15" rx="2.5"></rect>
        <path d="M4 10h16M8.5 3v4M15.5 3v4"></path>`;
      break;
    case "heat":
      t = x`<path d="M4 8h7.5M16.5 8H20M4 16h3.5M12.5 16H20"></path>
        <circle cx="14" cy="8" r="2.5"></circle><circle cx="10" cy="16" r="2.5"></circle>`;
      break;
    default:
      t = x`<path d="M13.2 2.5 5.5 13.2h5.6L10.2 21.5l8.3-11.2h-5.7z"></path>`;
  }
  return u`
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      ${t}
    </svg>
  `;
}
function da(i) {
  let t, e;
  for (const n of i ?? []) {
    const o = n.state.toLowerCase();
    o === "on" && !t ? (t = { start: n.time }, e = t) : o === "off" && t && (t.end = n.time, t = void 0);
  }
  return e;
}
function ha(i, t, e) {
  return re(i, t)?.toLowerCase() === "on" ? !0 : (i ?? []).some((n) => n.time > t && n.time <= e && n.state.toLowerCase() === "on");
}
function $e(i) {
  if (i === void 0)
    return;
  const t = Number.parseFloat(i);
  return Number.isFinite(t) ? t : void 0;
}
function Mt(i, t) {
  return i === void 0 || t === void 0 || t < 0 || t > 100 || i <= -243.12 ? void 0 : 216.7 * (t / 100 * 6.112 * Math.exp(17.62 * i / (243.12 + i))) / (273.15 + i);
}
function ca(i, t, e, n) {
  const o = t <= e;
  return t <= n || i <= n && o ? { done: 1, closable: o } : i <= n ? { done: 0, closable: o } : { done: Math.min(0.99, Math.max(0, (i - t) / (i - n))), closable: o };
}
const Ht = " ", ht = 4, ua = 44, lt = 6, at = 180, dt = lt + at, ye = 10, oo = dt + 10, ze = 14, En = 14, pa = 3, so = 14, fa = 7;
function ma(i, t, e) {
  if (t === "temperature") {
    const o = e ? ["climate", "heating"] : ["heating", "climate"];
    return i.windows ? [...o, "windows"] : o;
  }
  const n = [];
  return i.ventilation && n.push("ventilation"), i.windows && n.push("windows"), n;
}
const ao = (i) => i === 0 ? dt : oo + i * ze, ga = (i = 0) => ao(Math.max(i, pa)) + so + fa, si = 12, va = [0, 0.24, 0.44, 0.68], ba = "history-under-temperature", $a = "history-plot", ya = "history-curve", ro = {
  schedule: v.plan,
  manual: v.warning,
  off: v.closed
}, wa = {
  schedule: "color-mix(in srgb, var(--kd-label) 60%, var(--kd-closed))",
  manual: v.warning,
  off: v.closed
}, Z = (i) => `fill: ${i}`, J = (i) => `stroke: ${i}`;
function ai(i, t, e) {
  return to(t, i, e);
}
function we(i) {
  if (i === void 0)
    return;
  const t = Number.parseFloat(i);
  return Number.isFinite(t) ? t : void 0;
}
const Ri = 0.05;
function xa(i, t) {
  const e = i.filter((r) => Number.isFinite(r));
  let n = 19, o = 23;
  if (e.length > 0) {
    if (n = Math.min(...e), o = Math.max(...e), o - n < t) {
      const l = (n + o) / 2;
      n = l - t / 2, o = l + t / 2;
    }
    const r = (o - n) * Ri;
    n -= r, o += r;
  }
  const s = o - n, a = s <= 3 ? 0.5 : s <= 6 ? 1 : s <= 12 ? 2 : 5;
  return { min: n, max: o, step: a };
}
function ka(i, t, e) {
  const n = [], o = e / 1e3;
  for (let s = Math.ceil(i / e - o) * e; s <= t + o; s += e)
    n.push(Math.round(s * 100) / 100);
  return n;
}
function _a(i, t, e, n, o) {
  const s = (E) => E ? i[E] : void 0, { startMs: a, endMs: r } = e, l = s(t.heating?.overlay), d = s(t.heating?.climate), h = be(ve(s(t.temperature), a, r, !0)), c = be(ve(s(t.humidity), a, r, !0)), m = Ft(
    [l, d, s(t.heating?.target)],
    a,
    r,
    ([E, C, j]) => ai(E, C, we(j))
  ), b = Ft(
    [l, d, s(t.heating?.intensity), s(t.heating?.target)],
    a,
    r,
    ([E, C, j, R]) => {
      const K = ai(E, C, we(R)), Y = Gn(we(j), t.thresholds);
      return K === void 0 || K === "off" || Y === 0 ? void 0 : String(Y);
    }
  ), f = Ft(
    [l, d, s(t.heating?.target)],
    a,
    r,
    ([E, C, j]) => {
      const R = we(j), K = ai(E, C, R);
      if (!(R === void 0 || R <= Qn))
        return K === "schedule" || K === "manual" ? String(R) : void 0;
    }
  ), _ = t.windows.length > 0 ? Ft(
    t.windows.map((E) => s(E.entity)),
    a,
    r,
    (E) => E.some((C) => C?.toLowerCase() === "on") ? "open" : void 0
  ) : void 0, w = o ? Ft([s(o)], a, r, ([E]) => E?.toLowerCase() === "on" ? "on" : void 0) : void 0, $ = be(ve(s(t.carbon_dioxide), a, r, !0)), S = be(ve(s(t.pm25), a, r)), L = Ft([s(t.air_conditioner)], a, r, ([E]) => {
    const C = Ls(E);
    return C === "unknown" ? void 0 : C;
  }), A = h.map((E) => E.v), { min: T, max: M, step: k } = xa(
    A.length > 0 ? A : f.map((E) => Number(E.value)),
    n.min_temperature_span
  ), I = c.map((E) => E.v);
  return {
    range: e,
    temperature: h,
    humidity: c,
    heating: m,
    intensity: b,
    target: f,
    climate: L,
    windows: _,
    co2: $,
    pm25: S,
    ventilation: w,
    limits: {
      co2: { warning: t.thresholds.co2_warning, critical: t.thresholds.co2_critical },
      pm25: { warning: t.thresholds.pm25_warning, critical: t.thresholds.pm25_critical }
    },
    comfort: {
      winter: { min: t.thresholds.winter_min, max: t.thresholds.winter_max },
      summer: { min: t.thresholds.summer_min, max: t.thresholds.summer_max }
    },
    tempMin: T,
    tempMax: M,
    tempStep: k,
    humidityMin: I.length > 0 ? Math.min(...I) : void 0,
    humidityMax: I.length > 0 ? Math.max(...I) : void 0
  };
}
function ri(i, t = "temperature") {
  return t === "co2" ? i.co2.length > 0 : t === "pm25" ? i.pm25.length > 0 : i.temperature.length > 0 || i.humidity.length > 0 || i.heating.length > 0;
}
function Sa(i, t) {
  const e = i.filter((l) => Number.isFinite(l)), n = 400, o = t === "pm25" ? 0 : Math.min(n, e.length > 0 ? Math.floor(Math.min(...e) / 100) * 100 : n), s = t === "co2" ? 400 : 10, a = e.length > 0 ? Math.max(...e) : o + s, r = Math.max(a, o + s);
  return { min: o, max: r + (r - o) * Ri };
}
function Ma(i, t, e, n) {
  const o = e === "co2" ? [50, 100, 200, 250, 500, 1e3, 2e3] : [1, 2, 5, 10, 20, 50, 100], s = (t - i) / Math.max(2, n), a = o.find((l) => l >= s * 0.8) ?? o[o.length - 1], r = [];
  for (let l = Math.ceil(i / a - 1e-9) * a; l <= t + 1e-9; l += a)
    r.push(l);
  return r;
}
function Tt(i) {
  return i - ht - ua;
}
function Ta(i, t, e) {
  return ht + (i - t.startMs) / (t.endMs - t.startMs) * Tt(e);
}
function Ca(i, t, e) {
  const n = Math.min(1, Math.max(0, (i - ht) / Tt(t)));
  return e.startMs + n * (e.endMs - e.startMs);
}
function le(i, t) {
  let e;
  for (const n of i) {
    if (n.t > t)
      break;
    e = n.v;
  }
  return e;
}
function xe(i, t, e) {
  return i.find(
    (n) => n.start <= t && (t < n.end || t === e && n.end === e)
  )?.value;
}
const On = [1, 2, 3, 4, 6, 12, 24, 48, 72, 120, 168];
function Fi(i) {
  const t = (i.endMs - i.startMs) / zt;
  let e = On[0], n = 1 / 0;
  for (const o of On) {
    const s = t / o, r = (s < 6 ? 6 - s : s > 10 ? s - 10 : 0) * 100 + Math.abs(s - 8) - o / 1e6;
    r < n && (n = r, e = o);
  }
  return e;
}
function Aa(i) {
  const t = Fi(i), e = [], n = new Date(i.startMs);
  if (n.setMinutes(0, 0, 0), t >= 24)
    for (n.setHours(0); n.getTime() < i.startMs; )
      n.setDate(n.getDate() + 1);
  else
    n.setHours(Math.ceil(n.getHours() / t) * t);
  for (; n.getTime() <= i.endMs; )
    n.getTime() >= i.startMs && e.push(n.getTime()), t >= 24 ? n.setDate(n.getDate() + t / 24) : n.setHours(n.getHours() + t);
  return e;
}
function Ea(i, t) {
  return { x: Math.max(i, t + 9), anchor: "middle" };
}
function Oa(i) {
  return i === "off" ? ro.off : Li[i] ?? v.off;
}
function Pa(i, t, e) {
  const n = new Date(i).getHours() === 0;
  return Fi(t) >= 24 || n && t.endMs - t.startMs > 36 * zt ? e.day(i) : e.hour(i).replace(/^(\d{1,2}):00$/, "$1");
}
function lo(i, t, e) {
  const { t: n } = e;
  if (t === void 0)
    return n.chart.now;
  const o = (r) => {
    const l = new Date(r);
    return l.setHours(12, 0, 0, 0), l.getTime();
  }, s = Math.round((o(i.range.endMs) - o(t)) / (24 * zt));
  return `${s === 0 ? "" : s === 1 ? `${n.chart.yesterday} ` : `${e.day(t)} `}${e.time(t)}`;
}
function ho(i, t) {
  return i === void 0 ? v.label : i >= t.critical ? v.alertOnPopup : i >= t.warning ? v.warning : v.white;
}
function za(i, t, e) {
  const { t: n } = e, o = t ?? i.range.endMs, s = le(i.temperature, o), a = le(i.humidity, o), r = xe(i.heating, o, i.range.endMs), l = Number(xe(i.intensity, o, i.range.endMs) ?? 0), d = xe(i.target, o, i.range.endMs), h = xe(i.climate, o, i.range.endMs), c = Mt(s, a), m = lo(i, t, e), b = r === void 0 ? "––" : `${n.heatingMode[r]}${r !== "off" && d !== void 0 ? ` · ${e.half(Number(d))} °C` : ""}`, f = h ? n.climateMode[h] : "––", _ = h ? Li[h] : v.off;
  return u`
    <div class="readout" aria-live="polite">
      <div class="readout-main">
        <span class="readout-values">
          <span class="readout-temp"
            >${s === void 0 ? "––" : u`${e.one(s)}<span class="readout-unit">${Ht}°C</span>`}</span
          >
          ${a === void 0 ? p : u`<span class="readout-hum"
                ><span class="readout-swatch" aria-hidden="true"></span><span class="sr-only">${n.required.humidity} </span>${e.percent(Math.round(a))}${c === void 0 ? p : u`<span class="readout-abs">${Ht}·${Ht}${e.one(c)}${Ht}g/m³</span>`}</span
              >`}
        </span>
        <span class="readout-time">${m}</span>
      </div>
      <div class="readout-systems">
        <span class="readout-system" style=${`color: ${r === "off" ? v.off : r ? ro[r] : v.label}`}>
          <span class="readout-icon">${Oe(r && r !== "off" ? l : 0, r === void 0)}</span>
          ${n.system.heating} ${se(b)}
        </span>
        <span class="readout-system" style=${`color: ${_}`}>
          <span class="readout-icon">${Pe(h ?? "off", _, h === void 0)}</span>
          ${n.system.climate} ${f}
        </span>
      </div>
    </div>
  `;
}
function La(i, t, e, n, o) {
  const s = e ?? i.range.endMs, a = e === void 0 && o !== void 0, r = a ? o.value : le(i[t], s), l = t === "co2" && i.pm25.length > 0 ? a && o.secondary ? o.secondary.value : le(i.pm25, s) : void 0, d = a && o.secondary?.stale === !0, h = i.limits[t], c = t === "co2" ? "ppm" : "µg/m³";
  return u`
    <div class="readout single" aria-live="polite">
      <div class="readout-main">
        <span class="readout-values">
          <span class="readout-temp" style=${`color: ${a && o.stale ? v.label : ho(r, h)}`}
            >${r === void 0 ? "––" : u`${n.whole(r)}<span class="readout-unit">${Ht}${c}</span>`}</span
          >
          ${t === "co2" && i.pm25.length > 0 ? u`<span class="readout-hum pm25" style=${d ? `color: ${v.label}` : p}
                ><span class="readout-swatch" aria-hidden="true"></span><span class="sr-only">PM2.5 </span>${l === void 0 ? "––" : u`${n.whole(l)}${Ht}µg/m³`}</span
              >` : p}
        </span>
        <span class="readout-time">${lo(i, e, n)}</span>
      </div>
    </div>
  `;
}
function Na(i, t, e, n, o, s = !1, a) {
  const { range: r } = i, l = t === "temperature" ? void 0 : t, d = (g) => Ta(g, r, e), h = l ? i[l] : i.temperature, c = l ? i.limits[l] : void 0, m = l ? Sa(h.map((g) => g.v), l) : { min: i.tempMin, max: i.tempMax }, b = h.length > 0 ? Math.max(...h.map((g) => g.v)) : -1 / 0, f = (g) => dt - (g - m.min) / (m.max - m.min) * at, _ = (i.humidityMin ?? 0) - 3, w = Math.max((i.humidityMax ?? 100) + 3, _ + 12), $ = (g) => dt - (g - _) / (w - _) * at, S = ht + Tt(e), L = l ? "-air" : "", A = `${ba}${L}`, T = `${$a}${L}`, M = `${ya}${L}`, k = `history-ventilation${L}`, I = (g, O) => g.map((z, H) => `${H === 0 ? "M" : "L"}${d(z.t).toFixed(1)} ${O(z.v).toFixed(1)}`).join(" "), E = I(h, f), C = h[0], j = h[h.length - 1], R = C && j ? `${E} L${d(j.t).toFixed(1)} ${dt} L${d(C.t).toFixed(1)} ${dt} Z` : "";
  let K = "", Y = "";
  l || i.target.forEach((g, O) => {
    const z = f(Number(g.value)).toFixed(1), H = i.target[O - 1], X = i.target[O + 1], Yt = H !== void 0 && H.end === g.start;
    K += Yt ? ` L${d(g.start).toFixed(1)} ${z}` : ` M${d(g.start).toFixed(1)} ${z}`, K += ` L${d(g.end).toFixed(1)} ${z}`, Y += Yt ? ` L${d(g.start).toFixed(1)} ${z}` : ` M${d(g.start).toFixed(1)} ${dt} L${d(g.start).toFixed(1)} ${z}`, Y += ` L${d(g.end).toFixed(1)} ${z}`, (!X || X.start !== g.end) && (Y += ` L${d(g.end).toFixed(1)} ${dt} Z`);
  });
  const yt = Tt(e) / Math.max(1, (r.endMs - r.startMs) / zt / Fi(r)), Nt = Math.max(2, Math.round(at / yt)), F = (m.max - m.min) / Nt, wt = [0.5, 1, 2, 5, 10].find((g) => g >= F * 0.8) ?? 10, xt = l ? Ma(m.min, m.max, l, Nt) : ka(m.min, m.max, wt), Yi = (g) => l ? o.whole(g) : `${o.tick(g)}°`, he = c ? [
    { value: c.warning, color: v.warning },
    { value: c.critical, color: v.alertOnPopup }
  ].filter((g) => g.value > m.min && g.value <= b) : [], ce = (g) => Math.min(1, Math.max(0, (f(g) - lt) / at)), Rt = [];
  if (c && he.length > 0) {
    const g = he.some((H) => H.value === c.critical), O = ce(c.critical), z = ce(c.warning);
    g && Rt.push([0, v.alertOnPopup], [O, v.alertOnPopup]), Rt.push([g ? O : 0, v.warning], [z, v.warning], [z, v.white], [1, v.white]);
  }
  const ue = s ? i.comfort.summer : i.comfort.winter;
  if (!l) {
    const g = ce(ue.max), O = ce(ue.min);
    Rt.push([0, v.warning], [g, v.warning], [g, v.white], [O, v.white], [O, v.sky], [1, v.sky]);
  }
  const uo = (g) => c ? ho(g, c) : g > ue.max ? v.warning : g < ue.min ? v.sky : v.white, Gi = (g, O, z) => g.map((H) => {
    const X = d(H.start);
    return x`<rect x=${X.toFixed(1)} y=${O} width=${Math.max(d(H.end) - X, 0.8).toFixed(1)}
        height=${ye} rx="2" style=${Z(z(H.value))}></rect>`;
  }), Ke = ma(i, t, s), Ye = ao(Ke.length), po = Ye + so, Xi = ga(Ke.length), fo = (g) => g === "heating" ? x`${io(3, !1)}` : g === "climate" ? x`<g style=${J(v.off)}>${mi("off")}</g>` : g === "ventilation" ? x`<g style=${J(v.fresh)}>${mi("fan")}</g>` : x`<g style=${J("var(--kd-sky)")}>${no()}</g>`, Zi = (g, O, z, H, X) => g.map((Yt) => {
    const en = d(Yt.start);
    return x`<rect class=${H} x=${en.toFixed(1)} y=${O} width=${Math.max(d(Yt.end) - en, X).toFixed(1)}
        height=${ye} rx="2" style=${Z(z)}></rect>`;
  }), mo = (g, O) => g === "heating" ? x`${Gi(i.heating, O, (z) => wa[z] ?? v.off)}` : g === "climate" ? x`${Gi(i.climate, O, (z) => Oa(z))}` : g === "ventilation" ? x`${Zi(i.ventilation ?? [], O, v.fresh, "ventilation-on", 1.5)}` : x`${Zi(i.windows ?? [], O, "var(--kd-sky)", "window-open", 1.5)}`, pe = n === void 0 ? void 0 : d(n), Ge = n === void 0 ? void 0 : le(h, n), go = (g, O, z, H) => (g ?? []).map(
    (X) => x`<rect class=${z} x=${d(X.start).toFixed(1)} y=${lt}
        width=${Math.max(d(X.end) - d(X.start), 2).toFixed(1)} height=${at}
        style=${`${Z(O)}; opacity: var(${H})`}></rect>`
  ), Ji = (g) => uo(g), vo = Math.max(...i.pm25.map((g) => g.v), 0), bo = Math.max(vo * (1 + Ri), i.limits.pm25.critical), $o = (g) => dt - g / bo * at, Qi = l === "co2" && i.pm25.length > 0 ? I(i.pm25, $o) : "", yo = (g) => [...g].reduce((O, z) => O + (/\d/.test(z) ? 6.7 : 3.6), 0), Kt = Aa(r).map((g) => {
    const O = Pa(g, r, o), z = Ea(d(g), ht), H = yo(O), X = z.x - H / 2;
    return { x: d(g), text: O, anchored: z, left: X, right: X + H, show: !1 };
  });
  let tn = 1 / 0;
  for (let g = Kt.length - 1; g >= 0; g--)
    Kt[g].right <= tn + 2 && (Kt[g].show = !0, tn = Kt[g].left);
  return u`
    ${l ? La(i, l, n, o, a) : za(i, n, o)}
    <svg
      class="chart"
      viewBox="0 0 ${e} ${Xi}"
      width=${e}
      height=${Xi}
      aria-hidden="true"
    >
      <defs>
        <clipPath id=${A}><path d=${R}></path></clipPath>
        <clipPath id=${T}>
          <rect x=${ht} y=${lt} width=${Tt(e)} height=${at} rx="8"></rect>
        </clipPath>
        ${l ? (
    // The ventilation mode is a hatched green band, the open window a plain blue one: they overlap and must be told apart
    // (uživatel 14. 11. 2026: „šrafu vetraci rezim trochu vice rozlisit“).
    x`<pattern id=${k} patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(45)">
              <rect width="7" height="7" style=${`${Z(v.fresh)}; opacity: var(--kd-band-ventilation)`}></rect>
              <line x1="0" y1="0" x2="0" y2="7" style=${`${J(v.fresh)}; opacity: var(--kd-hatch-ventilation)`} stroke-width="2.5"></line>
            </pattern>`
  ) : p}
        ${Rt.length > 0 ? x`<linearGradient id=${M} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1=${lt} y2=${dt}>
              ${Rt.map(
    ([g, O]) => x`<stop offset=${`${(g * 100).toFixed(2)}%`} style=${`stop-color: ${O}`}></stop>`
  )}
            </linearGradient>` : p}
      </defs>
      <rect x=${ht} y=${lt} width=${Tt(e)} height=${at} rx="8" style=${Z("var(--kd-fill)")}></rect>
      <g clip-path=${`url(#${T})`}>
        ${Y ? x`<path class="target-area" d=${Y} style=${`${Z(v.plan)}; opacity: var(--kd-target-area)`}></path>` : p}
        ${go(i.windows, "var(--kd-sky)", "window-band", "--kd-band-window")}
        ${l ? (i.ventilation ?? []).map(
    (g) => x`<rect class="ventilation-band" x=${d(g.start).toFixed(1)} y=${lt}
                width=${Math.max(d(g.end) - d(g.start), 2).toFixed(1)} height=${at} fill=${`url(#${k})`}></rect>`
  ) : p}
      </g>
      ${xt.map((g) => {
    const O = f(g), z = he.some((H) => Math.abs(f(H.value) - O) < 14);
    return x`<line x1=${ht} x2=${S} y1=${O.toFixed(1)} y2=${O.toFixed(1)}
            style=${J("var(--kd-grid)")} stroke-width="1"></line>
          ${z ? p : x`<text x=${S + 6} y=${(O + 4).toFixed(1)} style=${Z(v.label)} font-size=${si}>${Yi(g)}</text>`}`;
  })}
      ${he.map(
    (g) => x`<line class="limit-line" x1=${ht} x2=${S} y1=${f(g.value).toFixed(1)} y2=${f(g.value).toFixed(1)}
            style=${J(g.color)} stroke-width="1" stroke-dasharray="4 3" opacity="0.8"></line>
          <text class="limit-label" x=${S + 6} y=${(f(g.value) + 4).toFixed(1)} style=${Z(g.color)} font-size=${si}
            font-weight="600">${Yi(g.value)}</text>`
  )}
      <g clip-path=${`url(#${T})`}>
        ${R && l ? x`<path d=${R} style=${Z("var(--kd-area)")}></path>` : p}
      </g>
      ${l ? p : x`<g clip-path=${`url(#${A})`}>
        ${i.intensity.map(
    (g) => x`<rect x=${d(g.start).toFixed(1)} y=${lt}
            width=${Math.max(d(g.end) - d(g.start), 0.8).toFixed(1)} height=${at}
            style=${Z(v.warning)} opacity=${va[Number(g.value)] ?? 0}></rect>`
  )}
      </g>`}
      ${Qi ? x`<path class="pm25-line" d=${Qi} fill="none" style=${J(v.pm25)}
            stroke-width="1.5" stroke-linejoin="round" opacity="0.75" clip-path=${`url(#${T})`}></path>` : p}
      ${!l && i.humidity.length > 0 ? x`<path class="humidity-line" d=${I(i.humidity, $)} fill="none" style=${J(v.humidityLine)}
            stroke-width="1.5" stroke-linejoin="round" opacity="0.75" clip-path=${`url(#${T})`}></path>` : p}
      ${K ? x`<path class="target-line" d=${K} fill="none" style=${J(v.plan)} stroke-width="1"
            opacity="0.5" clip-path=${`url(#${T})`}></path>` : p}
      ${E ? x`<path class="temperature-curve" d=${E} fill="none"
            style=${J(Rt.length > 0 ? `url(#${M})` : v.white)} stroke-width="2.5"
            stroke-linejoin="round" stroke-linecap="round" clip-path=${`url(#${T})`}></path>` : p}
      ${j && n === void 0 ? x`<circle class="end-dot" cx=${d(j.t).toFixed(1)} cy=${f(j.v).toFixed(1)} r="4"
            style=${`${Z(Ji(j.v))}; ${J("var(--kd-sheet-bg)")}`} stroke-width="2"></circle>` : p}

      ${Ke.map((g, O) => {
    const z = oo + O * ze, H = z + (ze - ye) / 2;
    return x`<g class=${`strip-row ${g}`}>
          <rect x=${ht} y=${H} width=${Tt(e)} height=${ye} rx="2" style=${Z("var(--kd-fill)")}></rect>
          ${mo(g, H)}
          <g class="strip-icon" transform=${`translate(${S + 6} ${z + (ze - En) / 2}) scale(${En / 24})`} fill="none"
            stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${fo(g)}</g>
        </g>`;
  })}

      ${Kt.map(
    (g) => x`<line x1=${g.x.toFixed(1)} x2=${g.x.toFixed(1)} y1=${lt} y2=${Ye}
            style=${J("var(--kd-grid-soft)")} stroke-width="1"></line>
          ${g.show ? x`<text class="tick" x=${g.anchored.x.toFixed(1)} y=${po} style=${Z(v.label)} font-size=${si}
                text-anchor=${g.anchored.anchor}>${g.text}</text>` : p}`
  )}
      ${pe === void 0 ? p : x`<line x1=${pe.toFixed(1)} x2=${pe.toFixed(1)} y1=${lt} y2=${Ye}
              style=${J(v.white)} stroke-width="1" opacity="0.7"></line>
            ${Ge === void 0 ? p : x`<circle cx=${pe.toFixed(1)} cy=${f(Ge).toFixed(1)} r="4"
                  style=${`${Z(Ji(Ge))}; ${J("var(--kd-sheet-bg)")}`} stroke-width="2"></circle>`}`}
    </svg>
  `;
}
const Pn = zt / 4;
function De(i) {
  return (i?.locale?.language || i?.language || "").trim();
}
function Di(i) {
  const t = i.toLowerCase().split(/[-_]/)[0];
  return t === "cs" ? "cs" : t === "sv" ? "sv" : "en";
}
function Ra(i, t) {
  return i === "auto" ? Di(De(t)) : i;
}
function Fa() {
  return Di(document.documentElement.lang || navigator.language || "");
}
function ke(i) {
  const t = Math.max(0, Math.floor(Number.isFinite(i) ? i : 0));
  if (t < 1) return "< 1 min";
  if (t < 60) return `${t} min`;
  if (t < 1440) {
    const [o, s] = [Math.floor(t / 60), t % 60];
    return s === 0 ? `${o} h` : `${o} h ${s} min`;
  }
  const [e, n] = [Math.floor(t / 1440), Math.floor(t % 1440 / 60)];
  return n === 0 ? `${e} d` : `${e} d ${n} h`;
}
const zn = /* @__PURE__ */ new WeakMap(), Da = { cs: "cs-CZ", sv: "sv-SE", en: "en" }, ja = /* @__PURE__ */ new Set(["cs", "de", "fi", "fr", "sk", "sv"]), Ia = {
  comma_decimal: ["en-US", "en"],
  decimal_comma: ["de", "es", "it"],
  space_comma: ["fr", "sv", "cs"],
  quote_decimal: ["de-CH"]
};
function li(i, t) {
  const e = i?.locale?.[t];
  return typeof e == "string" && e !== "" ? e : "language";
}
function Ha(i, t, e) {
  const n = De(e).replace("_", "-"), o = n !== "" && Di(n) === t ? n : Da[t], s = li(e, "number_format"), a = li(e, "time_format"), r = li(e, "date_format"), l = [t, o, s, a, r].join("|");
  let d = zn.get(i);
  d || (d = /* @__PURE__ */ new Map(), zn.set(i, d));
  let h = d.get(l);
  return h || (h = Va(i[t], t, o, s, a, r), d.set(l, h)), h;
}
function Ua(i) {
  try {
    return new Intl.NumberFormat(i), i;
  } catch {
    return "en";
  }
}
function Ba(i, t) {
  if (i === "12")
    return !0;
  if (i === "24")
    return !1;
  const e = i === "system" ? void 0 : t;
  return (/* @__PURE__ */ new Date("January 1, 2023 22:00:00")).toLocaleString(e).includes("10");
}
function Va(i, t, e, n, o, s) {
  const a = Ua(e), r = n === "system" ? void 0 : n === "none" ? "en-US" : Ia[n] ?? a, l = n === "none" ? { useGrouping: !1 } : {}, d = new Intl.NumberFormat(r, { minimumFractionDigits: 1, maximumFractionDigits: 1, ...l }), h = new Intl.NumberFormat(r, { minimumFractionDigits: 2, maximumFractionDigits: 2, ...l }), c = new Intl.NumberFormat(r, { maximumFractionDigits: 1, ...l }), m = new Intl.NumberFormat(r, { maximumFractionDigits: 0, ...l }), b = Ba(o, a), f = b ? "h12" : "h23", _ = new Intl.DateTimeFormat(a, { hour: b ? "numeric" : "2-digit", minute: "2-digit", hourCycle: f }), w = new Intl.DateTimeFormat(a, b ? { hour: "numeric", hourCycle: f } : { hour: "2-digit", minute: "2-digit", hourCycle: f }), $ = s === "system" ? void 0 : a, S = new Intl.DateTimeFormat($, { day: "numeric", month: "numeric" }), L = (T) => {
    if (!["DMY", "MDY", "YMD"].includes(s))
      return S.format(T);
    const M = S.formatToParts(T), k = M.find((R) => R.type === "literal")?.value ?? "/", I = M[M.length - 1], E = I?.type === "literal" ? I.value : "", C = M.find((R) => R.type === "day")?.value ?? "", j = M.find((R) => R.type === "month")?.value ?? "";
    return s === "DMY" ? `${C}${k}${j}${E}` : `${j}${k}${C}${E}`;
  }, A = ja.has(a.toLowerCase().split("-")[0]) ? " " : "";
  return {
    language: t,
    locale: a,
    t: i,
    one: (T) => d.format(T),
    two: (T) => h.format(T),
    half: (T) => c.format(Math.round(T * 2) / 2),
    tick: (T) => c.format(T),
    whole: (T) => m.format(T),
    percent: (T) => `${T}${A}%`,
    time: (T) => _.format(T),
    hour: (T) => w.format(T),
    day: L
  };
}
const qa = `
  --hdk-page: #000000;
  --hdk-card: #1c1c1e;
  --hdk-el: #2c2c2e;
  --hdk-sep: rgb(84 84 88 / 65%);
  --hdk-text: #ffffff;
  --hdk-secondary: #98989f;
  --hdk-nodata: #8e8e93;
  --hdk-blue: #0a84ff;
  --hdk-primary: #0a6ed1;
  --hdk-button: rgb(118 118 128 / 24%);
  --hdk-pop-shadow: rgb(0 0 0 / 55%);
  --hdk-accent: var(--hdk-blue);
  --hdk-switch-off: rgb(120 120 128 / 36%);
  --hdk-track: var(--hdk-el);
  --hdk-track-compact: #3a3a3c;
  --hdk-bar: rgb(255 255 255 / 14%);
  --hdk-tick: rgb(255 255 255 / 28%);
  --hdk-seg-thumb: #636366;
  --hdk-seg-text: #ebebf5;
  --hdk-seg-selected: #ffffff;
  --hdk-bubble: #3a3a3c;
  --hdk-bubble-text: #ffffff;
  --hdk-tile: var(--hdk-card);
  --hdk-tile-text: var(--hdk-text);
  --hdk-tile-border: var(--hdk-sep);
  --hdk-tile-on: var(--hdk-primary);
  --hdk-tile-on-text: #ffffff;
  --hdk-tile-on-sub: #ffffff;
  --hdk-tile-on-border: transparent;
  --hdk-tile-mixed: #17395d;
  --hdk-tile-badge: rgb(255 255 255 / 16%);
  --hdk-sheet-bg: var(--hdk-card);
  --hdk-sheet-text: var(--hdk-text);
  --hdk-sheet-border: rgb(255 255 255 / 10%);
  --hdk-sheet-grabber: rgb(255 255 255 / 28%);
  --hdk-sheet-backdrop: 60%;
  --hdk-sheet-button: var(--hdk-button);
  --hdk-ring-track: rgb(118 118 128 / 24%);
  --hdk-ring-text: var(--hdk-text);
  --hdk-ring-sub: var(--hdk-secondary);
`, Wa = `
  --hdk-page: #f2f2f7;
  --hdk-card: #ffffff;
  --hdk-el: #f2f2f7;
  --hdk-sep: rgb(60 60 67 / 29%);
  --hdk-text: #000000;
  --hdk-secondary: #5f5f66;
  --hdk-nodata: #6e6e73;
  --hdk-blue: #0a6ed1;
  --hdk-button: rgb(118 118 128 / 12%);
  --hdk-pop-shadow: rgb(0 0 0 / 22%);
  --hdk-switch-off: rgb(120 120 128 / 32%);
  --hdk-track-compact: #e5e5ea;
  --hdk-bar: rgb(60 60 67 / 18%);
  --hdk-tick: rgb(60 60 67 / 30%);
  --hdk-seg-thumb: #ffffff;
  --hdk-seg-text: #000000;
  --hdk-seg-selected: #000000;
  --hdk-bubble: #1c1c1e;
  --hdk-tile-on: #d8e8f8;
  --hdk-tile-on-text: #000000;
  --hdk-tile-on-sub: #0a5cb0;
  --hdk-tile-on-border: #0a6ed1;
  --hdk-tile-mixed: #e6eff9;
  --hdk-tile-badge: rgb(60 60 67 / 14%);
  --hdk-sheet-border: rgb(0 0 0 / 8%);
  --hdk-sheet-grabber: rgb(60 60 67 / 30%);
  --hdk-sheet-backdrop: 35%;
`;
function Ka(i) {
  const t = It(`${i}-sheet`), e = It(`${i}-climate`);
  return ot`
    :host {
      ${It(qa)}
    }
    :host(:where([data-light])) {
      ${It(Wa)}
    }
    ${t},
    ${e} {
      --hdk-tile: var(--hdk-el);
    }
    ${e} {
      --hdk-accent: var(--hdk-blue);
    }
  `;
}
class Ya {
  constructor(t, e = () => {
  }) {
    this.host = t, this.changed = e, this.prefersDark = !0, this.onChange = (n) => {
      this.prefersDark = n.matches, this.changed();
    };
  }
  connect() {
    this.query = typeof window.matchMedia == "function" ? window.matchMedia("(prefers-color-scheme: dark)") : void 0, this.prefersDark = this.query?.matches ?? !0, this.query?.addEventListener?.("change", this.onChange);
  }
  disconnect() {
    this.query?.removeEventListener?.("change", this.onChange), this.query = void 0;
  }
  /** True in the light mode. */
  light(t) {
    const e = t?.themes?.darkMode;
    return !(typeof e == "boolean" ? e : this.prefersDark);
  }
  /** Sets `data-light` on the card; returns the light mode. */
  apply(t) {
    const e = this.light(t);
    return this.host.toggleAttribute("data-light", e), e;
  }
}
class Ga {
  /** `changed` is called whenever a control starts or stops pulsing (the card re-renders). */
  constructor(t, e = 5e3) {
    this.changed = t, this.stallMs = e, this.watches = /* @__PURE__ */ new Map();
  }
  has(t) {
    return this.watches.has(t);
  }
  /** The command was sent. A state that is already there pulses not at all. */
  start(t, e, n) {
    if (this.stop(t, !1), e && n.done(e)) {
      this.changed();
      return;
    }
    const o = { ...n, signature: Ln(e, n.entities) };
    this.watches.set(t, o), this.arm(t, o), this.changed();
  }
  /** The call failed, or the card goes away. */
  stop(t, e = !0) {
    const n = this.watches.get(t);
    n && (clearTimeout(n.timer), this.watches.delete(t), e && this.changed());
  }
  /** On every update of Home Assistant: arrived ones stop, moving ones get the full stall time again. */
  check(t) {
    if (t)
      for (const [e, n] of [...this.watches]) {
        if (n.done(t)) {
          this.stop(e);
          continue;
        }
        const o = Ln(t, n.entities);
        o !== n.signature && (n.signature = o, this.arm(e, n));
      }
  }
  clear() {
    for (const t of [...this.watches.keys()]) this.stop(t, !1);
  }
  arm(t, e) {
    clearTimeout(e.timer), e.timer = setTimeout(() => this.stop(t), e.stallMs ?? this.stallMs);
  }
}
function Ln(i, t) {
  return t.map((e) => {
    const n = i?.states[e];
    return n ? `${n.state}|${JSON.stringify(n.attributes)}` : "";
  }).join("§");
}
const Xa = 168 * 36e5;
function Za(i) {
  let t;
  for (const e of i ?? []) {
    const n = e.s ?? e.state, o = Ni(e.lu ?? e.last_updated);
    n === void 0 || o === void 0 || n === "unavailable" || n === "unknown" || n === "" || (t === void 0 || t.state !== n) && (t = { state: n, start: o });
  }
  return t;
}
class Ja {
  constructor(t, e = Date.now) {
    this.onChange = t, this.now = e, this.known = /* @__PURE__ */ new Map(), this.wanted = /* @__PURE__ */ new Map(), this.pending = /* @__PURE__ */ new Map(), this.scheduled = !1;
  }
  /** The moment (ms) the entity got its current state; undefined when the entity is missing or has no time. */
  of(t, e) {
    const n = yn(t, e);
    if (!t || !e || !n) return;
    const o = Ni(n.last_changed), s = `${n.state}|${n.last_changed ?? ""}`, a = this.known.get(e);
    return a?.key === s ? a.start === void 0 ? o : Math.min(a.start, o ?? a.start) : (this.hass = t, this.wanted.get(e) !== s && this.pending.get(e) !== s && (this.wanted.set(e, s), this.schedule()), o);
  }
  schedule() {
    this.scheduled || (this.scheduled = !0, Promise.resolve().then(() => this.flush()));
  }
  async flush() {
    this.scheduled = !1;
    const t = this.hass, e = new Map(this.wanted);
    if (this.wanted.clear(), !t || !e.size) return;
    for (const [s, a] of e) this.pending.set(s, a);
    const n = this.now();
    let o;
    try {
      o = await eo(t, [...e.keys()], n - Xa, n);
    } catch {
      o = void 0;
    }
    for (const [s, a] of e) {
      if (this.pending.get(s) === a && this.pending.delete(s), this.wanted.has(s)) continue;
      const r = Za(o?.[s]), l = yn(this.hass, s)?.state;
      this.known.set(s, { key: a, start: r && r.state === l ? r.start : void 0 });
    }
    this.onChange();
  }
}
const _e = (i) => typeof i == "number" && Number.isFinite(i) ? i : void 0;
function Qa(i) {
  return Array.isArray(i) ? i.flatMap((t) => {
    const e = Date.parse(String(t?.datetime ?? ""));
    return Number.isFinite(e) ? [{ time: e, temperature: _e(t.temperature), low: _e(t.templow), rain: _e(t.precipitation), probability: _e(t.precipitation_probability) }] : [];
  }) : [];
}
async function tr(i, t) {
  const e = async (s) => {
    try {
      const a = await i.callWS({
        type: "call_service",
        domain: "weather",
        service: "get_forecasts",
        service_data: { type: s },
        target: { entity_id: t },
        return_response: !0
      });
      return Qa(a?.response?.[t]?.forecast);
    } catch {
      return [];
    }
  }, [n, o] = await Promise.all([e("daily"), e("hourly")]);
  return { daily: n, hourly: o };
}
function er(i, t) {
  const e = new Date(t).toDateString();
  return i?.daily.find((n) => new Date(n.time).toDateString() === e) ?? i?.daily[0];
}
function ir(i, t) {
  return (i?.hourly ?? []).filter((e) => e.time > t - 36e5 && e.time <= t + 24 * 36e5 && e.temperature !== void 0);
}
const gt = 4, nr = 44, Se = 6, Zt = 120, Nn = 12, Me = (i) => `fill: ${i}`, di = (i) => `stroke: ${i}`;
function or(i, t, e) {
  if (i.length < 2) return p;
  const { t: n } = e, o = i[0].time, s = i[i.length - 1].time, a = t - gt - nr, r = (M) => gt + (M - o) / (s - o) * a, l = i.map((M) => M.temperature), d = Math.max(...l) - Math.min(...l), h = d <= 4 ? 1 : d <= 10 ? 2 : 5, c = Math.floor(Math.min(...l) / h) * h, m = Math.max(Math.ceil(Math.max(...l) / h) * h, c + h), b = (M) => Se + Zt - (M - c) / (m - c) * Zt, f = i.map((M, k) => `${k === 0 ? "M" : "L"}${r(M.time).toFixed(1)} ${b(M.temperature).toFixed(1)}`).join(" "), _ = [];
  for (let M = c; M <= m + 1e-9; M += h) _.push(M);
  const w = i.filter((M) => new Date(M.time).getHours() % 3 === 0 && r(M.time) > gt + 8 && r(M.time) < gt + a - 8), $ = i.map((M) => M.rain ?? 0), S = Math.max(...$), L = Math.max(2, a / (i.length - 1) - 2), A = (M) => M / Math.max(S, 1) * Zt * 0.4, T = Se + Zt;
  return u`<div class="forecast">
    <div class="forecast-head">
      <span>${n.outside.next24}</span>
      <span class="forecast-rain">${S > 0 ? n.outside.rainMost(`${e.one(S)} mm/h`) : n.outside.noRain}</span>
    </div>
    <svg class="forecast-chart" viewBox="0 0 ${t} ${T + 20}" width=${t} height=${T + 20} role="img" aria-label=${n.outside.next24}>
      <rect x=${gt} y=${Se} width=${a} height=${Zt} rx="8" style=${Me("var(--kd-fill)")}></rect>
      ${_.map(
    (M) => x`<line x1=${gt} x2=${gt + a} y1=${b(M).toFixed(1)} y2=${b(M).toFixed(1)} style=${di("var(--kd-grid)")} stroke-width="1"></line>
          <text x=${gt + a + 6} y=${(b(M) + 4).toFixed(1)} style=${Me(v.label)} font-size=${Nn}>${e.tick(M)}°</text>`
  )}
      ${w.map(
    (M) => x`<line x1=${r(M.time).toFixed(1)} x2=${r(M.time).toFixed(1)} y1=${Se} y2=${T} style=${di("var(--kd-grid-soft)")} stroke-width="1"></line>
          <text class="tick" x=${r(M.time).toFixed(1)} y=${T + 15} text-anchor="middle" style=${Me(v.label)} font-size=${Nn}>${e.hour(M.time).replace(/^(\d{1,2}):00$/, "$1")}</text>`
  )}
      ${i.map(
    (M) => (M.rain ?? 0) > 0 ? x`<rect class="forecast-bar" x=${(r(M.time) - L / 2).toFixed(1)} y=${(T - A(M.rain)).toFixed(1)} width=${L.toFixed(1)}
              height=${A(M.rain).toFixed(1)} rx="1.5" style=${`${Me(v.sky)}; opacity: 0.55`}></rect>` : p
  )}
      <path class="forecast-line" d=${f} fill="none" style=${di(v.white)} stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"></path>
    </svg>
  </div>`;
}
const _t = (i, t, e, n) => i === 1 ? t : i >= 2 && i <= 4 ? e : n, sr = {
  /** Card picker of Home Assistant. */
  cardDescription: "Přehled teploty, kvality vzduchu, vytápění a žaluzií v místnostech.",
  // Room status (Stavový systém, Chybějící data)
  status: {
    polluted: "Znečištěný vzduch",
    veryStuffy: "Silně vydýchaný vzduch",
    stuffy: "Vydýchaný vzduch",
    humid: "Vlhko",
    dry: "Sucho",
    warm: "Teplo",
    cold: "Chladno",
    comfortable: "Příjemné"
  },
  /** The first missing value, named in "Bez dat · …". */
  required: { temperature: "teplota", humidity: "vlhkost", co2: "CO₂", pm25: "PM2.5", houseMode: "režim domu" },
  noData: (i, t) => `Bez dat · ${i}${t === void 0 ? "" : ` (před ${t})`}`,
  /** A stale value: tooltip, and lower-case at the end of its spoken text ("45 min", "2 h"). */
  lastSeen: (i) => `Naposledy před ${i}`,
  // Header (Dashboard Domov)
  /** The tile "Venku" at the top of the card and its popup (CURRENT_SPEC.md, Sjednocení s Energií a Domem, Horní řádek). */
  outside: {
    next24: "Příštích 24 hodin",
    rainMost: (i) => `srážky nejvíc ${i}`,
    noRain: "bez srážek",
    title: "Venku",
    temperature: "Teplota",
    weather: "Počasí",
    humidity: "Vlhkost",
    today: "Dnes",
    rain: "Déšť",
    air: "Vzduch venku",
    illuminance: "Osvětlení",
    spoken: "Otevře počasí venku."
  },
  /** The states of a weather entity of Home Assistant in words. */
  weatherState: { "clear-night": "Jasno", cloudy: "Zataženo", exceptional: "Mimořádné", fog: "Mlha", hail: "Kroupy", lightning: "Bouřka", "lightning-rainy": "Bouřka s deštěm", partlycloudy: "Polojasno", pouring: "Lijavec", rainy: "Déšť", snowy: "Sněžení", "snowy-rainy": "Déšť se sněhem", sunny: "Slunečno", windy: "Větrno", "windy-variant": "Větrno, oblačno" },
  airLevel: { good: "dobrý", moderate: "zhoršený", poor: "špatný" },
  summary: "Souhrn domu",
  // Room card: temperature, humidity, link (Room Card)
  temperatureLabel: (i, t, e, n) => `${i}: teplota ${t === void 0 ? "neznámá" : `${t} °C`}${e}, historie místnosti za ${n}`,
  humidityLabel: (i, t, e) => `${i}: vlhkost ${t ?? "neznámá"}${e}, detail a historie`,
  /** Temperature trend button: "Ložnice: teplota za 2 hodiny stoupá, historie místnosti za 24 hodin". */
  temperatureTrendLabel: (i, t, e, n) => `${i}: teplota za ${t}${e ? ` ${e}` : ""}, historie místnosti za ${n}`,
  // CO₂ and PM2.5
  /** "CO₂ 656 ppm, za 2 hodiny stoupá, naposledy před 2 h". */
  airSensor: (i, t, e, n) => `${i} ${t ?? "neznámé"}${e ? `, ${e}` : ""}${n}`,
  airDescription: (i, t, e) => `${i}: kvalita vzduchu, ${t || "bez čidla"}. Otevře graf za ${e}.`,
  /** A value that is not known, for screen readers ("––" on screen). */
  unknownValue: "neznámé",
  trend: { rising: "stoupá", falling: "klesá", stable: "stabilní" },
  /** Direction of a micro trend over its period: "za 2 hodiny stoupá". */
  trendOver: (i, t) => `za ${t} ${i}`,
  // Topení and Klimatizace (Ovládání Topení a Klimatizace)
  system: { heating: "Topení", climate: "Klimatizace" },
  heatingMode: { schedule: "Plán", manual: "Ručně", off: "Vypnuto", boost: "Boost" },
  climateMode: {
    off: "Vypnuto",
    cool: "Chlazení",
    wind_free: "WindFree",
    dry: "Sušení",
    fan: "Větrání",
    heat: "Topení",
    auto: "Auto",
    unknown: "––"
  },
  /** A system row without data, for screen readers. */
  unknownState: "neznámý stav",
  /** "Ložnice: Topení Plán 21 °C, Klimatizace Vypnuto. Otevře ovládání Topení." */
  hvacDescription: (i, t, e) => `${i}: ${t}.${e ? ` Otevře ovládání ${e === "heating" ? "Topení" : "Klimatizace"}.` : ""}`,
  // Window (Vizuální pravidla)
  window: {
    open: "Otevřeno",
    /** Two or more windows of the room are open. */
    openCount: (i) => `Otevřena ${i}`,
    closed: "Zavřeno",
    /** Name in the "Okna" popup of a window without `name` in the YAML. */
    defaultName: (i) => `Okno ${i}`,
    spokenSingle: (i, t) => i === "unknown" ? "okno neznámé" : `okno ${i === "open" ? "otevřené" : "zavřené"}${t === void 0 ? "" : `, otevřené ${t}`}`,
    spokenOneOpen: (i, t) => `okno ${i} otevřené${t === void 0 ? "" : ` ${t}`}`,
    spokenManyOpen: (i, t) => `otevřená okna ${i}${t === void 0 ? "" : `, nejdéle ${t}`}`,
    spokenAllClosed: "všechna okna zavřená",
    spokenUnknown: "stav oken neznámý",
    conflict: { heating: "otevřené okno při topení", cooling: "otevřené okno při chlazení" },
    description: (i, t, e, n) => `${i}: ${t}${e ? `; konflikt: ${e}` : ""}. ${n ? "Otevře přehled oken." : "Otevře detail a historii."}`
  },
  // Blind and its presets (Žaluzie)
  cover: {
    label: (i, t, e) => `${i}: žaluzie, ${t}${e ? ", pohybuje se" : ""}. Otevřít ovládání.`,
    position: (i, t) => `poloha ${i} %, naklopení ${t} %`,
    unknown: "poloha nebo naklopení neznámé",
    presets: (i) => `${i}: předvolby žaluzií`,
    preset: (i, t, e, n) => `${i}: žaluzie ${t}, ${e}. ${n ? "Spustí se dvojitým klepnutím nebo dlouhým stiskem." : "Žaluzie je nedostupná."}`,
    /** Name and description of a preset without them in the YAML, by its icon. */
    presetName: { open: "Den", shade: "Stín", dark: "Tma" },
    presetDescription: { open: "vytaženo nahoru", shade: "spuštěno, lamely otevřené", dark: "úplné zatemnění" },
    hint: "Podržte nebo klepněte dvakrát",
    unavailable: "Žaluzie je nedostupná",
    /** Short text of the bubble at the button; `failed` is the full sentence for screen readers. */
    failedHint: "Nepodařilo se odeslat",
    failed: (i) => `${i}: skript žaluzií se nepodařilo spustit.`
  },
  // Popups (Detail místnosti, Ovládání Topení a Klimatizace)
  climatePopup: {
    rooms: "Místnosti",
    temperature: "Cílová teplota",
    mode: "Režim",
    modes: { plan: "Plán", manual: "Ručně", boost: "Boost", off: "Vypnuto", cool: "Chlazení", wind_free: "WindFree", heat: "Topení", fan_only: "Větrání", dry: "Sušení", auto: "Auto", sleep: "Spánek" },
    unavailable: "Nedostupné",
    now: (i) => `Teď ${i}`,
    heats: "topí",
    targets: (i) => `Cíl: ${i}`,
    mixedModes: (i) => `Různé režimy: ${i}`,
    firstChange: "První změna nastaví všechny vybrané stejně.",
    manualFor: "Ručně platí",
    offFor: "Vypnuto platí",
    manualForChoices: { next: "Do plánu", 30: "30 min", 60: "1 h", 180: "3 h", forever: "Trvale" },
    offAfter: "Vypnout za",
    offAfterChoices: { 0: "Nevypínat", 60: "1 h", 180: "3 h", 480: "8 h" },
    untilNextPlan: "Do další změny plánu, potom zpět na plán.",
    untilTime: (i) => `Do ${i}, potom zpět na plán.`,
    untilChanged: "Platí, dokud ho nezměníš.",
    offUntilNextPlan: "Vypnuto do další změny plánu, potom zpět na plán.",
    offUntilTime: (i) => `Vypnuto do ${i}, potom zpět na plán.`,
    offUntilChanged: "Vypnuto, dokud ho nezapneš.",
    runsUntilOff: "Běží, dokud ji nevypneš.",
    offAt: (i) => `Běží do ${i}, potom se vypne.`,
    fan: "Síla větru",
    swing: "Směr proudění",
    fanModes: { auto: "Auto", low: "Nízká", medium: "Střední", high: "Vysoká", turbo: "Turbo", quiet: "Tichá" },
    swingModes: { off: "Pevně", vertical: "Svisle", horizontal: "Vodorovně", both: "Vše" },
    detail: "Detail a historie",
    sending: "Odesílá se",
    failed: "Nepodařilo se"
  },
  sheet: {
    /** Room detail: the switch of the period of its charts and what the rows under them are called. */
    period: "Období",
    hoursShort: (i) => `${i} h`,
    week: "7 dní",
    openDetail: "Otevře detail místnosti.",
    cover: "Žaluzie",
    coverCustom: "Vlastní poloha",
    linkPage: "Stránka místnosti",
    linkWeb: "Odkaz",
    hvac: "Topení a klimatizace",
    close: "Zavřít",
    systems: "Systém",
    commandFailed: "Příkaz se nepodařilo odeslat.",
    loading: "Načítám historii…",
    historyFailed: "Historii se nepodařilo načíst.",
    noHistory: (i) => `Za ${i === 1 ? "poslední hodinu" : i >= 2 && i <= 4 ? `poslední ${i} hodiny` : `posledních ${i} hodin`} nejsou k dispozici data.`,
    chart: (i) => `Graf za ${i}. Šipkami vlevo a vpravo procházíte čas, klávesou End se vrátíte na teď.`
  },
  // Room history chart (Historie a grafy)
  chart: {
    now: "Teď",
    yesterday: "včera"
  },
  // House summary chips (Dashboard Domov, Konflikty)
  summaryChips: {
    /** The heading of the conflicts above the chips, as in the card Dům. */
    needsYou: "Potřebuje tebe",
    rooms: (i) => `${i} ${_t(i, "místnost", "místnosti", "místností")}`,
    conflict: {
      "window-heating": "Okno otevřené · topí se",
      "window-cooling": "Okno otevřené · chladí se",
      "cooling-cold": "Chladí se, i když je chladno"
    },
    conflictSpoken: {
      "window-heating": "Konflikt: Okno je otevřené a topí se",
      "window-cooling": "Konflikt: Okno je otevřené a chladí se",
      "cooling-cold": "Konflikt: Chladí se, i když je chladno"
    },
    windowsOpen: (i) => `${i} ${_t(i, "okno otevřené", "okna otevřená", "oken otevřených")}`,
    windowsSpoken: "Otevřená okna",
    manual: "Ručně",
    boost: "Boost",
    boostSpoken: "Topení v režimu Boost",
    manualSpoken: "Topení ručně",
    heating: (i) => `Topí ${i}`,
    heatingSpoken: "Topí se",
    climate: "Klimatizace",
    climateSpoken: "Klimatizace zapnutá",
    ventilation: "Větrací režim",
    ventilationSpoken: "Zapnutý. Otevře podrobnosti a ukončení.",
    ventilationOffSpoken: "Vypnutý. Otevře poslední větrání."
  },
  // Větrací režim: popup ze štítku souhrnu domu (CURRENT_SPEC.md, Větrací režim)
  ventilation: {
    /** What airing does to the humidity now: the grams of water in a cubic metre of air outside against the rooms. */
    effect: { dries: "Větrání vzduch vysuší", wets: "Větrání vzduch zvlhčí", keeps: "Větrání vlhkost nezmění" },
    effectDetail: (i, t) => `venku ${i} g/m³, uvnitř ${t} g/m³`,
    start: "Spustit větrání",
    starting: "Spouští se…",
    off: "Vypnuto",
    /** In the tile: "naposledy 07:40", "do 18:17". */
    lastAt: (i) => `naposledy ${i}`,
    until: (i) => `do ${i}`,
    title: "Větrací režim",
    running: "Běží",
    endsBy: "Skončí nejpozději",
    end: "Ukončit",
    ending: "Ukončuje se…",
    ended: "Větrací režim skončil.",
    last: "Poslední větrání",
    never: "Zatím žádné větrání.",
    closable: "lze zavřít okna",
    done: "hotovo",
    quantity: { co2: "CO₂ ppm", temperature: "Teplota °C", humidity: "Vlhkost g/m³" },
    before: "Před",
    after: "Po",
    settledAfter: (i) => `Po ${i} min`,
    settledShort: (i) => `+${i} min`,
    windowClosed: "okno zavřené",
    roomSpoken: (i, t) => `${i}: ${t}`,
    lineSpoken: (i, t) => `${i}: ${t}`
  },
  // Durations and periods for screen readers
  duration: {
    lessThanMinute: "méně než minutu",
    minute: (i) => `${i} ${_t(i, "minuta", "minuty", "minut")}`,
    hour: (i) => `${i} ${_t(i, "hodina", "hodiny", "hodin")}`,
    day: (i) => `${i} ${_t(i, "den", "dny", "dní")}`
  },
  /** A period after "za" (accusative): "2 hodiny", "1 hodinu", "24 hodin", "90 minut". */
  period: {
    minute: (i) => `${i} ${_t(i, "minutu", "minuty", "minut")}`,
    hour: (i) => `${i} ${_t(i, "hodinu", "hodiny", "hodin")}`
  }
}, Jt = (i, t, e) => i === 1 ? t : e, ar = {
  cardDescription: "Temperature, air quality, heating and blinds of your rooms at a glance.",
  status: {
    polluted: "Polluted air",
    veryStuffy: "Very stuffy air",
    stuffy: "Stuffy air",
    humid: "Humid",
    dry: "Dry",
    warm: "Warm",
    cold: "Chilly",
    comfortable: "Comfortable"
  },
  required: { temperature: "temperature", humidity: "humidity", co2: "CO₂", pm25: "PM2.5", houseMode: "house mode" },
  noData: (i, t) => `No data · ${i}${t === void 0 ? "" : ` (${t} ago)`}`,
  lastSeen: (i) => `Last report ${i} ago`,
  /** The tile "Venku" at the top of the card and its popup (CURRENT_SPEC.md, Sjednocení s Energií a Domem, Horní řádek). */
  outside: {
    next24: "Next 24 hours",
    rainMost: (i) => `rain at most ${i}`,
    noRain: "no rain",
    title: "Outside",
    temperature: "Temperature",
    weather: "Weather",
    humidity: "Humidity",
    today: "Today",
    rain: "Rain",
    air: "Outdoor air",
    illuminance: "Illuminance",
    spoken: "Opens the weather outside."
  },
  /** The states of a weather entity of Home Assistant in words. */
  weatherState: { "clear-night": "Clear", cloudy: "Cloudy", exceptional: "Exceptional", fog: "Fog", hail: "Hail", lightning: "Thunderstorm", "lightning-rainy": "Thunderstorm with rain", partlycloudy: "Partly cloudy", pouring: "Pouring", rainy: "Rain", snowy: "Snow", "snowy-rainy": "Sleet", sunny: "Sunny", windy: "Windy", "windy-variant": "Windy, cloudy" },
  airLevel: { good: "good", moderate: "moderate", poor: "poor" },
  summary: "Home summary",
  temperatureLabel: (i, t, e, n) => `${i}: temperature ${t === void 0 ? "unknown" : `${t} °C`}${e}, room history for ${n}`,
  humidityLabel: (i, t, e) => `${i}: humidity ${t ?? "unknown"}${e}, details and history`,
  temperatureTrendLabel: (i, t, e, n) => `${i}: temperature${e ? ` ${e}` : ""} over ${t}, room history for ${n}`,
  airSensor: (i, t, e, n) => `${i} ${t ?? "unknown"}${e ? `, ${e}` : ""}${n}`,
  airDescription: (i, t, e) => `${i}: air quality, ${t || "no sensor"}. Opens the chart for ${e}.`,
  unknownValue: "unknown",
  trend: { rising: "rising", falling: "falling", stable: "stable" },
  trendOver: (i, t) => `${i} over ${t}`,
  system: { heating: "Heating", climate: "Air conditioning" },
  heatingMode: { schedule: "Schedule", manual: "Manual", off: "Off", boost: "Boost" },
  climateMode: {
    off: "Off",
    cool: "Cooling",
    wind_free: "WindFree",
    dry: "Dry",
    fan: "Fan",
    heat: "Heating",
    auto: "Auto",
    unknown: "––"
  },
  unknownState: "unknown state",
  hvacDescription: (i, t, e) => `${i}: ${t}.${e ? ` Opens the ${e === "heating" ? "heating" : "air conditioning"} controls.` : ""}`,
  window: {
    open: "Open",
    openCount: (i) => `${i} open`,
    closed: "Closed",
    defaultName: (i) => `Window ${i}`,
    spokenSingle: (i, t) => i === "unknown" ? "window state unknown" : i === "closed" ? "window closed" : `window open${t === void 0 ? "" : ` for ${t}`}`,
    spokenOneOpen: (i, t) => `window ${i} open${t === void 0 ? "" : ` for ${t}`}`,
    spokenManyOpen: (i, t) => `windows ${i} open${t === void 0 ? "" : `, the longest for ${t}`}`,
    spokenAllClosed: "all windows closed",
    spokenUnknown: "state of the windows unknown",
    conflict: { heating: "window open while heating", cooling: "window open while cooling" },
    description: (i, t, e, n) => `${i}: ${t}${e ? `; conflict: ${e}` : ""}. ${n ? "Opens the window overview." : "Opens details and history."}`
  },
  cover: {
    label: (i, t, e) => `${i}: blind, ${t}${e ? ", moving" : ""}. Opens the controls.`,
    position: (i, t) => `position ${i}%, tilt ${t}%`,
    unknown: "position or tilt unknown",
    presets: (i) => `${i}: blind presets`,
    preset: (i, t, e, n) => `${i}: blind preset ${t}, ${e}. ${n ? "Double-tap or hold to run it." : "The blind is unavailable."}`,
    presetName: { open: "Day", shade: "Shade", dark: "Dark" },
    presetDescription: { open: "raised", shade: "lowered, slats open", dark: "full blackout" },
    hint: "Hold or double-tap",
    unavailable: "The blind is unavailable",
    /** Short text of the bubble at the button; `failed` is the full sentence for screen readers. */
    failedHint: "Could not send",
    failed: (i) => `${i}: the blind script could not be started.`
  },
  climatePopup: {
    rooms: "Rooms",
    temperature: "Target temperature",
    mode: "Mode",
    modes: { plan: "Schedule", manual: "Manual", boost: "Boost", off: "Off", cool: "Cooling", wind_free: "WindFree", heat: "Heating", fan_only: "Fan", dry: "Drying", auto: "Auto", sleep: "Sleep" },
    unavailable: "Unavailable",
    now: (i) => `Now ${i}`,
    heats: "heating",
    targets: (i) => `Target: ${i}`,
    mixedModes: (i) => `Different modes: ${i}`,
    firstChange: "The first change sets all selected rooms the same.",
    manualFor: "Manual holds",
    offFor: "Off holds",
    manualForChoices: { next: "Until schedule", 30: "30 min", 60: "1 h", 180: "3 h", forever: "Always" },
    offAfter: "Turn off in",
    offAfterChoices: { 0: "Never", 60: "1 h", 180: "3 h", 480: "8 h" },
    untilNextPlan: "Until the next change of the schedule, then back to the schedule.",
    untilTime: (i) => `Until ${i}, then back to the schedule.`,
    untilChanged: "Holds until you change it.",
    offUntilNextPlan: "Off until the next change of the schedule, then back to the schedule.",
    offUntilTime: (i) => `Off until ${i}, then back to the schedule.`,
    offUntilChanged: "Off until you turn it on.",
    runsUntilOff: "Runs until you turn it off.",
    offAt: (i) => `Runs until ${i}, then turns off.`,
    fan: "Fan speed",
    swing: "Air direction",
    fanModes: { auto: "Auto", low: "Low", medium: "Medium", high: "High", turbo: "Turbo", quiet: "Quiet" },
    swingModes: { off: "Fixed", vertical: "Vertical", horizontal: "Horizontal", both: "Both" },
    detail: "Details and history",
    sending: "Sending",
    failed: "It did not work"
  },
  sheet: {
    /** Room detail: the switch of the period of its charts and what the rows under them are called. */
    period: "Period",
    hoursShort: (i) => `${i} h`,
    week: "7 days",
    openDetail: "Opens the room detail.",
    cover: "Blind",
    coverCustom: "Custom position",
    linkPage: "Room page",
    linkWeb: "Link",
    hvac: "Heating and air conditioning",
    close: "Close",
    systems: "System",
    commandFailed: "The command could not be sent.",
    loading: "Loading history…",
    historyFailed: "The history could not be loaded.",
    noHistory: (i) => `No data for ${i === 1 ? "the last hour" : `the last ${i} hours`}.`,
    chart: (i) => `Chart of ${i}. The left and right arrow keys move through time, the End key returns to now.`
  },
  chart: {
    now: "Now",
    yesterday: "yesterday"
  },
  summaryChips: {
    /** The heading of the conflicts above the chips, as in the card Dům. */
    needsYou: "Needs you",
    rooms: (i) => `${i} ${Jt(i, "room", "rooms")}`,
    conflict: {
      "window-heating": "Window open · heating on",
      "window-cooling": "Window open · cooling on",
      "cooling-cold": "Cooling although chilly"
    },
    conflictSpoken: {
      "window-heating": "Conflict: a window is open while heating",
      "window-cooling": "Conflict: a window is open while cooling",
      "cooling-cold": "Conflict: cooling although it is chilly"
    },
    windowsOpen: (i) => `${i} ${Jt(i, "window", "windows")} open`,
    windowsSpoken: "Open windows",
    manual: "Manual",
    boost: "Boost",
    boostSpoken: "Heating in boost",
    manualSpoken: "Heating set manually",
    heating: (i) => `Heating in ${i}`,
    heatingSpoken: "Heating",
    climate: "Air conditioning",
    climateSpoken: "Air conditioning on",
    ventilation: "Ventilation mode",
    ventilationSpoken: "On. Opens the details and lets you end it.",
    ventilationOffSpoken: "Off. Opens the last ventilation."
  },
  ventilation: {
    /** What airing does to the humidity now: the grams of water in a cubic metre of air outside against the rooms. */
    effect: { dries: "Ventilation will dry the air", wets: "Ventilation will make the air more humid", keeps: "Ventilation will not change the humidity" },
    effectDetail: (i, t) => `outside ${i} g/m³, inside ${t} g/m³`,
    start: "Start ventilation",
    starting: "Starting…",
    off: "Off",
    /** In the tile: "naposledy 07:40", "do 18:17". */
    lastAt: (i) => `last ${i}`,
    until: (i) => `until ${i}`,
    title: "Ventilation mode",
    running: "Running",
    endsBy: "Ends by",
    end: "End",
    ending: "Ending…",
    ended: "Ventilation mode has ended.",
    last: "Last ventilation",
    never: "No ventilation yet.",
    closable: "windows can be closed",
    done: "done",
    quantity: { co2: "CO₂ ppm", temperature: "Temperature °C", humidity: "Humidity g/m³" },
    before: "Before",
    after: "After",
    settledAfter: (i) => `After ${i} min`,
    settledShort: (i) => `+${i} min`,
    windowClosed: "window closed",
    roomSpoken: (i, t) => `${i}: ${t}`,
    lineSpoken: (i, t) => `${i}: ${t}`
  },
  duration: {
    lessThanMinute: "less than a minute",
    minute: (i) => `${i} ${Jt(i, "minute", "minutes")}`,
    hour: (i) => `${i} ${Jt(i, "hour", "hours")}`,
    day: (i) => `${i} ${Jt(i, "day", "days")}`
  },
  /** A period with its article: "the last 2 hours", "the last hour", "the last 90 minutes". */
  period: {
    minute: (i) => i === 1 ? "the last minute" : `the last ${i} minutes`,
    hour: (i) => i === 1 ? "the last hour" : `the last ${i} hours`
  }
}, Te = (i, t, e) => i === 1 ? t : e, rr = {
  cardDescription: "Översikt över temperatur, luftkvalitet, värme och persienner i rummen.",
  status: {
    polluted: "Förorenad luft",
    veryStuffy: "Mycket instängd luft",
    stuffy: "Instängd luft",
    humid: "Fuktigt",
    dry: "Torrt",
    warm: "Varmt",
    cold: "Kyligt",
    comfortable: "Behagligt"
  },
  required: { temperature: "temperatur", humidity: "luftfuktighet", co2: "CO₂", pm25: "PM2.5", houseMode: "husläge" },
  noData: (i, t) => `Inga data · ${i}${t === void 0 ? "" : ` (för ${t} sedan)`}`,
  lastSeen: (i) => `Senaste rapport för ${i} sedan`,
  /** The tile "Venku" at the top of the card and its popup (CURRENT_SPEC.md, Sjednocení s Energií a Domem, Horní řádek). */
  outside: {
    next24: "Kommande 24 timmar",
    rainMost: (i) => `nederbörd som mest ${i}`,
    noRain: "ingen nederbörd",
    title: "Ute",
    temperature: "Temperatur",
    weather: "Väder",
    humidity: "Luftfuktighet",
    today: "I dag",
    rain: "Regn",
    air: "Utomhusluft",
    illuminance: "Ljusstyrka",
    spoken: "Öppnar vädret ute."
  },
  /** The states of a weather entity of Home Assistant in words. */
  weatherState: { "clear-night": "Klart", cloudy: "Molnigt", exceptional: "Exceptionellt", fog: "Dimma", hail: "Hagel", lightning: "Åska", "lightning-rainy": "Åska med regn", partlycloudy: "Halvklart", pouring: "Skyfall", rainy: "Regn", snowy: "Snö", "snowy-rainy": "Snöblandat regn", sunny: "Soligt", windy: "Blåsigt", "windy-variant": "Blåsigt, molnigt" },
  airLevel: { good: "bra", moderate: "måttlig", poor: "dålig" },
  summary: "Sammanfattning av hemmet",
  temperatureLabel: (i, t, e, n) => `${i}: temperatur ${t === void 0 ? "okänd" : `${t} °C`}${e}, rumshistorik för ${n}`,
  humidityLabel: (i, t, e) => `${i}: luftfuktighet ${t ?? "okänd"}${e}, detaljer och historik`,
  temperatureTrendLabel: (i, t, e, n) => `${i}: temperaturen${e ? ` ${e}` : ""} under ${t}, rumshistorik för ${n}`,
  airSensor: (i, t, e, n) => `${i} ${t ?? "okänt"}${e ? `, ${e}` : ""}${n}`,
  airDescription: (i, t, e) => `${i}: luftkvalitet, ${t || "ingen sensor"}. Öppnar diagrammet för ${e}.`,
  unknownValue: "okänt",
  trend: { rising: "stiger", falling: "sjunker", stable: "stabil" },
  trendOver: (i, t) => `${i} under ${t}`,
  system: { heating: "Värme", climate: "Luftkonditionering" },
  heatingMode: { schedule: "Schema", manual: "Manuell", off: "Av", boost: "Boost" },
  climateMode: {
    off: "Av",
    cool: "Kyla",
    wind_free: "WindFree",
    dry: "Avfuktning",
    fan: "Fläkt",
    heat: "Värme",
    auto: "Auto",
    unknown: "––"
  },
  unknownState: "okänt läge",
  hvacDescription: (i, t, e) => `${i}: ${t}.${e ? ` Öppnar styrningen av ${e === "heating" ? "värmen" : "luftkonditioneringen"}.` : ""}`,
  window: {
    open: "Öppet",
    openCount: (i) => `${i} öppna`,
    closed: "Stängt",
    defaultName: (i) => `Fönster ${i}`,
    spokenSingle: (i, t) => i === "unknown" ? "fönstrets läge okänt" : i === "closed" ? "fönstret stängt" : `fönstret öppet${t === void 0 ? "" : ` i ${t}`}`,
    spokenOneOpen: (i, t) => `fönstret ${i} öppet${t === void 0 ? "" : ` i ${t}`}`,
    spokenManyOpen: (i, t) => `fönstren ${i} öppna${t === void 0 ? "" : `, längst i ${t}`}`,
    spokenAllClosed: "alla fönster stängda",
    spokenUnknown: "fönstrens läge okänt",
    conflict: { heating: "öppet fönster under uppvärmning", cooling: "öppet fönster under kylning" },
    description: (i, t, e, n) => `${i}: ${t}${e ? `; konflikt: ${e}` : ""}. ${n ? "Öppnar fönsteröversikten." : "Öppnar detaljer och historik."}`
  },
  cover: {
    label: (i, t, e) => `${i}: persienn, ${t}${e ? ", rör sig" : ""}. Öppnar styrningen.`,
    position: (i, t) => `position ${i} %, lutning ${t} %`,
    unknown: "position eller lutning okänd",
    presets: (i) => `${i}: förval för persiennen`,
    preset: (i, t, e, n) => `${i}: persiennförval ${t}, ${e}. ${n ? "Dubbeltryck eller håll in för att köra det." : "Persiennen är inte tillgänglig."}`,
    presetName: { open: "Dag", shade: "Skugga", dark: "Mörker" },
    presetDescription: { open: "uppdragen", shade: "nerdragen, lamellerna öppna", dark: "full mörkläggning" },
    hint: "Håll in eller dubbeltryck",
    unavailable: "Persiennen är inte tillgänglig",
    /** Short text of the bubble at the button; `failed` is the full sentence for screen readers. */
    failedHint: "Kunde inte skickas",
    failed: (i) => `${i}: persiennskriptet kunde inte startas.`
  },
  climatePopup: {
    rooms: "Rum",
    temperature: "Måltemperatur",
    mode: "Läge",
    modes: { plan: "Schema", manual: "Manuellt", boost: "Boost", off: "Av", cool: "Kylning", wind_free: "WindFree", heat: "Värme", fan_only: "Fläkt", dry: "Avfuktning", auto: "Auto", sleep: "Sömn" },
    unavailable: "Ej tillgänglig",
    now: (i) => `Nu ${i}`,
    heats: "värmer",
    targets: (i) => `Mål: ${i}`,
    mixedModes: (i) => `Olika lägen: ${i}`,
    firstChange: "Första ändringen ställer alla valda rum lika.",
    manualFor: "Manuellt gäller",
    offFor: "Av gäller",
    manualForChoices: { next: "Till schemat", 30: "30 min", 60: "1 h", 180: "3 h", forever: "Alltid" },
    offAfter: "Stäng av om",
    offAfterChoices: { 0: "Aldrig", 60: "1 h", 180: "3 h", 480: "8 h" },
    untilNextPlan: "Till nästa ändring i schemat, sedan tillbaka till schemat.",
    untilTime: (i) => `Till ${i}, sedan tillbaka till schemat.`,
    untilChanged: "Gäller tills du ändrar det.",
    offUntilNextPlan: "Av till nästa ändring i schemat, sedan tillbaka till schemat.",
    offUntilTime: (i) => `Av till ${i}, sedan tillbaka till schemat.`,
    offUntilChanged: "Av tills du slår på den.",
    runsUntilOff: "Går tills du stänger av den.",
    offAt: (i) => `Går till ${i}, stängs sedan av.`,
    fan: "Fläkthastighet",
    swing: "Luftriktning",
    fanModes: { auto: "Auto", low: "Låg", medium: "Medel", high: "Hög", turbo: "Turbo", quiet: "Tyst" },
    swingModes: { off: "Fast", vertical: "Vertikalt", horizontal: "Horisontellt", both: "Båda" },
    detail: "Detaljer och historik",
    sending: "Skickar",
    failed: "Det gick inte"
  },
  sheet: {
    /** Room detail: the switch of the period of its charts and what the rows under them are called. */
    period: "Period",
    hoursShort: (i) => `${i} h`,
    week: "7 dagar",
    openDetail: "Öppnar rummets detaljer.",
    cover: "Persienn",
    coverCustom: "Eget läge",
    linkPage: "Rummets sida",
    linkWeb: "Länk",
    hvac: "Värme och luftkonditionering",
    close: "Stäng",
    systems: "System",
    commandFailed: "Kommandot kunde inte skickas.",
    loading: "Läser in historik…",
    historyFailed: "Historiken kunde inte läsas in.",
    noHistory: (i) => `Inga data för ${i === 1 ? "den senaste timmen" : `de senaste ${i} timmarna`}.`,
    chart: (i) => `Diagram över ${i}. Vänster- och högerpilen flyttar i tiden, End-tangenten går tillbaka till nu.`
  },
  chart: {
    now: "Nu",
    yesterday: "igår"
  },
  summaryChips: {
    /** The heading of the conflicts above the chips, as in the card Dům. */
    needsYou: "Behöver dig",
    rooms: (i) => `${i} rum`,
    conflict: {
      "window-heating": "Fönster öppet · värme på",
      "window-cooling": "Fönster öppet · kyla på",
      "cooling-cold": "Kyler fast det är kyligt"
    },
    conflictSpoken: {
      "window-heating": "Konflikt: ett fönster är öppet medan värmen är på",
      "window-cooling": "Konflikt: ett fönster är öppet medan kylan är på",
      "cooling-cold": "Konflikt: kyler fast det är kyligt"
    },
    windowsOpen: (i) => `${i} fönster ${Te(i, "öppet", "öppna")}`,
    windowsSpoken: "Öppna fönster",
    manual: "Manuell",
    boost: "Boost",
    boostSpoken: "Värme i boost",
    manualSpoken: "Värme i manuellt läge",
    heating: (i) => `Värme i ${i}`,
    heatingSpoken: "Värme på",
    climate: "Luftkonditionering",
    climateSpoken: "Luftkonditionering på",
    ventilation: "Ventilationsläge",
    ventilationSpoken: "På. Öppnar detaljer och låter dig avsluta.",
    ventilationOffSpoken: "Av. Öppnar senaste ventilationen."
  },
  ventilation: {
    /** What airing does to the humidity now: the grams of water in a cubic metre of air outside against the rooms. */
    effect: { dries: "Vädring torkar luften", wets: "Vädring gör luften fuktigare", keeps: "Vädring ändrar inte fukten" },
    effectDetail: (i, t) => `ute ${i} g/m³, inne ${t} g/m³`,
    start: "Starta vädring",
    starting: "Startar…",
    off: "Av",
    /** In the tile: "naposledy 07:40", "do 18:17". */
    lastAt: (i) => `senast ${i}`,
    until: (i) => `till ${i}`,
    title: "Ventilationsläge",
    running: "Pågår",
    endsBy: "Slutar senast",
    end: "Avsluta",
    ending: "Avslutar…",
    ended: "Ventilationsläget har avslutats.",
    last: "Senaste ventilationen",
    never: "Ingen ventilation än.",
    closable: "fönstren kan stängas",
    done: "klart",
    quantity: { co2: "CO₂ ppm", temperature: "Temperatur °C", humidity: "Fuktighet g/m³" },
    before: "Före",
    after: "Efter",
    settledAfter: (i) => `Efter ${i} min`,
    settledShort: (i) => `+${i} min`,
    windowClosed: "fönstret stängt",
    roomSpoken: (i, t) => `${i}: ${t}`,
    lineSpoken: (i, t) => `${i}: ${t}`
  },
  duration: {
    lessThanMinute: "mindre än en minut",
    minute: (i) => `${i} ${Te(i, "minut", "minuter")}`,
    hour: (i) => `${i} ${Te(i, "timme", "timmar")}`,
    day: (i) => `${i} ${Te(i, "dag", "dagar")}`
  },
  /** A period in its definite form: "de senaste 2 timmarna", "den senaste timmen". */
  period: {
    minute: (i) => i === 1 ? "den senaste minuten" : `de senaste ${i} minuterna`,
    hour: (i) => i === 1 ? "den senaste timmen" : `de senaste ${i} timmarna`
  }
}, lr = { cs: sr, en: ar, sv: rr };
function gi(i, t) {
  return Ha(lr, i, t);
}
const dr = [
  Ve,
  Ka("kd"),
  ot`
    /*
     * Colours (CURRENT_SPEC.md, Barvy): the shared surfaces, texts and colours of the controls are the kit's
     * (paletteStyles, CURRENT_SPEC.md kitu, Barvy); here only the card's own. The dark set is the default, the light
     * one overrides it; the card sets data-light on itself (ha-dashboard-kit/palette, Appearance), so the popups,
     * which sit outside .dashboard, follow it as well.
     */
    :host {
      display: block;
      color: var(--primary-text-color);
      --kd-text: #ffffff;
      --kd-label: var(--hdk-secondary);
      --kd-off: var(--hdk-nodata);
      --kd-neutral: #c7c7cc;
      --kd-plan: #f2f2f7;
      --kd-fresh: #30d158;
      --kd-closed: #6b6b70;
      --kd-warning: #ff9230;
      --kd-alert: #ff4245;
      --kd-alert-popup: #ff6961;
      --kd-sky: #64d2ff;
      --kd-dry: #ffd60a;
      --kd-auto: #bf5af2;
      --kd-co2: #8fbf9f;
      --kd-pm25: #a59dcf;
      --kd-peach: #ffb36b;
      --kd-blind: #e8d9b5;
      --kd-blind-opacity: 0.5;
      --kd-window-opacity: 0.28;
      --kd-rail-opacity: 0.7;
      --kd-preset-idle: #6f6f74;
      --kd-preset-on: #c9c0a8;
      --kd-preset-unavailable: rgb(111 111 116 / 55%);
      /* Surfaces of the shared language (DASHBOARD_UX_SYSTEM.md, Povrchy): the card draws its page and its flat cards itself. */
      --kd-page: var(--hdk-page);
      --kd-card-bg: var(--hdk-card);
      --kd-chip-tint: 14%;
      --kd-hint-bg: #3a3a3c;
      --kd-hint-text: #ffffff;
      --kd-hint-shadow: 0 4px 16px rgb(0 0 0 / 40%);
      --kd-backdrop: var(--hdk-sheet-backdrop);
      --kd-sheet-bg: var(--hdk-card);
      --kd-sheet-border: var(--hdk-sheet-border);
      --kd-grabber: var(--hdk-sheet-grabber);
      --kd-segmented-bg: var(--hdk-button);
      /* The chosen segment as in the segmented control of the kit (white, black label), one visual language. */
      --kd-fill: rgb(255 255 255 / 5%);
      --kd-fill-border: rgb(255 255 255 / 8%);
      --kd-target-area: 0.12;
      --kd-grid: rgb(255 255 255 / 8%);
      --kd-grid-soft: rgb(255 255 255 / 6%);
      --kd-area: rgb(255 255 255 / 7%);
      --kd-band-window: 0.14;
      --kd-band-ventilation: 0.16;
      --kd-hatch-ventilation: 0.6;
      /* Humidity in the chart: its own colour, not the sky of a cold temperature and of the windows. */
      --kd-humidity: #8b88ff;
    }

    /* Light theme: the same meanings, darker tones (text 4.5 : 1, icons and lines 3 : 1 on white). */
    :host([data-light]) {
      --kd-text: #1c1c1e;
      --kd-neutral: #48484a;
      --kd-plan: #3a3a3c;
      --kd-fresh: #1e7b34;
      --kd-closed: #c7c7cc;
      --kd-warning: #a85200;
      --kd-alert: #c4001a;
      --kd-alert-popup: #c4001a;
      --kd-sky: #006b9c;
      --kd-dry: #7a5e00;
      --kd-auto: #8944ab;
      --kd-co2: #3d7a55;
      --kd-pm25: #6158a8;
      --kd-peach: #b8641c;
      --kd-blind: #8f7a52;
      --kd-blind-opacity: 0.6;
      --kd-window-opacity: 0.16;
      --kd-rail-opacity: 0.8;
      --kd-preset-idle: #8e8e93;
      --kd-preset-on: #7a5c2e;
      --kd-preset-unavailable: rgb(142 142 147 / 45%);
      --kd-chip-tint: 10%;
      --kd-hint-bg: #ffffff;
      --kd-hint-text: #1c1c1e;
      --kd-hint-shadow: 0 4px 16px rgb(0 0 0 / 16%), 0 0 0 1px rgb(0 0 0 / 6%);
      --kd-fill: rgb(0 0 0 / 4%);
      --kd-fill-border: rgb(0 0 0 / 8%);
      --kd-target-area: 0.1;
      --kd-grid: rgb(0 0 0 / 8%);
      --kd-grid-soft: rgb(0 0 0 / 6%);
      --kd-area: rgb(0 0 0 / 5%);
      --kd-band-window: 0.1;
      --kd-band-ventilation: 0.14;
      --kd-hatch-ventilation: 0.55;
      --kd-humidity: #4b49c8;
    }

    ha-card {
      overflow: visible;
      border: 0;
      border-radius: 0;
      background: var(--kd-page);
      box-shadow: none;
    }

    /*
     * The card measures its own width, not the window: one column of rooms, two columns from
     * 620 px of card width (a phone on its side, a tablet), never more (CURRENT_SPEC.md,
     * Room Card). A room that ends up narrow switches to the narrow variables itself.
     */
    .dashboard {
      display: grid;
      gap: 12px;
      container: dashboard / inline-size;
      /* Panel view and wide screens: no wider than four rooms side by side. */
      max-width: 2300px;
      margin-inline: auto;
    }

    .dashboard-header {
      padding: 0 4px;
    }

    h1 {
      margin: 0;
      font-size: 1.5rem;
      font-weight: 650;
      line-height: 1.2;
    }

    /* The top row (CURRENT_SPEC.md, Sjednocení s Energií a Domem, Horní řádek): two tiles of the kit, "Venku" and
       "Větrací režim"; the running mode is the fresh green of the card, not the blue of a control. */
    .top-tiles {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
      --hdk-tile-text: var(--kd-text);
      --hdk-accent: var(--kd-sky);
    }
    .top-tiles.single {
      grid-template-columns: minmax(0, 1fr);
    }
    .vent-tile {
      --hdk-tile-on: color-mix(in srgb, var(--kd-fresh) var(--kd-chip-tint), var(--kd-card-bg));
      --hdk-tile-on-text: var(--kd-fresh);
      --hdk-tile-on-sub: var(--kd-fresh);
      --hdk-tile-on-border: transparent;
    }
    .top-tiles + .summary {
      margin-top: 8px;
    }

    /* House summary: chips only for what differs from a quiet house. */
    /* Conflicts as rows "Potřebuje tebe" (CURRENT_SPEC.md, Konflikty): a small heading and one group of rows of the kit. */
    .attention {
      margin-top: 10px;
    }

    .section-label {
      margin: 0 4px 6px;
      color: var(--kd-label);
      font-size: 13px;
      font-weight: 400;
      line-height: 18px;
      text-transform: uppercase;
    }

    .list-options.attention-list {
      background: var(--kd-card-bg);
    }

    .attention-row {
      gap: 12px;
      min-height: 60px;
      padding: 8px 12px;
      cursor: pointer;
    }

    .attention-icon {
      display: grid;
      place-items: center;
      width: 36px;
      height: 36px;
      flex: none;
      border-radius: 8px;
      background: color-mix(in srgb, var(--kd-warning) var(--kd-chip-tint), var(--kd-card-bg));
      color: var(--kd-warning);
      font-size: 17px;
      font-weight: 700;
    }

    .list-option .option-hint.attention-reason {
      color: var(--kd-warning);
      font-size: 15px;
      line-height: 20px;
    }

    .summary {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 10px 0 0;
      padding: 0;
      list-style: none;
    }

    /* One line, 30 px high; a chip wider than the card (long room names, a longer language) wraps
       its text instead of making the page scroll sideways. */
    .chip {
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      max-width: 100%;
      min-height: 30px;
      padding: 6px 12px 6px 9px;
      border-radius: 15px;
      background: color-mix(in srgb, var(--chip-color) var(--kd-chip-tint), var(--kd-card-bg));
      color: var(--chip-color);
      font-size: 14px;
      font-weight: 500;
      line-height: 18px;
    }

    .chip-icon {
      display: flex;
      flex: none;
      width: 18px;
      height: 18px;
    }

    .chip-icon svg {
      width: 18px;
      height: 18px;
    }

    .rooms {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 12px;
    }

    /*
     * Columns by the width of the card (a room is 320–570 px wide): 2 from 620 px, 3 from 1000 px,
     * 4 from 1400 px; never more columns than rooms (.n3, .n4 = three, four or more rooms).
     */
    @container dashboard (min-width: 620px) {
      .rooms {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @container dashboard (min-width: 1000px) {
      .rooms.n3,
      .rooms.n4 {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    @container dashboard (min-width: 1400px) {
      .rooms.n4 {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
    }

    /* Measures the room, so the narrow variables follow its width in one or two columns. */
    .room-cell {
      min-width: 0;
      container: room / inline-size;
    }

    .room {
      /*
       * One size for every info row (CURRENT_SPEC.md, Vizuální pravidla): row height, icon,
       * values, labels and units. --col is the blind panel width, --preset-col the column of
       * blind presets to its right, --cover-gap the grid gap in front of the panel and the
       * presets. --group-gap separates the air
       * rows (CO₂, PM2.5) from the Topení / Klimatizace / window rows.
       */
      --row-h: 26px;
      --row-font: 15px;
      --icon: 22px;
      --info-gap: 6px;
      --icon-gap: 7px;
      --group-gap: 12px;
      --col: 60px;
      --preset-col: 36px;
      --preset-icon: 32px;
      /*
       * Blind preset icons: dim grey; the one matching the blind changes its colour to a muted
       * tone of the blind's champagne (colour only, no background).
       */
      --preset-idle: var(--kd-preset-idle);
      --preset-on: var(--kd-preset-on);
      /* The window row is a little taller than the others: it is the lowest touch target (44 px with the invisible area below). */
      --window-h: 32px;
      /* Width of the CO₂ / PM2.5 value column; the value may run past it, the trend starts right behind it. */
      --air-text: 72px;
      /* How far the temperature trend reaches left, under the end of the Topení / Klimatizace texts (it fades out there). */
      --trend-reach: 28px;
      --cover-gap: 4px;
      position: relative;
      overflow: hidden;
      display: block;
      box-sizing: border-box;
      width: 100%;
      padding: 14px 16px 16px;
      border-radius: 12px;
      background: var(--kd-card-bg);
      color: var(--kd-text);
      font: inherit;
      text-align: left;
    }

    /* Rooms of one row are equally tall (a compact room next to a full one). */
    .room-cell > .room {
      height: 100%;
    }

    /* No blind and no CO₂ / PM2.5: the three empty rows above Topení are left out (64 px shorter). */
    .room.compact .info {
      grid-template-rows: 0 0 0 var(--row-h) var(--row-h) var(--window-h);
    }

    /* The head of the room (uživatel 14. 11. 2026: „Q229 B“): the name and the state on the left, the temperature and the
       humidity on the right, in the place the illustration had. */
    .room-head {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      gap: 12px;
      min-height: 48px;
      margin-bottom: 10px;
    }

    .room-id {
      min-width: 0;
    }

    .plain-button {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      border: 0;
      background: none;
      color: inherit;
      cursor: pointer;
      font: inherit;
      text-align: inherit;
      -webkit-tap-highlight-color: transparent;
    }

    .plain-button:disabled {
      cursor: default;
    }

    .plain-button:focus-visible {
      outline: 2px solid var(--kd-sky);
      outline-offset: 2px;
      border-radius: 6px;
    }

    .room-title {
      overflow: hidden;
      font-size: 22px;
      font-weight: 600;
      letter-spacing: -0.2px;
      line-height: 28px;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* Room name with a link: the name and a chevron; the touch target is 44 px high (invisible area). */
    .room-link {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      gap: 6px;
      max-width: 100%;
      overflow: visible;
    }

    .room-link::after {
      content: "";
      position: absolute;
      inset: -8px 0;
    }

    .room-name {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .room-chevron {
      flex: none;
      color: var(--kd-label);
      font-size: 22px;
      font-weight: 400;
      line-height: 28px;
    }

    /* The dot beside the first line when the state has two (ha-dashboard-kit/joined). */
    .status-line {
      display: flex;
      align-items: flex-start;
      gap: 7px;
      min-height: 20px;
      font-size: var(--row-font);
      line-height: 20px;
    }

    .status-dot {
      box-sizing: border-box;
      width: 8px;
      height: 8px;
      margin-top: 6px;
      flex: 0 0 8px;
      border-radius: 50%;
    }

    /* Temperature (dominant) and humidity side by side; no micro trend here. */
    .measurements {
      display: flex;
      align-items: baseline;
      justify-content: flex-end;
      gap: 10px;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    .temperature {
      font-size: 28px;
      font-weight: 500;
      letter-spacing: -0.3px;
      line-height: 34px;
      white-space: nowrap;
    }

    /* Invisible touch target of 44 px in height. */
    .temperature::after {
      content: "";
      position: absolute;
      inset: -5px 0;
    }

    .temperature-unit {
      color: var(--kd-label);
      font-size: 17px;
      font-weight: 400;
      letter-spacing: 0;
    }

    /* Humidity is neutral, except when it decided the room status (inline colour). */
    .humidity {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      min-width: 44px;
      color: var(--kd-neutral);
      font-size: 17px;
      line-height: 20px;
      text-align: right;
    }

    /* The absolute humidity under the relative one, smaller and quieter (uživatel 14. 11. 2026). */
    .humidity-abs {
      color: var(--kd-label);
      font-size: 12px;
      line-height: 14px;
      white-space: nowrap;
    }

    /* Invisible touch target of 44 px in height. */
    .humidity::after {
      content: "";
      position: absolute;
      inset: -8px 0;
    }

    .missing {
      color: var(--kd-off);
    }

    /*
     * Small grey clock at a stale value: the grey number alone could look like a fault.
     * Beside CO₂ / PM2.5 it follows the unit; at temperature and humidity it sits above the end of
     * the text, so the row never changes its width when a value turns stale (the picture keeps its room).
     */
    .stale-mark {
      display: inline-flex;
      flex: none;
      align-self: center;
      width: 14px;
      height: 14px;
      margin-left: 6px;
      color: var(--kd-off);
    }

    .stale-mark svg {
      display: block;
      width: 100%;
      height: 100%;
    }

    .temperature,
    .humidity {
      position: relative;
    }

    .temperature .stale-mark {
      position: absolute;
      top: -3px;
      right: 0;
      width: 12px;
      height: 12px;
      margin: 0;
    }

    .humidity .stale-mark {
      position: absolute;
      top: -5px;
      right: -2px;
      width: 11px;
      height: 11px;
      margin: 0;
    }

    /* Stale value: dimmed, never coloured (CURRENT_SPEC.md, Chybějící data). */
    .temperature.stale,
    .humidity.stale {
      color: var(--kd-off);
    }

    /*
     * Lower part: info rows | blind panel | blind presets. The blind panel is as tall as the
     * info rows (5 × --row-h), so it starts at the CO₂ row.
     */
    .lower {
      display: grid;
      grid-template-columns: minmax(0, 1fr) var(--col) var(--preset-col);
      align-items: stretch;
      column-gap: var(--cover-gap);
    }

    /*
     * Info rows: two equally wide columns, values on the left and micro trends on the right
     * (CURRENT_SPEC.md, Room Card). The temperature trend spans the Topení and Klimatizace rows.
     */
    .info {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      grid-template-rows: var(--row-h) var(--row-h) var(--group-gap) var(--row-h) var(--row-h) var(--window-h);
      column-gap: var(--info-gap);
      min-width: 0;
      font-size: var(--row-font);
      font-variant-numeric: tabular-nums;
    }

    /* CO₂ and PM2.5: one touch target over both rows (52 px). */
    .air-block {
      grid-column: 1 / -1;
      grid-row: 1 / span 2;
      display: grid;
      grid-template-rows: var(--row-h) var(--row-h);
      min-width: 0;
    }

    /* Row 3 is the gap between the air rows and the Topení / Klimatizace / window rows. */
    /*
     * Topení + Klimatizace: one touch target over both rows. It may grow into the faded start
     * of the temperature trend (up to 40 % of the trend column) so a target such as
     * "WindFree · 22 °C" stays whole, and sits above the trend.
     */
    .slot-hvac {
      grid-column: 1 / -1;
      grid-row: 4 / span 2;
      justify-self: start;
      /* At least the whole left column, so no tap falls into a gap. */
      min-width: calc((100% - var(--info-gap)) / 2);
      max-width: calc((100% - var(--info-gap)) / 2 * 1.4 + var(--info-gap));
    }

    /* Text only for screen readers. */
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    .hvac {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-rows: var(--row-h) var(--row-h);
    }

    .slot-temperature-trend {
      grid-column: 2;
      grid-row: 4 / span 2;
    }

    /* Two classes: .system-row (later, same weight) would otherwise reset the height to one row. */
    .system-row.slot-window {
      position: relative;
      /* At least the left column, but free to grow to the right (the empty cell next to it) so a label with the conflict dot never gets cut. */
      grid-column: 1 / -1;
      grid-row: 6;
      justify-self: start;
      min-width: calc((100% - var(--info-gap)) / 2);
      max-width: 100%;
      height: var(--window-h);
    }

    /* The icon and text sit like in the other rows; the extra height and the area below form the touch target. */
    .slot-window .row-main {
      align-self: flex-start;
    }

    .system-row.slot-window::after {
      content: "";
      position: absolute;
      inset: 0 0 calc(var(--window-h) - 44px) 0;
    }

    /*
     * CO₂ / PM2.5: icon and value, then the trend. The trend starts at a fixed distance from the
     * left edge (--air-text + gap), under the end of even the shortest value ("2 µg/m³"), so
     * it always continues right behind the value instead of at a distant column.
     */
    .air-row {
      display: grid;
      grid-template-columns: var(--air-text) minmax(0, 1fr);
      column-gap: var(--info-gap);
      align-items: stretch;
      min-width: 0;
      height: var(--row-h);
    }

    .system-row {
      display: flex;
      min-width: 0;
      height: var(--row-h);
      color: var(--row-color);
    }

    .row-main {
      display: flex;
      align-items: center;
      gap: var(--icon-gap);
      min-width: 0;
      height: var(--row-h);
    }

    .row-icon {
      display: flex;
      width: var(--icon);
      height: var(--icon);
      flex: 0 0 var(--icon);
      align-items: center;
      justify-content: center;
    }

    .row-icon svg {
      display: block;
      width: var(--icon);
      height: var(--icon);
    }

    .row-icon ha-icon {
      display: flex;
      --mdc-icon-size: var(--icon);
    }

    /*
     * Value or label and its unit / target. When both do not fit, the unit or target wraps onto
     * a second line that is clipped, so a number is never cut in the middle.
     */
    .row-text {
      display: flex;
      flex-wrap: wrap;
      align-content: flex-start;
      column-gap: 0.3em;
      min-width: 0;
      height: var(--row-h);
      overflow: hidden;
    }

    .row-label,
    .row-unit {
      line-height: var(--row-h);
      white-space: nowrap;
    }

    .row-label {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* Open window against heating or cooling: a small orange dot after "Otevřeno". */
    .conflict-dot {
      align-self: center;
      width: 6px;
      height: 6px;
      margin-left: 2px;
      border-radius: 50%;
      background: var(--kd-warning);
      opacity: 0.85;
    }

    .system-row.strong .row-label {
      font-weight: 500;
    }

    .row-unit {
      color: var(--kd-label);
      font-weight: 400;
    }

    /*
     * Micro trend: stretches over its cell; the dot is HTML so it stays round. The right
     * padding keeps the end of the trend (edge of the dot) 1.5 × the panel–preset gap away
     * from the blind panel: --panel-gap is the distance from the panel to the preset glyph
     * (the rail is 27/32 of the icon), the dot sticks out 2.5 px beyond the padding.
     */
    .trend-button {
      display: block;
      width: 100%;
      height: 100%;
      min-width: 0;
    }

    .spark {
      --panel-gap: calc(var(--cover-gap) + (var(--preset-col) - var(--preset-icon) * 0.84375) / 2);
      display: block;
      box-sizing: border-box;
      width: 100%;
      height: 100%;
      padding: 5px calc(var(--panel-gap) * 1.5 - var(--cover-gap) + 2.5px) 5px 3px;
    }

    /*
     * Trends reach left under the end of the value and its unit and fade out there over most
     * of their width, so the line seems to grow out of the value and the text above it stays
     * readable.
     */
    .spark {
      -webkit-mask-image: linear-gradient(to right, transparent, #000 80%);
      mask-image: linear-gradient(to right, transparent, #000 80%);
    }

    .slot-temperature-trend {
      width: calc(100% + var(--trend-reach));
      margin-left: calc(-1 * var(--trend-reach));
    }

    .slot-temperature-trend .spark {
      width: 100%;
      margin-left: 0;
    }

    /* The value and its unit stay above the trend and never wrap (CO₂: "656 ppm"). */
    .air-row .row-main {
      position: relative;
      z-index: 1;
    }

    .air-row .row-text {
      flex-wrap: nowrap;
      overflow: visible;
    }

    /* The number is as heavy as "Plán" in the Topení row (the unit stays regular). */
    .air-row .row-label {
      flex: none;
      overflow: visible;
      font-weight: 500;
    }

    .spark.stale {
      opacity: 0.35;
    }

    .spark.loading {
      color: var(--kd-off);
      animation: loading 1.4s ease-in-out infinite alternate;
    }

    @keyframes loading {
      from {
        opacity: 0.35;
      }
      to {
        opacity: 0.8;
      }
    }

    .trend-button .spark {
      padding-top: 7px;
      padding-bottom: 7px;
    }

    .spark-plot {
      position: relative;
      display: block;
      width: 100%;
      height: 100%;
    }

    .spark-plot svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
    }

    .spark-dot {
      position: absolute;
      width: 5px;
      height: 5px;
      margin: -2.5px 0 0 -2.5px;
      border-radius: 50%;
      background: currentColor;
    }

    /*
     * One column of three icon buttons to the right of the blind panel, in the order Den,
     * Stín, Tma, each a third of the panel height. Dim grey; the icon that matches the state
     * of the blind changes its colour to muted champagne, nothing else (no square, no frame).
     * While a preset is on its way its icon fades between the two colours and back until the
     * blind arrives. They are pressed by a long press or a double tap; while the button is held
     * the icon takes on the lit colour.
     */
    .presets {
      display: flex;
      flex-direction: column;
    }

    .preset {
      position: relative;
      display: flex;
      flex: 1 1 0;
      align-items: center;
      justify-content: center;
      width: 100%;
      min-height: 0;
      border-radius: 10px;
      color: var(--preset-idle);
      transition: color 220ms ease-out;
      touch-action: manipulation;
      user-select: none;
      -webkit-user-select: none;
      -webkit-touch-callout: none;
    }

    .preset svg {
      position: relative;
      display: block;
      width: var(--preset-icon);
      height: var(--preset-icon);
      transition: transform 120ms ease-out;
    }

    /* Invisible touch target of 44 px in width: reaches into the gap to the panel and the card padding. */
    .preset::before {
      content: "";
      position: absolute;
      inset: 0 calc(var(--preset-col) - 44px + var(--cover-gap)) 0 calc(-1 * var(--cover-gap));
    }

    .preset:active svg {
      transform: scale(0.92);
    }

    .preset:active {
      animation: hold 550ms linear forwards;
    }

    /* The icon that matches the state of the blind. */
    .preset[aria-pressed="true"] {
      color: var(--preset-on);
    }

    /* Preset on its way: the icon colour goes there and back until the blind arrives. */
    .preset.pending {
      animation: preset-tint 1.3s ease-in-out infinite alternate;
    }

    @keyframes preset-tint {
      from {
        color: var(--preset-idle);
      }
      to {
        color: var(--preset-on);
      }
    }

    /* Blind unavailable: buttons stay focusable but dim; a tap only explains why. */
    .preset.unavailable {
      color: var(--kd-preset-unavailable);
    }

    .preset.unavailable:active svg {
      transform: none;
    }

    .preset.unavailable:active {
      animation: none;
    }

    /* "Podržte nebo klepněte dvakrát" after a single tap, to the left of the button. */
    .preset-hint {
      position: absolute;
      z-index: 3;
      top: 50%;
      right: calc(100% + 8px);
      padding: 6px 10px;
      border-radius: 10px;
      background: var(--kd-hint-bg);
      box-shadow: var(--kd-hint-shadow);
      color: var(--kd-hint-text);
      font-size: 13px;
      font-weight: 500;
      line-height: 18px;
      white-space: nowrap;
      transform: translateY(-50%);
      animation: hint-in 160ms ease-out;
      pointer-events: none;
    }

    /* Script failed: red ring around the button, a short shake, the reason in a red bubble. */
    .preset.failed {
      box-shadow: inset 0 0 0 1.5px var(--kd-alert);
      color: var(--kd-alert);
    }

    .preset.failed svg {
      animation: shake 360ms ease-in-out;
    }

    .preset-hint.error {
      border: 1px solid var(--kd-alert);
    }

    @keyframes shake {
      20%,
      60% {
        transform: translateX(-3px);
      }
      40%,
      80% {
        transform: translateX(3px);
      }
    }

    @keyframes hint-in {
      from {
        opacity: 0;
        transform: translate(6px, -50%);
      }
    }

    /* Preset sent: the icon pops once. */
    .preset.sent svg {
      animation: sent 600ms ease-out;
    }

    @keyframes hold {
      from {
        color: var(--preset-idle);
      }
      to {
        color: var(--preset-on);
      }
    }

    @keyframes sent {
      0% {
        transform: scale(1.22);
      }
      100% {
        transform: scale(1);
      }
    }

    .cover-panel {
      display: block;
      min-width: 0;
      height: 100%;
    }

    /* While the blind moves, its top rail pulses softly. */
    .cover-panel.moving .rail {
      animation: rail 900ms ease-in-out infinite alternate;
    }

    @keyframes rail {
      to {
        opacity: 0.25;
      }
    }

    .cover-panel svg {
      display: block;
      width: 100%;
      height: 100%;
    }

    /* The sheet from the bottom of the kit (one look in every card): its colours are the Klima ones. */
    kd-sheet {
      --hdk-sheet-text: var(--kd-text);
      --hdk-accent: var(--kd-sky);
    }

    /* Topení | Klimatizace in the HVAC popup: ARIA tabs that look like the segmented control of the kit (a capsule, the
       selected tab a thumb in --hdk-seg-thumb; DASHBOARD_UX_SYSTEM.md, Segmentový ovladač; uživatel 16. 11. 2026: „Q289
       dark V4, light V0“), so both switches of the popup look the same. */
    .segmented {
      display: grid;
      grid-auto-columns: 1fr;
      grid-auto-flow: column;
      box-sizing: border-box;
      min-height: 48px;
      margin: 0 0 4px;
      padding: 3px;
      border-radius: 999px;
      background: var(--hdk-track);
    }

    .segment {
      min-height: 44px;
      border-radius: 999px;
      color: var(--hdk-seg-text);
      font-size: 17px;
      font-weight: 400;
      line-height: 22px;
      text-align: center;
    }

    .segment[aria-selected="true"] {
      background: var(--hdk-seg-thumb);
      box-shadow: 0 2px 6px rgb(0 0 0 / 30%);
      color: var(--hdk-seg-selected);
      font-weight: 600;
    }

    /* The popup Topení / Klimatizace and the room history are on the system blue and the shared tiles of the kit
       (paletteStyles), the same as in the card Dům (one visual language, DASHBOARD_UX_SYSTEM.md). */
    kd-climate,
    .history-sheet {
      --hdk-accent: var(--hdk-blue);
      --hdk-tile-text: var(--kd-text);
      color: var(--kd-text);
    }

    .sheet-message {
      margin: 16px 0;
      color: var(--kd-label);
      font-size: 14px;
    }

    .sheet-message.error {
      color: var(--kd-warning);
    }

    .sheet-label {
      margin: 16px 0 8px;
      color: var(--kd-label);
      font-size: 13px;
    }

    .options {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }

    .option {
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 56px;
      padding: 8px 12px;
      border: 1px solid var(--kd-fill-border);
      border-radius: 16px;
      background: var(--kd-fill);
      color: var(--kd-text);
      font-size: 15px;
    }

    .option-icon {
      display: flex;
      width: 28px;
      height: 28px;
      flex: 0 0 28px;
      align-items: center;
      justify-content: center;
      color: var(--tone);
    }

    /* Room detail (CURRENT_SPEC.md, Sjednocení s Energií a Domem): the switch of the period, two charts under each other and
       the rows of the room in the list of the kit. A chart keeps its height while it loads, so the parts under it do not jump. */
    .detail-period {
      display: block;
      margin: 0 0 12px;
    }
    .detail-chart {
      min-height: 290px;
    }
    .detail-chart.double {
      min-height: 588px;
    }
    .detail-chart + .detail-chart {
      margin-top: 8px;
    }
    .detail-list {
      margin-top: 16px;
    }
    .detail-row {
      cursor: pointer;
    }
    .option-text {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .list-option .option-hint.detail-state {
      font-size: 15px;
      line-height: 20px;
    }
    .detail-list .list-option {
      box-sizing: border-box;
    }
    .detail-cover-icon {
      color: var(--kd-label);
    }

    /* Lists in popups (Kvalita vzduchu, Okna, Větrací režim) follow the kit, Seznam: one group of rows with a 12 px
       radius and a separator between rows; the name is 17 px, the secondary text 13 px, the value 17 px. */
    .list-options {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
      border-radius: 12px;
      background: var(--kd-fill);
      overflow: hidden;
    }

    .list-option {
      width: 100%;
      min-height: 56px;
      padding: 8px 16px;
      border: 0;
      border-radius: 0;
      background: transparent;
      font-size: 17px;
      text-align: left;
    }

    .list-option + .list-option {
      border-top: 1px solid var(--kd-fill-border);
    }

    /* Focus ring inside the row, in the contrast colour of the card, with the group's rounded corners kept. */
    .list-option:focus-visible {
      outline: 2px solid var(--kd-sky);
      outline-offset: -2px;
      border-radius: 0;
    }

    .list-option:first-child:focus-visible {
      border-radius: 12px 12px 0 0;
    }

    .list-option:last-child:focus-visible {
      border-radius: 0 0 12px 12px;
    }

    .list-option:first-child:last-child:focus-visible {
      border-radius: 12px;
    }

    .list-option:active:not(:disabled) {
      background: rgb(118 118 128 / 18%);
    }

    /* Chevron: the row opens a detail (kit, Seznam). */
    .list-chevron {
      flex: none;
      margin-left: -4px;
      color: var(--kd-label);
      font-size: 22px;
      line-height: 1;
    }

    /* A missing value is neutral grey, never the colour of a real value (CURRENT_SPEC.md, Chybějící data). */
    .no-data {
      color: var(--kd-label);
    }

    .list-option .option-hint,
    .static-row .vent-co2 {
      font-size: 13px;
      line-height: 18px;
    }

    /* Okna: state and duration under the name ("Otevřeno · 12 min"), in the colour of the state. */
    .list-option .window-state {
      font-size: 15px;
      line-height: 20px;
    }

    .option-text {
      flex: 1;
    }

    .list-value {
      margin-left: auto;
      font-size: 17px;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    /* Větrací režim: fakta bez ovládání jako jedna skupina s oddělovačem (kit, Seznam), ne dlaždice jako klikací řádky. */
    .static-list {
      border-radius: 12px;
      background: var(--kd-fill);
    }

    .static-row {
      box-sizing: border-box;
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 56px;
      padding: 8px 16px;
      color: var(--kd-text);
      font-size: 17px;
    }

    .static-row + .static-row {
      border-top: 1px solid var(--kd-fill-border);
    }

    /* Větrací režim: tabulka místností. Popisek řádku a tři stejně široké sloupce hodnot přes celou šířku popupu
       (uživatel 5. 11. 2026: „ať jsou rovnoměrně na celou šířku popupu“); třetí sloupec je za běhu kolečko. */
    .vent-summary {
      min-height: 44px;
      flex-wrap: wrap;
      column-gap: 12px;
      row-gap: 0;
    }

    /* A long label (en, sv) keeps its line; the time moves under it instead of squeezing it. */
    .vent-summary .option-text {
      flex: 0 0 auto;
    }

    .vent-ends {
      margin-left: auto;
      color: var(--kd-label);
      font-size: 15px;
    }

    .vent-table {
      --vent-cols: minmax(92px, 1.3fr) repeat(3, minmax(0, 1fr));
      container-type: inline-size;
      padding: 6px 16px 8px;
      border-top: 1px solid var(--kd-fill-border);
    }

    .vent-head,
    .vent-room {
      display: grid;
      grid-template-columns: var(--vent-cols);
      align-items: baseline;
      font-size: 15px;
      line-height: 22px;
      font-variant-numeric: tabular-nums;
    }

    /* The lines of a room are cells of the grid of the room. */
    .vent-room-main {
      display: contents;
    }

    .vent-line {
      display: contents;
    }

    .vent-line > :first-child {
      grid-column: 1;
    }

    .vent-q {
      color: var(--kd-label);
      font-size: 13px;
      line-height: 22px;
    }

    .vent-num {
      text-align: right;
      white-space: nowrap;
    }

    .vent-head {
      min-height: 16px;
      color: var(--kd-label);
      font-size: 13px;
      line-height: 16px;
      align-items: end;
    }

    /* The head stays on one line (a longer text such as +180 min or "do 420 ppm" may run over the edge of its column). */
    .vent-head .vent-num {
      overflow: visible;
      white-space: nowrap;
    }

    /* The head of the ring column ends at the same right edge as the ring and the values after the end (uživatel 5. 11. 2026: „Kolečko je potřeba víc vpravo aby to bylo vyvážené“). */
    .vent-head .vent-num.ring-head {
      justify-self: end;
      text-align: right;
    }

    /* On a narrow popup (320 px) the labels are 12 px, the label column is narrower so that the headers keep a gap of 12 px,
       and the column of the ring has no room for the unit (the label of the CO₂ row says ppm). */
    @container (max-width: 319px) {
      .vent-head,
      .vent-room {
        grid-template-columns: minmax(86px, 1.3fr) repeat(3, minmax(0, 1fr));
      }

      .vent-q,
      .vent-head {
        font-size: 12px;
      }

      .vent-head .ring-unit {
        display: none;
      }
    }

    .vent-room + .vent-room {
      margin-top: 4px;
      padding-top: 4px;
      border-top: 1px solid var(--kd-fill-border);
    }

    .vent-room-head {
      grid-column: 1 / -1;
      display: flex;
      align-items: baseline;
      gap: 8px;
      height: 22px;
      font-size: 17px;
      font-weight: 500;
    }

    /* "okno zavřené" beside the name of a room whose window was closed while the mode runs (the ring is grey). */
    .vent-note {
      color: var(--kd-label);
      font-size: 13px;
      font-weight: 400;
      line-height: 1;
    }

    /* The ring of the kit stands at the right end of the third value column, centred on the three lines under the name; its colours are the card's. */
    kd-ring {
      --hdk-ring-text: var(--kd-text);
      grid-column: 4;
      grid-row: 2 / span 3;
      align-self: center;
      justify-self: end;
    }

    /* Větrací režim: řádek místnosti, druhý řádek je CO₂ od začátku do teď. */
    .vent-co2 {
      color: var(--kd-label);
      font-size: 13px;
      font-variant-numeric: tabular-nums;
    }

    .timer-foot.error {
      color: var(--kd-warning);
      font-size: 14px;
    }

    /* Ukončit: normální tlačítko ze společného jazyka, 48 px, kapsle (rozhodnutí 27. 10.). */
    .vent-end {
      display: block;
      width: 100%;
      min-height: 48px;
      margin: 8px 0 0;
      border-radius: 24px;
      background: rgb(118 118 128 / 24%);
      color: var(--kd-text);
      font-size: 17px;
      text-align: center;
    }

    /* What airing does to the humidity: the verdict, and under it the two numbers it comes from. */
    .vent-effect {
      display: flex;
      flex-direction: column;
      gap: 2px;
      margin: 0 4px 12px;
      color: var(--kd-label);
      font-size: 15px;
      line-height: 20px;
    }

    .vent-effect strong {
      color: var(--kd-text);
      font-size: 17px;
      font-weight: 600;
      line-height: 22px;
    }

    /* The next 24 hours in the popup Venku. */
    .forecast {
      margin-top: 16px;
    }

    .forecast-head {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      margin: 0 4px 6px;
      font-size: 15px;
      line-height: 20px;
    }

    .forecast-rain {
      color: var(--kd-label);
    }

    .forecast-chart {
      display: block;
      max-width: 100%;
    }

    .vent-start {
      background: #0a6ed1;
      color: #ffffff;
      font-weight: 600;
    }
    .vent-end.vent-start:active:not(:disabled) {
      background: #095fb5;
    }

    .vent-end:active:not(:disabled) {
      background: rgb(118 118 128 / 38%);
    }

    .vent-end:disabled {
      color: var(--kd-label);
    }

    /* A failed command: the text of the button says so, the button stays active (a new tap tries again). */
    .vent-end.error {
      color: var(--kd-alert-popup);
    }

    /* Fokus jen programově (po zániku štítku Větrací režim), bez rámečku. */
    .summary:focus,
    .dashboard-header:focus,
    .room:focus {
      outline: none;
    }

    .option-icon ha-icon {
      display: flex;
      --mdc-icon-size: 24px;
    }

    .option-icon svg {
      display: block;
      width: 22px;
      height: 22px;
    }

    .option-text {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .option-hint {
      color: var(--kd-label);
      font-size: 11px;
      line-height: 14px;
    }

    .option[aria-pressed="true"] {
      border-color: color-mix(in srgb, var(--tone) 70%, transparent);
      background: color-mix(in srgb, var(--tone) 18%, transparent);
    }

    .option:disabled {
      opacity: 0.45;
    }

    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    /* Summary chip that opens the popup for the rooms it names: 44 px high touch target, the chip stays 30 px
       (44 px button - 2 x 13 px margin = the 18 px line; the chip's own 6 px padding makes the 30 px). */
    .chip-open {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 44px;
      margin: -13px -12px -13px -9px;
      padding: 13px 12px 13px 9px;
      border-radius: 22px;
      color: inherit;
      font: inherit;
      text-align: left;
    }

    /* Big temperature in a ring (Topení / Klimatizace popup). */
    .dial {
      display: flex;
      justify-content: center;
      margin: 4px 0 0;
    }

    .end-button {
      display: flex;
      flex: 0 0 44px;
      width: 44px;
      height: 44px;
      align-items: center;
      justify-content: center;
      border-radius: 22px;
      color: var(--kd-label);
    }

    .end-button[aria-pressed="true"] {
      background: color-mix(in srgb, var(--kd-sky) 20%, transparent);
      color: var(--kd-text);
    }

    .dim {
      opacity: 0.4;
    }

    .timer-foot {
      min-height: 36px;
      margin: 8px 4px 0;
      color: var(--kd-label);
      font-size: 13px;
      line-height: 18px;
    }

    /* „Historie místnosti – 24 h“ (history.hours): readout and chart 1:1 in CSS pixels. */
    .chart-wrap {
      margin: 0 -2px;
      padding: 0 2px;
      border-radius: 12px;
      touch-action: pan-y;
      user-select: none;
      -webkit-user-select: none;
    }

    .chart-wrap:focus-visible {
      outline: 2px solid var(--kd-sky);
      outline-offset: 2px;
    }

    .readout {
      display: grid;
      gap: 2px;
      min-height: 52px;
      margin: 12px 0;
    }

    .readout.single {
      min-height: 0;
    }

    /* Value (and humidity) on the left, the time on the right: the number does not jump when the time gets longer ("včera 22:15"). */
    .readout-main {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
      font-variant-numeric: tabular-nums;
    }

    .readout-values {
      display: flex;
      align-items: baseline;
      gap: 14px;
      min-width: 0;
    }

    .readout-time {
      flex: none;
      color: var(--kd-label);
      font-size: 15px;
      text-align: right;
    }

    .readout-temp {
      font-size: 22px;
      font-weight: 600;
      line-height: 28px;
      white-space: nowrap;
    }

    .readout-unit {
      color: var(--kd-label);
      font-size: 15px;
      font-weight: 400;
    }

    /* Humidity is the thinner blue line of the chart: a sample of that line stands for the missing label. */
    .readout-hum {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: var(--kd-humidity);
      font-size: 15px;
      white-space: nowrap;
    }

    .readout-abs {
      color: var(--kd-label);
    }

    .readout-swatch {
      width: 14px;
      border-top: 2px solid currentColor;
    }

    .readout-hum.pm25 {
      color: var(--kd-pm25);
    }

    .readout-systems {
      display: flex;
      flex-wrap: wrap;
      gap: 2px 14px;
      font-size: 13px;
      line-height: 20px;
    }

    .readout-system {
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }

    .readout-icon,
    .readout-icon svg {
      display: block;
      width: 16px;
      height: 16px;
    }

    .chart {
      display: block;
      overflow: visible;
      max-width: 100%;
      height: auto;
      font-family: inherit;
    }

    @media (prefers-reduced-motion: reduce) {
      .preset.sent svg,
      .preset.failed svg,
      .preset:active,
      .preset.pending,
      .preset-hint,
      .spark.loading,
      .cover-panel.moving .rail {
        animation: none;
      }

      /* Without the colour change, a held preset is lit and one on its way is half-lit. */
      .preset:active {
        color: var(--preset-on);
      }

      .preset.pending {
        color: color-mix(in srgb, var(--preset-idle), var(--preset-on));
      }

      .preset svg {
        transition: none;
      }
    }

    @container room (max-width: 364px) {
      .room {
        padding: 14px;
        --col: 52px;
        --preset-col: 32px;
        --preset-icon: 28px;
        --trend-reach: 14px;
      }
    }
`
], hr = " ";
function Rn(i) {
  if (!i || ct(i.state.toLowerCase()))
    return;
  const t = Number.parseFloat(i.state);
  return Number.isFinite(t) ? t : void 0;
}
function vi(i, t) {
  return i === void 0 ? "" : `· ${t.half(i)}${hr}°C`;
}
function cr(i, t, e, n, o, s) {
  const a = s.t.heatingMode, r = i?.state.toLowerCase(), l = t?.state.toLowerCase(), d = l === void 0 || ct(l), h = Rn(e), c = to(r, l, h);
  if (c === "off")
    return { label: a.off, color: v.off, active: !1, extra: "", unknown: !1, overlay: "off", waves: 0 };
  if (d || r === void 0 || ct(r))
    return { label: "––", color: v.label, active: !1, extra: "", unknown: !0, waves: 0 };
  const m = Gn(Rn(n), o);
  if (c === "schedule")
    return { label: a.schedule, color: v.plan, active: !0, extra: vi(h, s), unknown: !1, overlay: "schedule", waves: m };
  if (c === "manual") {
    const b = h === Ci ? "boost" : "manual";
    return { label: a.manual, color: v.warning, active: !0, extra: vi(h, s), unknown: !1, overlay: "manual", override: b, waves: m };
  }
  return { label: t?.state ?? "––", color: v.warning, active: !0, extra: "", unknown: !1, waves: m };
}
function je(i, t) {
  let e = "unknown", n, o;
  if (i && !ct(i.state.toLowerCase())) {
    const a = i.state.toLowerCase(), r = String(i.attributes.preset_mode ?? "none").toLowerCase();
    a === "off" ? e = "off" : a === "cool" ? e = r === "wind_free" ? "wind_free" : "cool" : a === "dry" ? e = "dry" : a === "fan_only" ? e = "fan" : a === "heat" ? e = "heat" : (a === "auto" || a === "heat_cool") && (e = "auto"), e !== "off" && e !== "unknown" && e !== "wind_free" && r !== "none" && r !== "" && (n = zs(r)), o = St(i.attributes.temperature);
  }
  const s = ["cool", "wind_free", "dry", "heat", "auto"].includes(e);
  return {
    mode: e,
    label: n ?? t.t.climateMode[e],
    color: Li[e],
    active: e !== "off" && e !== "unknown",
    extra: s ? vi(o, t) : "",
    unknown: e === "unknown"
  };
}
function ur(i, t) {
  const e = i.unknown ? t.t.unknownState : i.label;
  return i.extra ? `${e} ${i.extra.replace(/^·\s*/, "")}` : e;
}
function Ce(i, t) {
  return i.length <= 2 ? i.join(", ") : t.t.summaryChips.rooms(i.length);
}
function Ie(i, t) {
  return i.windows.filter((e) => t(e.entity)?.state.toLowerCase() === "on");
}
function He(i, t, e) {
  return cr(
    t(i.heating?.climate),
    t(i.heating?.overlay),
    t(i.heating?.target),
    t(i.heating?.intensity),
    i.thresholds,
    e
  );
}
function co(i, t, e, n) {
  const o = Ie(i, t).length > 0, s = He(i, t, n), a = i.air_conditioner ? je(t(i.air_conditioner), n).mode : "unknown", r = !s.unknown && s.waves > 0 || a === "heat", l = a === "cool" || a === "wind_free", d = [];
  return o && r && d.push("window-heating"), o && l ? d.push("window-cooling") : l && e && d.push("cooling-cold"), d;
}
function pr(i, t, e, n) {
  const o = n.t.summaryChips, s = { "window-heating": [], "window-cooling": [], "cooling-cold": [] }, a = [], r = [], l = [], d = [];
  let h = 0;
  const c = [], m = new Map(i.map(($) => [$.name, Zn($, n.language)])), b = ($) => $.map((S) => m.get(S) ?? S);
  for (const $ of i) {
    for (const A of co($, t, e.has($.name), n))
      s[A].push($.name);
    const S = Ie($, t).length;
    S > 0 && a.push([$.name, S]);
    const L = He($, t, n);
    L.override === "boost" ? l.push($.name) : L.override === "manual" && r.push($.name), L.waves > 0 && (d.push($.name), h = Math.max(h, L.waves)), $.air_conditioner && je(t($.air_conditioner), n).active && c.push($.name);
  }
  const f = [], _ = [
    ["window-heating", "conflict-window"],
    ["window-cooling", "conflict-window"],
    ["cooling-cold", "conflict-cooling"]
  ];
  for (const [$, S] of _)
    s[$].length > 0 && f.push({
      kind: S,
      text: `${o.conflict[$]}: ${Ce(b(s[$]), n)}`,
      color: v.warning,
      spoken: `${o.conflictSpoken[$]}: ${b(s[$]).join(", ")}`,
      conflict: {
        reason: o.conflict[$],
        rooms: s[$],
        labels: b(s[$]),
        system: $ === "window-heating" ? "heating" : "climate"
      }
    });
  const w = a.reduce(($, [, S]) => $ + S, 0);
  return w > 0 && f.push({
    kind: "windows",
    text: o.windowsOpen(w),
    color: v.sky,
    spoken: `${o.windowsSpoken}: ${a.map(([$, S]) => S > 1 ? `${m.get($) ?? $} (${S})` : m.get($) ?? $).join(", ")}`
  }), r.length > 0 && f.push({
    kind: "manual",
    text: `${o.manual}: ${Ce(b(r), n)}`,
    color: v.warning,
    spoken: `${o.manualSpoken}: ${b(r).join(", ")}`,
    opens: { system: "heating", rooms: r }
  }), l.length > 0 && f.push({
    kind: "boost",
    text: `${o.boost}: ${Ce(b(l), n)}`,
    color: v.warning,
    spoken: `${o.boostSpoken}: ${b(l).join(", ")}`,
    opens: { system: "heating", rooms: l }
  }), d.length > 0 && f.push({
    kind: "heating",
    text: o.heating(o.rooms(d.length)),
    color: v.warning,
    spoken: `${o.heatingSpoken}: ${b(d).join(", ")}`,
    waves: h,
    opens: { system: "heating", rooms: d }
  }), c.length > 0 && f.push({
    kind: "climate",
    text: `${o.climate}: ${Ce(b(c), n)}`,
    color: v.cool,
    spoken: `${o.climateSpoken}: ${b(c).join(", ")}`,
    opens: { system: "climate", rooms: c }
  }), f;
}
var fr = Object.defineProperty, U = (i, t, e, n) => {
  for (var o = void 0, s = i.length - 1, a; s >= 0; s--)
    (a = i[s]) && (o = a(t, e, o) || o);
  return o && fr(t, e, o), o;
};
const mr = 5 * 6e4, gr = 3e4, st = " ", vr = "––", br = 550, Fn = 400, $r = 700, yr = "(orientation: landscape) and (max-height: 600px)", wr = 30 * 6e4, Dn = 168, xr = 1600, kr = 5e3, Ki = class Ki extends it {
  constructor() {
    super(...arguments), this._i18n = gi("en"), this._starts = new Ja(() => this.requestUpdate()), this._hvacSelected = [], this._ventilationEnding = !1, this._announcement = "", this._ventRequest = 0, this._ventOn = !1, this._historyStatus = "loading", this._forecastAt = 0, this._historyHours = 24, this._moving = {}, this._appearance = new Ya(this, () => this._appearance.apply(this.hass)), this._trends = {}, this._trendsLoaded = !1, this._reported = {}, this._historyRequest = 0, this._scrubbing = !1, this._clock = 0, this._trendsLoading = !1, this._trendsStarted = !1, this._gesture = new qe(() => ({ holdMs: br, doubleTapMs: Fn })), this._pending = new Ga(() => this.dropMoving()), this._joinedWidth = 0, this._fonts = 0, this.handleFonts = () => {
      this._fonts++, this.fitJoined();
    }, this.chartPointer = (t) => {
      if (t.type === "pointerdown" && (this._scrubbing = !0), t.pointerType !== "mouse" && !this._scrubbing)
        return;
      const e = this._historyModel, n = t.currentTarget.querySelector("svg.chart");
      if (!e || !n)
        return;
      const o = n.getBoundingClientRect(), s = this.chartWidth();
      this._scrubTime = Ca((t.clientX - o.left) * s / Math.max(o.width, 1), s, e.range);
    }, this.chartPointerEnd = (t) => {
      this._scrubbing = !1, t.pointerType !== "mouse" && (this._scrubTime = void 0);
    }, this.chartPointerLeave = (t) => {
      t.pointerType === "mouse" && (this._scrubTime = void 0);
    }, this.chartKeydown = (t) => {
      const e = this._historyModel;
      if (!e)
        return;
      const { startMs: n, endMs: o } = e.range, s = this._scrubTime ?? o;
      if (t.key === "ArrowLeft" || t.key === "ArrowRight") {
        const a = s + (t.key === "ArrowLeft" ? -Pn : Pn);
        this._scrubTime = a >= o ? void 0 : Math.max(n, a);
      } else if (t.key === "Home")
        this._scrubTime = n;
      else if (t.key === "End")
        this._scrubTime = void 0;
      else
        return;
      t.preventDefault();
    }, this.handleResize = () => {
      this._sheet?.kind === "history" && this.requestUpdate();
    };
  }
  setConfig(t) {
    this._config = ea(t), this._trends = {}, this._trendsLoaded = !1, this._reported = {}, this._trendsStarted = !1, this._forecast = void 0, this._forecastAt = 0;
  }
  connectedCallback() {
    super.connectedCallback(), this._appearance.connect(), window.clearInterval(this._clockTimer), this._clockTimer = window.setInterval(() => {
      (this.anyWindowOpen() || this.ventilationOn()) && (this._clock = Date.now());
    }, gr), this._joinedObserver = new ResizeObserver(() => {
      const t = Math.round(this.getBoundingClientRect().width);
      t !== this._joinedWidth && (this._joinedWidth = t, window.requestAnimationFrame(() => this.fitJoined()));
    }), this._joinedObserver.observe(this), document.fonts?.addEventListener("loadingdone", this.handleFonts), this.requestUpdate();
  }
  fitJoined() {
    Mi(this.renderRoot, `${this._joinedWidth}|${this._fonts}`);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._joinedObserver?.disconnect(), this._joinedObserver = void 0, document.fonts?.removeEventListener("loadingdone", this.handleFonts), this._appearance.disconnect(), window.removeEventListener("resize", this.handleResize), this.flushClimate(), this._gesture.dispose();
    for (const t of [this._flashTimer, this._hintTimer, this._hintHideTimer])
      window.clearTimeout(t);
    this._pending.clear(), this._moving = {}, window.clearInterval(this._trendTimer), window.clearInterval(this._clockTimer), window.clearTimeout(this._endTimer), this._trendTimer = void 0, this._clockTimer = void 0, this._flashTimer = void 0, this._hintTimer = void 0, this._hintHideTimer = void 0, this._trendsStarted = !1;
  }
  shouldUpdate(t) {
    if (t.size === 1 && t.has("hass")) {
      const e = t.get("hass");
      return e?.themes?.darkMode !== this.hass?.themes?.darkMode || De(e) !== De(this.hass) || ["number_format", "time_format", "date_format"].some(
        (n) => e?.locale?.[n] !== this.hass?.locale?.[n]
      ) || this.hasRelevantEntityChanged(e);
    }
    return !0;
  }
  willUpdate(t) {
    t.has("hass") && this._pending.check(this.hass), this._appearance.apply(this.hass), this._i18n = gi(Ra(this._config?.language ?? "auto", this.hass), this.hass), this.lang !== this._i18n.language && (this.lang = this._i18n.language);
    const e = this.ventilationOn();
    e !== this._ventOn && (this._ventOn = e, this._ventilationEnding = !1, this._sheet?.kind === "ventilation" && (this._announcement = e ? "" : this._i18n.t.ventilation.ended, this.loadVentilation()));
  }
  updated(t) {
    if (this.fitJoined(), !this._trendsStarted && this.hass && this._config && (this._trendsStarted = !0, this.refreshTrends(), window.clearInterval(this._trendTimer), this._trendTimer = window.setInterval(() => {
      this.refreshTrends();
    }, mr)), this._focusPart && this._sheet?.kind === "history") {
      const e = this.renderRoot.querySelector(`[data-part="${this._focusPart}"]`);
      if (e && (this._focusPart = void 0, e.dataset.part !== "temperature")) {
        const n = this.renderRoot.querySelector("kd-sheet");
        Promise.resolve(n?.updateComplete).then(() => requestAnimationFrame(() => e.scrollIntoView({ block: "start" })));
      }
    }
    this._focusSegment && (this.renderRoot.querySelector(`.segment[data-system="${this._focusSegment}"]`)?.focus(), this._focusSegment = void 0);
  }
  anyWindowOpen() {
    return (this._config?.rooms ?? []).some((t) => Ie(t, (e) => this.getState(e)).length > 0);
  }
  hasRelevantEntityChanged(t) {
    if (!t || !this.hass || !this._config)
      return !0;
    for (const e of Ns(this._config)) {
      const n = t.states[e], o = this.hass.states[e];
      if (n?.state !== o?.state || n?.last_updated !== o?.last_updated || !Fs(n?.attributes, o?.attributes))
        return !0;
    }
    return !1;
  }
  getCardSize() {
    return 2 + (this._config?.rooms.length ?? 1) * 5;
  }
  render() {
    if (!this._config)
      return p;
    const t = ee(this.entityState(this._config.houseModeEntity) ?? ""), e = t === ee(this._config.houseModes.summer), n = e || t === ee(this._config.houseModes.winter), o = this.trendAxes(this._config), s = Date.now(), a = this.renderTopTiles(s), r = pr(
      this._config.rooms,
      (d) => this.getState(d),
      this.coldRooms(e, n, s),
      this._i18n
    ), l = a !== p || r.length > 0;
    return u`
      <ha-card>
        <div class="dashboard">
          ${l ? u`<header class="dashboard-header">
                ${a} ${this.renderSummary(r)}
              </header>` : p}
          <div class="rooms n${Math.min(this._config.rooms.length, 4)}">
            ${this._config.rooms.map(
      (d, h) => this.renderRoom(d, h, e, n, o, s)
    )}
          </div>
        </div>
        ${this.renderSheet(e, n, s)}
        <div class="sr-only" role="status" aria-live="polite">${this._announcement}</div>
      </ha-card>
    `;
  }
  /** Names of the rooms whose status is "Chladno" (for the conflict "cooling although cold"). */
  coldRooms(t, e, n) {
    const o = /* @__PURE__ */ new Set();
    for (const s of this._config?.rooms ?? []) {
      const a = s.thresholds.stale_minutes;
      Qe(
        {
          temperature: this.reading(s.temperature, a, n),
          humidity: this.reading(s.humidity, a, n),
          co2: this.reading(s.carbon_dioxide, a, n),
          pm25: this.pm25Reading(s, n)
        },
        t,
        e,
        s,
        this._i18n.t
      ).id === "cold" && o.add(s.name);
    }
    return o;
  }
  /**
   * One axis per quantity for the whole house (CURRENT_SPEC.md, Historie a grafy), so the
   * same value is drawn at the same height in every room.
   */
  trendAxes(t) {
    const e = (n) => t.rooms.map((o) => {
      const s = n(o);
      return s ? this._trends[s] : void 0;
    });
    return {
      temperature: ni(e((n) => n.temperature), Xt(t.trends, "temperature")),
      co2: ni(e((n) => n.carbon_dioxide), Xt(t.trends, "co2")),
      pm25: ni(e((n) => n.pm25), Xt(t.trends, "pm25"))
    };
  }
  // ---------------------------------------------------------------- header
  /**
   * What is known about the outside now: the temperature, the weather in words, the range of the day, the rain, the
   * humidity, the air and the illuminance (`light`: undefined without the entity, `null` when it has no number).
   */
  outsideFacts() {
    const t = this._config?.outside;
    if (!t)
      return;
    const { t: e, whole: n } = this._i18n, o = er(this._forecast, Date.now()), s = this.numberState(t.minimum) ?? o?.low, a = this.numberState(t.maximum) ?? o?.temperature, r = this.numberState(t.rain_probability) ?? o?.probability, l = r !== void 0 ? this._i18n.percent(n(r)) : o?.rain !== void 0 && o.rain > 0 ? `${this._i18n.one(o.rain)}${st}mm` : void 0, d = this.numberState(t.pm25), h = this.entityState(t.weather)?.toLowerCase(), c = this._config.thresholds, m = d === void 0 ? void 0 : d >= c.pm25_critical ? { label: e.airLevel.poor, color: v.alert } : d >= c.pm25_warning ? { label: e.airLevel.moderate, color: v.warning } : { label: e.airLevel.good, color: "var(--kd-text)" };
    return {
      temperature: this.numberState(t.temperature),
      condition: h === void 0 ? void 0 : e.weatherState[h],
      range: s !== void 0 && a !== void 0 ? `${n(s)}–${n(a)}${st}°C` : void 0,
      rain: l,
      humidity: this.numberState(t.humidity),
      air: m,
      light: t.illuminance ? this.numberState(t.illuminance) ?? null : void 0
    };
  }
  /**
   * The top row (uživatel 14. 11. 2026: „Q230 B“): two tiles of the kit beside each other, "Venku" and "Větrací režim",
   * each with its name, its state in words and a chevron into its popup. A tile without data is left out and the other
   * takes the whole row.
   */
  renderTopTiles(t) {
    const { t: e, whole: n } = this._i18n, o = this.outsideFacts(), s = o ? [o.condition, o.range, o.rain === void 0 ? void 0 : `☂${st}${o.rain}`].filter((f) => f !== void 0) : [], a = o !== void 0 && (o.temperature !== void 0 || s.length > 0 || o.air !== void 0), r = o?.temperature === void 0 ? e.outside.title : `${e.outside.title} ${n(o.temperature)}${st}°C`, l = s.join(" · "), d = o?.light === void 0 ? void 0 : `${o.light === null ? vr : n(o.light)}${st}lx`, c = a || d !== void 0 ? u`<kd-tile
          class="outside-tile"
          kind="open"
          state="idle"
          .name=${r}
          .text=${l}
          .corner=${d ?? ""}
          .label=${[r, l, d === void 0 ? "" : `${e.outside.illuminance} ${o?.light === null ? e.unknownValue : d}`, e.outside.spoken].filter(Boolean).join(". ")}
          @hdk-open=${(f) => this.openHouseSheet("outside", f)}
        ></kd-tile>` : p, m = this.ventilationState();
    let b = p;
    if (m !== void 0) {
      const f = m === "on", _ = this._config.ventilationEntity, w = this._starts.of(this.hass, _), $ = this._config.ventilationTimerEntity, S = $ ? Date.parse(String(this.getState($)?.attributes.finishes_at ?? "")) : NaN, L = (T) => new Date(T).toDateString() === new Date(t).toDateString() ? this._i18n.time(T) : `${this._i18n.day(T)} ${this._i18n.time(T)}`, A = f ? [`${e.ventilation.running}${w === void 0 ? "" : ` ${ke(Math.max(0, (t - w) / 6e4))}`}`, ...Number.isFinite(S) ? [e.ventilation.until(this._i18n.time(S))] : []].join(" · ") : [e.ventilation.off, ...w === void 0 ? [] : [e.ventilation.lastAt(L(w))]].join(" · ");
      b = u`<kd-tile
        class="vent-tile ${f ? "on" : "off"}"
        kind="open"
        state=${f ? "on" : "off"}
        .name=${e.ventilation.title}
        .text=${A}
        .label=${`${e.ventilation.title}. ${A}. ${f ? e.summaryChips.ventilationSpoken : e.summaryChips.ventilationOffSpoken}`}
        @hdk-open=${(T) => this.openVentilationSheet(T)}
      ></kd-tile>`;
    }
    return c === p && b === p ? p : u`<div class="top-tiles ${c !== p && b !== p ? "" : "single"}">${c}${b}</div>`;
  }
  /** A popup of the whole house (Venku): it has no room; the first one stands in. */
  openHouseSheet(t, e) {
    const n = this._config?.rooms[0];
    n && this.openSheet(t, n, e);
  }
  /** The popup "Venku": what the tile says, row by row, with the humidity also as grams of water in the air. */
  renderOutsideBody() {
    const { t, whole: e } = this._i18n, n = this.outsideFacts() ?? {}, o = n.temperature !== void 0 && n.humidity !== void 0 ? Mt(n.temperature, n.humidity) : void 0, s = [];
    return n.temperature !== void 0 && s.push([t.outside.temperature, `${this._i18n.one(n.temperature)}${st}°C`]), n.condition !== void 0 && s.push([t.outside.weather, n.condition]), n.range !== void 0 && s.push([t.outside.today, n.range]), n.rain !== void 0 && s.push([t.outside.rain, n.rain]), n.humidity !== void 0 && s.push([t.outside.humidity, jt([this._i18n.percent(e(n.humidity)), ...o === void 0 ? [] : [`${this._i18n.one(o)}${st}g/m³`]])]), n.air !== void 0 && s.push([t.outside.air, u`<span style=${`color: ${n.air.color}`}>${n.air.label}</span>`]), typeof n.light == "number" && s.push([t.outside.illuminance, `${e(n.light)}${st}lx`]), u`<div class="static-list outside-list" role="group" aria-label=${t.outside.title}>
        ${s.map(([a, r]) => u`<div class="static-row"><span class="option-text"><span>${a}</span></span><span class="list-value">${r}</span></div>`)}
      </div>
      ${or(ir(this._forecast, Date.now()), this.chartWidth(), this._i18n)}`;
  }
  /** House summary chips: only what differs from a quiet house (CURRENT_SPEC.md, Dashboard Domov). */
  renderSummary(t) {
    if (t.length === 0)
      return p;
    const e = t.filter((a) => a.conflict !== void 0), n = t.filter((a) => a.conflict === void 0), { t: o } = this._i18n, s = e.length === 0 ? p : u`<section class="attention" aria-label=${o.summaryChips.needsYou}>
            <h2 class="section-label">${jt([o.summaryChips.needsYou, String(e.length)])}</h2>
            <div class="options list-options attention-list">
              ${e.map((a) => {
      const r = a.conflict, l = r.labels.length <= 2 ? r.labels.join(", ") : o.summaryChips.rooms(r.labels.length);
      return u`<button
                  type="button"
                  class="plain-button option list-option attention-row"
                  title=${a.spoken}
                  aria-haspopup="dialog"
                  @click=${(d) => this.openGroupSheet(r.system, r.rooms, d)}
                >
                  <span class="attention-icon" aria-hidden="true">!</span>
                  <span class="option-text">
                    <span>${l}</span>
                    <span class="option-hint attention-reason">${se(r.reason)}</span>
                  </span>
                  <span class="list-chevron" aria-hidden="true">›</span>
                </button>`;
    })}
            </div>
          </section>`;
    return u`${s}${n.length === 0 ? p : u`<ul class="summary" aria-label=${this._i18n.t.summary}>
      ${n.map((a) => {
      const r = this.summaryIcon(a), l = a.opens;
      return l && l.rooms.length > 0 ? u`<li class="chip" style=${`--chip-color: ${a.color}`}>
            <button
              type="button"
              class="plain-button chip-open"
              title=${a.spoken}
              aria-label=${`${a.text}. ${a.spoken}`}
              aria-haspopup="dialog"
              @click=${(d) => this.openGroupSheet(l.system, l.rooms, d)}
            >
              <span class="chip-icon" aria-hidden="true">${r}</span>${a.text}
            </button>
          </li>` : u`<li class="chip" style=${`--chip-color: ${a.color}`} title=${a.spoken} aria-label=${a.spoken}>
          <span class="chip-icon" aria-hidden="true">${r}</span>${a.text}
        </li>`;
    })}
    </ul>`}`;
  }
  /** The icon of a summary chip (window, air conditioner, heating option or waves). */
  summaryIcon(t) {
    return t.kind === "windows" || t.kind === "conflict-window" ? oi(t.color, !1) : t.kind === "climate" || t.kind === "conflict-cooling" ? Pe("cool", t.color, !1) : t.kind === "manual" || t.kind === "boost" ? la(t.kind === "boost" ? "boost" : "heat") : Oe(t.waves ?? 3, !1);
  }
  // ------------------------------------------------------------------ room
  renderRoom(t, e, n, o, s, a) {
    const r = t.thresholds.stale_minutes, l = this.reading(t.temperature, r, a), d = this.reading(t.humidity, r, a), h = this.reading(t.carbon_dioxide, r, a), c = this.pm25Reading(t, a), { t: m } = this._i18n, b = Qe({ temperature: l, humidity: d, co2: h, pm25: c }, n, o, t, m), f = Mt(l.value, d.value), _ = ($) => b.cause === $ ? `color: ${b.color}` : p, w = co(t, ($) => this.getState($), b.id === "cold", this._i18n);
    return u`
      <div class="room-cell"><article
        class="room ${!t.cover && !t.hasCo2 && !t.hasPm25 ? "compact" : ""}"
        aria-label=${this.roomLabel(t)}
      >
        <div class="room-head">
        <div class="room-id">
        ${this.renderTitle(t, e)}
        <div class="status-line">
          <span
            class="status-dot"
            style=${b.kind === "unknown" ? `border: 1.5px solid ${v.off}` : `background: ${b.color}`}
          ></span>
          <span style=${`color: ${b.color}; font-weight: ${b.kind === "normal" ? 400 : 500}`}>
            ${se(b.label)}
          </span>
        </div>
        </div>
        <div class="measurements">
          <button
            type="button"
            class="plain-button temperature ${l.stale ? "stale" : ""}"
            style=${_("temperature")}
            ?disabled=${!t.temperature}
            title=${this.staleTitle(l) ?? p}
            aria-label=${m.temperatureLabel(
      this.roomLabel(t),
      l.value === void 0 ? void 0 : this._i18n.one(l.value),
      this.staleSpoken(l),
      this.historyPeriod()
    )}
            @click=${($) => this.openSheet("history", t, $)}
          >
            ${l.value === void 0 ? u`<span class="missing">––</span>` : u`${this._i18n.one(l.value)}<span class="temperature-unit">${st}°C</span>${this.staleMark(l)}`}
          </button>
          <button
            type="button"
            class="plain-button humidity ${d.stale ? "stale" : ""}"
            style=${_("humidity")}
            ?disabled=${!t.humidity}
            title=${this.staleTitle(d) ?? p}
            aria-label=${m.humidityLabel(
      this.roomLabel(t),
      d.value === void 0 ? void 0 : `${this._i18n.percent(Math.round(d.value))}${f === void 0 ? "" : `, ${this._i18n.one(f)} g/m³`}`,
      this.staleSpoken(d)
    )}
            aria-haspopup="dialog"
            @click=${($) => this.openSheet("history", t, $)}
          >
            ${d.value === void 0 ? u`<span class="missing">––</span>` : u`<span>${this._i18n.percent(Math.round(d.value))}${this.staleMark(d)}</span>${f === void 0 ? p : u`<span class="humidity-abs">${this._i18n.one(f)}${st}g/m³</span>`}`}
          </button>
        </div>
        </div>
        <div class="lower">
          <div class="info">
            ${this.renderAirBlock(t, e, h, c, s)}
            ${this.renderHvac(t, n, e)}
            ${this.renderTemperatureTrend(t, l, s.temperature)}
            ${this.renderWindow(t, e, w, a)}
          </div>
          ${t.cover ? this.renderCover(t, t.cover) : u`<div class="cover-panel" aria-hidden="true"></div>
                <div class="presets" aria-hidden="true"></div>`}
        </div>
      </article></div>
    `;
  }
  /** Room name; with `link` a button that opens the page or address (CURRENT_SPEC.md, Room Card). */
  renderTitle(t, e) {
    const n = `detail-description-${e}`;
    return u`
      <button
        type="button"
        class="plain-button room-title room-link"
        aria-haspopup="dialog"
        aria-describedby=${n}
        @click=${(o) => this.openSheet("history", t, o)}
      >
        <span class="room-name">${this.roomLabel(t)}</span><span class="room-chevron" aria-hidden="true">›</span>
      </button>
      <span class="sr-only" id=${n}>${this._i18n.t.sheet.openDetail}</span>
    `;
  }
  /**
   * The room link goes through Home Assistant's own action handling (navigate for a path,
   * url for a web address), the same as a tap action of a built-in card.
   */
  openLink(t) {
    const e = t.startsWith("/") ? { action: "navigate", navigation_path: t } : { action: "url", url_path: t };
    this.dispatchEvent(
      new CustomEvent("hass-action", {
        detail: { config: { tap_action: e }, action: "tap" },
        bubbles: !0,
        composed: !0
      })
    );
  }
  /** The room history period for screen readers: "24 hodin" (after "za"), "the last 24 hours". */
  historyPeriod() {
    return ti((this._config?.history.hours ?? 24) * 60, this._i18n.t);
  }
  /** The micro trend period for screen readers: "2 hodiny" (after "za"), "the last 2 hours". */
  trendPeriod() {
    return ti(this._config?.trends.minutes ?? 120, this._i18n.t);
  }
  /** Colour of a CO₂ / PM2.5 number: white, orange from the warning limit, red from the critical one; grey without a fresh value. */
  airColor(t, e, n) {
    return t.value === void 0 || t.stale ? v.label : t.value >= n ? v.alert : t.value >= e ? v.warning : v.white;
  }
  /**
   * CO₂ and PM2.5 are one touch target over both rows (52 px). It opens the room history with the CO₂ curve
   * and PM2.5 as the weaker dashed line (without a CO₂ sensor the PM2.5 curve is the main one). A sensor the room
   * does not have (`carbon_dioxide: false`) has no row; without both the place stays empty, so the rows below
   * keep their position (CURRENT_SPEC.md, Room Card).
   */
  renderAirBlock(t, e, n, o, s) {
    if (!t.hasCo2 && !t.hasPm25)
      return p;
    const { thresholds: a } = t, { t: r } = this._i18n, l = this._config.trends, d = (m, b, f, _, w, $) => {
      if (!b || !f)
        return;
      const S = _.value === void 0 ? void 0 : wn(this._trends[f], Xt(l, $));
      return r.airSensor(
        m,
        _.value === void 0 ? void 0 : `${this._i18n.whole(_.value)} ${w}`,
        S ? r.trendOver(r.trend[S], this.trendPeriod()) : void 0,
        this.staleSpoken(_)
      );
    }, h = [
      d("CO₂", t.hasCo2, t.carbon_dioxide, n, "ppm", "co2"),
      d("PM2.5", t.hasPm25, t.pm25, o, "µg/m³", "pm25")
    ].filter(Boolean).join("; "), c = `air-description-${e}`;
    return u`
      <button
        type="button"
        class="plain-button air-block"
        ?disabled=${!t.carbon_dioxide && !t.pm25}
        aria-haspopup="dialog"
        aria-describedby=${c}
        @click=${(m) => this.openSheet("history", t, m, "air")}
      >
        ${t.hasCo2 ? this.renderAirRow(
      "co2",
      t.carbon_dioxide,
      u`<ha-icon icon="mdi:molecule-co2"></ha-icon>`,
      n,
      "ppm",
      a.co2_warning,
      a.co2_critical,
      s.co2
    ) : p}
        ${t.hasPm25 ? this.renderAirRow(
      "pm25",
      t.pm25,
      aa(),
      o,
      "µg/m³",
      a.pm25_warning,
      a.pm25_critical,
      s.pm25
    ) : p}
      </button>
      <span class="sr-only" id=${c}>${r.airDescription(this.roomLabel(t), h, this.historyPeriod())}</span>
    `;
  }
  /**
   * One CO₂ / PM2.5 row inside the air block: icon and value in the left column, micro trend
   * in the right column. A stale value is grey, never orange or red.
   */
  renderAirRow(t, e, n, o, s, a, r, l) {
    const d = o.value !== void 0, h = this._i18n.whole(o.value ?? 0), c = this.airColor(o, a, r), m = v[t];
    return u`
      <div class="air-row slot-${t}" title=${this.staleTitle(o) ?? p}>
        <span class="row-main">
          <span class="row-icon" style=${`color: ${d && !o.stale ? m : v.off}`} aria-hidden="true">
            ${n}
          </span>
          <span class="row-text">
            ${d ? u`<span class="row-label" style=${`color: ${c}`}>${h}</span>
                  <span class="row-unit">${s}</span>${this.staleMark(o)}` : u`<span class="row-label" style=${`color: ${v.label}`}>––</span>`}
          </span>
        </span>
        ${d ? this.renderSpark(e, l, m, o.stale === !0) : p}
      </div>
    `;
  }
  /**
   * Temperature micro trend: in the trend column next to the Topení and Klimatizace rows and
   * as tall as both of them (CURRENT_SPEC.md, Room Card). Opens the 24 h room history.
   */
  renderTemperatureTrend(t, e, n) {
    if (!t.temperature || e.value === void 0)
      return p;
    const o = this.renderSpark(t.temperature, n, v.peach, e.stale === !0);
    if (o === p)
      return p;
    const s = wn(this._trends[t.temperature], Xt(this._config.trends, "temperature")), { t: a } = this._i18n;
    return u`
      <button
        type="button"
        class="plain-button trend-button slot-temperature-trend"
        aria-label=${a.temperatureTrendLabel(
      this.roomLabel(t),
      this.trendPeriod(),
      s ? a.trend[s] : void 0,
      this.historyPeriod()
    )}
        @click=${(r) => this.openSheet("history", t, r)}
      >
        ${o}
      </button>
    `;
  }
  /**
   * Micro trend (CURRENT_SPEC.md, Historie a grafy): the last `trends.minutes` (120) as one thin line
   * with a soft area and a dot at the latest sample, on the axis shared by the whole house.
   * It fades out to the left (text of the HVAC rows may run into it). Before the first
   * history arrives it is a dotted placeholder line; without history it is left out.
   */
  renderSpark(t, e, n, o) {
    if (!t)
      return p;
    if (!this._trendsLoaded)
      return u`<span class="spark loading" aria-hidden="true">
        <span class="spark-plot">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <line x1="2" y1="50" x2="98" y2="50" stroke="currentColor" stroke-width="1.6"
              stroke-linecap="round" stroke-dasharray="0.1 5" vector-effect="non-scaling-stroke"></line>
          </svg>
        </span>
      </span>`;
    const s = this._trends[t];
    if (!s || !e)
      return p;
    const a = sa(s, e).map(
      (c, m) => c === void 0 ? void 0 : { x: m / Math.max(1, s.length - 1) * 100, y: (1 - c) * 100 }
    ).filter((c) => c !== void 0);
    if (a.length < 2)
      return p;
    const r = a.map((c) => `${c.x.toFixed(2)},${c.y.toFixed(2)}`).join(" "), l = a[0], d = a[a.length - 1], h = `${r} ${d.x.toFixed(2)},100 ${l.x.toFixed(2)},100`;
    return u`<span class="spark ${o ? "stale" : ""}" style=${`color: ${n}`} aria-hidden="true">
      <span class="spark-plot">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon points=${h} fill="currentColor" fill-opacity="0.08"></polygon>
          <polyline
            points=${r}
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            vector-effect="non-scaling-stroke"
          ></polyline>
        </svg>
        <span
          class="spark-dot"
          style=${`left: ${d.x.toFixed(2)}%; top: ${d.y.toFixed(2)}%`}
        ></span>
      </span>
    </span>`;
  }
  // ------------------------------------------------------- Topení / Klimatizace
  /**
   * Both HVAC rows are one touch target (≥ 44 px). It always opens the popup of the primary
   * system (by House Mode); a segmented control there switches to the other one
   * (CURRENT_SPEC.md, Ovládání Topení a Klimatizace).
   */
  renderHvac(t, e, n) {
    const { t: o } = this._i18n, s = He(t, (b) => this.getState(b), this._i18n), a = je(this.getState(t.air_conditioner), this._i18n), r = (b) => this.renderSystemRow(Oe(s.unknown ? 0 : s.waves, s.unknown), s, b), l = (b) => this.renderSystemRow(Pe(a.mode, a.color, a.unknown), a, b), d = e ? ["climate", "heating"] : ["heating", "climate"], h = this.hvacTarget(t, d, { heating: !s.unknown && s.waves > 0, climate: a.active }), c = d.map((b) => `${o.system[b]} ${ur(b === "heating" ? s : a, this._i18n)}`).join(", "), m = `hvac-description-${n}`;
    return u`
      <button
        type="button"
        class="plain-button hvac slot-hvac"
        ?disabled=${!h}
        aria-describedby=${m}
        @click=${(b) => h ? this.openSheet(h, t, b) : void 0}
      >
        ${e ? l(!0) : r(!0)}
        ${e ? r(!1) : l(!1)}
      </button>
      <span class="sr-only" id=${m}>${o.hvacDescription(this.roomLabel(t), c, h)}</span>
    `;
  }
  /** The system the HVAC popup opens: the primary one, or the other when only that is configured. */
  /** The system a tap on the HVAC lines opens: the one that runs (a ventilation started on the air conditioner in winter opens Klimatizace), otherwise the first by the house mode. */
  hvacTarget(t, e, n) {
    const o = (a) => a === "heating" ? !!t.heating?.climate : !!t.air_conditioner, s = e.filter((a) => o(a) && n?.[a]);
    return s.length === 1 ? s[0] : e.find(o);
  }
  /**
   * One Topení or Klimatizace line. The state label always stays whole; the target may run
   * into the faded start of the temperature trend, and only when even that is not enough the
   * whole target wraps onto a hidden second line (never cut inside a number).
   */
  renderSystemRow(t, e, n) {
    return u`
      <span
        class="system-row ${n && e.active ? "strong" : ""}"
        style=${`--row-color: ${e.color}`}
      >
        <span class="row-main">
          <span class="row-icon">${t}</span>
          <span class="row-text">
            <span class="row-label">${e.label}</span>
            ${e.extra ? u`<span class="row-unit">${e.extra}</span>` : p}
          </span>
        </span>
      </span>
    `;
  }
  // ---------------------------------------------------------------- window
  /** One window: open / closed / unknown and, when open, for how many minutes (since the recorder shows it open; a restart does not count). */
  windowState(t, e) {
    const o = this.getState(t)?.state.toLowerCase();
    if (o === void 0 || ct(o))
      return { state: "unknown" };
    if (o !== "on")
      return { state: "closed" };
    const s = this._starts.of(this.hass, t);
    return { state: "open", minutesOpen: s === void 0 ? void 0 : Math.max(0, (e - s) / 6e4) };
  }
  /**
   * The window row (CURRENT_SPEC.md, Vizuální pravidla): one row also for a room with several
   * windows. Any open window makes the room open ("Otevřeno", or "Otevřena 2" with two or more
   * open) with the time of the one open longest; all closed is "Zavřeno"; none open and one
   * unknown is "––" (unknown is never taken as closed). The conflict dot sits right after the
   * label and takes the place of the "·" before the time, so on a narrow card the time is what
   * gives way, never the dot.
   */
  renderWindow(t, e, n, o) {
    const { t: s } = this._i18n, a = t.windows.map((A) => ({ window: A, ...this.windowState(A.entity, o) })), r = a.filter((A) => A.state === "open"), l = r.length > 0, d = !l && (a.length === 0 || a.some((A) => A.state === "unknown")), h = t.windows.length > 1, c = l ? v.sky : v.label, m = l ? r.length > 1 ? s.window.openCount(r.length) : s.window.open : d ? "––" : s.window.closed, b = r.map((A) => A.minutesOpen).filter((A) => A !== void 0), f = b.length > 0 ? Math.max(...b) : void 0, _ = n.includes("window-heating") ? s.window.conflict.heating : n.includes("window-cooling") ? s.window.conflict.cooling : void 0, w = `window-description-${e}`, $ = f === void 0 ? void 0 : xn(f, s);
    let S;
    if (!h)
      S = s.window.spokenSingle(d ? "unknown" : l ? "open" : "closed", $);
    else if (l) {
      const A = r.map((T) => this.windowName(t, T.window)).join(", ");
      S = r.length === 1 ? s.window.spokenOneOpen(A, $) : s.window.spokenManyOpen(A, $);
    } else
      S = d ? s.window.spokenUnknown : s.window.spokenAllClosed;
    const L = t.windows[0]?.entity;
    return u`
      <button
        type="button"
        class="plain-button system-row slot-window ${l ? "strong" : ""}"
        style=${`--row-color: ${c}`}
        ?disabled=${!L}
        aria-haspopup="dialog"
        aria-describedby=${w}
        @click=${(A) => this.openSheet("history", t, A, "windows")}
      >
        <span class="row-main">
          <span class="row-icon">${oi(d ? v.off : c, d)}</span>
          <span class="row-text">
            <span class="row-label">${m}</span>
            ${_ ? u`<span class="conflict-dot" aria-hidden="true"></span>` : p}
            ${f === void 0 ? p : u`<span class="row-unit window-duration"
                  >${`${_ ? "" : `${st}·${st}`}${ke(f)}`}</span
                >`}
          </span>
        </span>
      </button>
      <span class="sr-only" id=${w}>${s.window.description(this.roomLabel(t), S, _, h)}</span>
    `;
  }
  /** Name of a window in the "Okna" popup: from the YAML, otherwise "Okno 1", "Window 1", … */
  windowName(t, e) {
    const n = We(e.name, this._i18n.language);
    if (n !== void 0) return n;
    const o = this._i18n.t.window.defaultName(t.windows.indexOf(e) + 1);
    return t.windows.length === 1 ? o.replace(/\s*1$/, "") : o;
  }
  /** The rows of the room detail under its charts: Topení, Klimatizace, every window, the blind and the link of the room. */
  renderDetailRows(t, e) {
    const { t: n } = this._i18n, o = t.heating?.climate ? He(t, (l) => this.getState(l), this._i18n) : void 0, s = t.air_conditioner ? je(this.getState(t.air_conditioner), this._i18n) : void 0, a = (l, d, h) => u`<button
      type="button"
      class="plain-button option list-option detail-row"
      data-system=${l}
      @click=${() => this.openSystemFromDetail(l, t)}
    >
      <span class="option-icon" aria-hidden="true">${d}</span>
      <span class="option-text">
        <span>${n.system[l]}</span>
        <span class="option-hint detail-state" style=${`color: ${h.active ? h.color : "var(--kd-label)"}`}
          >${h.unknown ? u`<span aria-hidden="true">––</span><span class="sr-only">${n.unknownValue}</span>` : jt([h.label, ...h.extra ? [h.extra.replace(/^·\s*/, "")] : []])}</span
        >
      </span>
      <span class="list-chevron" aria-hidden="true">›</span>
    </button>`, r = t.link;
    return u`
      <div class="options list-options detail-list">
        ${o ? a("heating", Oe(o.unknown ? 0 : o.waves, o.unknown), o) : p}
        ${s ? a("climate", Pe(s.mode, s.color, s.unknown), s) : p}
        ${t.windows.map((l, d) => {
      const { state: h, minutesOpen: c } = this.windowState(l.entity, e), m = h === "unknown", b = h === "open" ? v.sky : v.label;
      return u`<div class="option list-option window-option" data-part=${d === 0 ? "windows" : p}>
            <span class="option-icon" aria-hidden="true">${oi(m ? v.off : b, m)}</span>
            <span class="option-text">
              <span>${this.windowName(t, l)}</span>
              <span class="option-hint window-state" style=${`color: ${b}`}>
                ${m ? u`<span aria-hidden="true">––</span><span class="sr-only">${n.unknownValue}</span>` : jt([h === "open" ? n.window.open : n.window.closed, ...c === void 0 ? [] : [ke(c)]])}
              </span>
            </span>
          </div>`;
    })}
        ${t.cover ? this.renderDetailCover(t, t.cover) : p}
        ${r ? u`<button type="button" class="plain-button option list-option detail-row" data-part="link" @click=${() => {
      this.closeSheet(!1), this.openLink(r);
    }}>
              <span class="option-text"><span>${r.startsWith("/") ? n.sheet.linkPage : n.sheet.linkWeb}</span></span>
              <span class="list-chevron" aria-hidden="true">›</span>
            </button>` : p}
      </div>
    `;
  }
  /**
   * The blind in the room detail: one row with its state in words; it opens the standard cover dialog of Home Assistant
   * (uživatel 14. 11. 2026: „Puvodni cover popup na tom pohledu na zaluzie se mi libil vice. Ty 2 slidery vodorovne jsou
   * horsi nez ty standardni svisle.“). The presets stay on the room card.
   */
  renderDetailCover(t, e) {
    const { t: n } = this._i18n, o = this.getState(e), s = o?.state.toLowerCase(), a = s !== void 0 && !ct(s), r = a ? St(o?.attributes.current_position) : void 0, l = a ? St(o?.attributes.current_tilt_position) : void 0, d = r !== void 0 && l !== void 0, h = t.presets.find((m) => Je(r, l, m, this.tolerance())), c = a ? h ? kn(h, n, this._i18n.language) : d ? jt([n.sheet.coverCustom, n.cover.position(Math.round(r), Math.round(l))]) : n.cover.unknown : n.cover.unavailable;
    return u`<button
      type="button"
      class="plain-button option list-option detail-row"
      data-part="cover"
      @click=${() => {
      this.closeSheet(!1), this.showMoreInfo(e);
    }}
    >
      <span class="option-icon detail-cover-icon" aria-hidden="true">${An(h?.icon ?? "shade")}</span>
      <span class="option-text">
        <span>${n.sheet.cover}</span>
        <span class="option-hint detail-state">${c}</span>
      </span>
      <span class="list-chevron" aria-hidden="true">›</span>
    </button>`;
  }
  // ------------------------------------------------------------ ventilation
  /** The ventilation mode: "on" or "off"; unknown, unavailable or unconfigured is undefined (no chip). */
  ventilationState() {
    const t = this.entityState(this._config?.ventilationEntity)?.toLowerCase();
    return t === "on" || t === "off" ? t : void 0;
  }
  ventilationOn() {
    return this.ventilationState() === "on";
  }
  /** The rooms of the mode: those with a blind, a window and a CO₂ sensor (Obývák with the garden door is not one). */
  ventilationRooms() {
    return (this._config?.rooms ?? []).filter((t) => t.cover && t.windows.length > 0 && t.carbon_dioxide);
  }
  /** The popup of the ventilation mode (it has no room; the first one stands in). */
  openVentilationSheet(t) {
    const e = this._config?.rooms[0];
    e && (this._ventilationEnding = !1, this._announcement = "", this.openSheet("ventilation", e, t), this.loadVentilation());
  }
  /**
   * The last run of the mode and, per room, the CO₂ at its start and end and whether a window was
   * open during it: from the history of Home Assistant (the mode over a week, then the CO₂ and the
   * windows over that run). Nothing is stored.
   */
  async loadVentilation() {
    const t = this.hass, e = this._config?.ventilationEntity;
    if (!t || !e)
      return;
    const n = ++this._ventRequest, o = Date.now();
    try {
      const s = await ge(t, [e], o - 168 * zt, o), a = da(s[e]);
      if (n !== this._ventRequest)
        return;
      if (!a) {
        this._vent = { rooms: [] };
        return;
      }
      const r = this.ventilationRooms(), l = a.end ?? o, d = r.flatMap((w) => [
        w.carbon_dioxide,
        w.temperature,
        w.humidity,
        ...w.windows.map(($) => $.entity)
      ]), h = (this._config?.ventilationSettleMinutes ?? 25) * 6e4, c = a.end === void 0 ? void 0 : a.end + h, m = await ge(
        t,
        d.filter((w) => w !== void 0),
        a.start - 30 * 6e4,
        c === void 0 ? l : Math.min(o, Math.max(l, c))
      );
      if (n !== this._ventRequest)
        return;
      const b = c !== void 0 && c <= o ? c : void 0, f = (w) => ({
        before: w(a.start),
        after: a.end === void 0 ? void 0 : w(a.end),
        settled: b === void 0 ? void 0 : w(b)
      }), _ = (w) => ($) => w === void 0 ? void 0 : $e(re(m[w], $));
      this._vent = {
        session: a,
        rooms: r.map((w) => {
          const $ = w.carbon_dioxide === void 0 ? void 0 : f(_(w.carbon_dioxide));
          return {
            name: w.name,
            opened: w.windows.some((S) => ha(m[S.entity], a.start, l)),
            start: $?.before,
            end: $e(re(m[w.carbon_dioxide ?? ""], l)),
            co2: $,
            temperature: w.temperature === void 0 ? void 0 : f(_(w.temperature)),
            // Absolute humidity (g/m³) from the recorded temperature and relative humidity of the room.
            humidity: w.temperature === void 0 || w.humidity === void 0 ? void 0 : f((S) => Mt(_(w.temperature)(S), _(w.humidity)(S)))
          };
        })
      };
    } catch (s) {
      console.error("Klima Dashboard: the ventilation history could not be loaded", s), n === this._ventRequest && (this._vent = { rooms: [], failed: !0 });
    }
  }
  /**
   * The ventilation popup (CURRENT_SPEC.md, Větrací režim). While the mode runs: how long it has
   * run, the latest end, the rooms with an open window (CO₂ from the start to now and how far to
   * the goal), whether the windows can be closed and an estimate of the minutes left. After it
   * ended: the last run (start–end) with the rooms whose window was open. Nothing is stored; the
   * start values come from the history.
   */
  renderVentilationBody(t) {
    const { t: e } = this._i18n, n = e.ventilation, o = this._config, s = this.ventilationOn(), a = o?.ventilationCo2Target ?? 500, r = o?.ventilationCo2Full ?? 420, l = this._vent, d = l?.session, h = u`<span class="no-data" aria-hidden="true">––</span><span class="sr-only">${e.unknownValue}</span>`, c = this._sheetError, m = o?.ventilationTimerEntity, b = this.getState(m), f = b?.state.toLowerCase() === "active" ? Date.parse(String(b.attributes.finishes_at ?? "")) : Number.NaN, _ = Number.isNaN(f) || f <= t ? void 0 : f, w = this._starts.of(this.hass, o?.ventilationEntity), $ = w === void 0 ? void 0 : Math.max(0, (t - w) / 6e4), S = this.ventilationRooms().flatMap((C) => {
      const j = l?.rooms.find((F) => F.name === C.name), R = Ie(C, (F) => this.getState(F)).length > 0;
      if (!R && !j?.opened)
        return [];
      const K = this.getState(C.carbon_dioxide), Y = s ? $e(K?.state) : j?.end, yt = j?.start, Nt = yt !== void 0 && Y !== void 0 ? ca(yt, Y, a, r) : void 0;
      return [{ room: C, startValue: yt, live: Y, steps: Nt, open: R }];
    }), L = o?.ventilationSettleMinutes ?? 25, A = d?.end !== void 0 && t >= d.end + L * 6e4, T = s ? [n.before, e.chart.now] : [n.before, n.after, A ? n.settledShort(L) : e.chart.now], M = s ? T : [n.before, n.after, A ? n.settledAfter(L) : e.chart.now], k = (C) => {
      const j = l?.rooms.find((F) => F.name === C.room.name), R = C.steps === void 0 ? void 0 : Math.min(100, Math.floor(C.steps.done * 100)), K = [
        { label: n.quantity.co2, entity: C.room.carbon_dioxide, triple: j?.co2, live: $e(this.getState(C.room.carbon_dioxide)?.state), digits: !1 },
        { label: n.quantity.temperature, entity: C.room.temperature, triple: j?.temperature, live: ii(this.getState(C.room.temperature)?.state), digits: !0 },
        {
          label: n.quantity.humidity,
          entity: C.room.temperature !== void 0 && C.room.humidity !== void 0 ? C.room.humidity : void 0,
          triple: j?.humidity,
          live: Mt(ii(this.getState(C.room.temperature)?.state), ii(this.getState(C.room.humidity)?.state)),
          digits: !0
        }
      ].filter((F) => F.entity).map((F) => {
        const wt = s ? [F.triple?.before, F.live] : [F.triple?.before, F.triple?.after, A ? F.triple?.settled : F.live];
        return {
          label: F.label,
          shown: wt.map((xt) => xt === void 0 ? void 0 : F.digits ? this._i18n.one(xt) : this._i18n.whole(xt))
        };
      }), Y = C.steps?.closable === !0, yt = [
        s && R !== void 0 ? `${n.done} ${this._i18n.percent(R)}${Y ? `, ${n.closable}` : ""}` : void 0,
        ...K.map((F) => n.lineSpoken(F.label, F.shown.map((wt, xt) => `${M[xt]} ${wt ?? e.unknownValue}`).join(", ")))
      ].filter((F) => F !== void 0).join(". "), Nt = C.open ? Y ? v.fresh : v.warning : v.label;
      return u`<div class="vent-room ${s ? "with-ring" : ""}" role="group" aria-label=${n.roomSpoken(this.roomLabel(C.room), yt)}>
        <div class="vent-room-main" aria-hidden="true">
          <div class="vent-room-head">
            ${this.roomLabel(C.room)}${s && !C.open ? u`<span class="vent-note">${n.windowClosed}</span>` : p}
          </div>
          ${K.map(
        (F) => u`<div class="vent-line">
              <span class="vent-q">${F.label}</span>
              ${F.shown.map((wt) => u`<span class="vent-num">${wt ?? u`<span class="no-data">––</span>`}</span>`)}
            </div>`
      )}
        </div>
        ${s ? u`<kd-ring
              aria-hidden="true"
              fraction=${(R ?? 0) / 100}
              size="40"
              stroke="6"
              num=${R === void 0 ? "––" : String(R)}
              style=${`--hdk-ring-fill: ${R === void 0 ? v.label : Nt}; grid-row: 2 / span ${K.length}`}
            ></kd-ring>` : p}
      </div>`;
    }, I = S.length === 0 ? p : u`<div class="vent-table" role="group" aria-label=${n.title}>
            <div class="vent-head" aria-hidden="true">
              <span class="vent-q"></span>
              ${T.map((C) => u`<span class="vent-num">${C}</span>`)}
              ${s ? u`<span class="vent-num ring-head">↓ ${this._i18n.whole(r)}<span class="ring-unit"> ppm</span></span>` : p}
            </div>
            ${S.map(k)}
          </div>`;
    let E = p;
    return s ? E = u`
        <div class="static-row vent-summary">
          <span class="option-text">
            <span>
              ${n.running}
              ${$ === void 0 ? h : u`<span aria-hidden="true">${ke($)}</span
                    ><span class="sr-only">${xn($, e)}</span>`}
            </span>
          </span>
          ${m === void 0 ? p : u`<span class="list-value vent-ends">${n.endsBy} ${_ === void 0 ? h : this._i18n.time(_)}</span>`}
        </div>` : d && (E = u`
        <div class="static-row vent-summary">
          <span class="option-text"><span>${n.last}</span></span>
          <span class="list-value">${new Date(d.start).toDateString() === new Date(t).toDateString() ? p : `${this._i18n.day(d.start)} `}${this._i18n.time(d.start)}${d.end === void 0 ? p : u`–${this._i18n.time(d.end)}`}</span>
        </div>`), u`
      ${this.renderAiringEffect()}
      ${!s && !d ? p : u`<div class="static-list" role="group" aria-label=${n.title}>${E}${I}</div>`}
      ${!s && !d && l !== void 0 ? u`<p class="timer-foot">${n.never}</p>` : p}
      ${s ? u`<button
              type="button"
              class="plain-button vent-end ${c ? "error" : ""}"
              ?disabled=${this._ventilationEnding}
              aria-busy=${this._ventilationEnding ? "true" : "false"}
              @click=${() => {
      this.switchVentilation("turn_off");
    }}
            >
              ${c ?? (this._ventilationEnding ? n.ending : n.end)}
            </button>
            ${c ? u`<span class="sr-only" role="alert">${c}</span>` : p}` : l === void 0 ? p : u`<button
                type="button"
                class="plain-button vent-end vent-start ${c ? "error" : ""}"
                ?disabled=${this._ventilationEnding}
                aria-busy=${this._ventilationEnding ? "true" : "false"}
                @click=${() => {
      this.switchVentilation("turn_on");
    }}
              >
                ${c ?? (this._ventilationEnding ? n.starting : n.start)}
              </button>
              ${c ? u`<span class="sr-only" role="alert">${c}</span>` : p}`}
    `;
  }
  /** "Ukončit": turns the mode off; Home Assistant switches the fans off and returns the slats (kit, Home Assistant: větrací režim). */
  /**
   * What airing does to the humidity now (uživatel 14. 11. 2026: „Q231 1,2,3,4“): the absolute humidity outside against the
   * average of the rooms of the mode, both to one decimal; lower outside dries the air, higher makes it more humid.
   */
  renderAiringEffect() {
    const t = this.outsideFacts(), e = Mt(t?.temperature, t?.humidity), n = this.ventilationRooms().flatMap((l) => {
      const d = Mt(this.numberState(l.temperature), this.numberState(l.humidity));
      return d === void 0 ? [] : [d];
    });
    if (e === void 0 || n.length === 0)
      return p;
    const o = (l) => Math.round(l * 10) / 10, s = o(n.reduce((l, d) => l + d, 0) / n.length), a = this._i18n.t.ventilation, r = o(e) < s ? a.effect.dries : o(e) > s ? a.effect.wets : a.effect.keeps;
    return u`<p class="vent-effect"><strong>${r}</strong><span>${a.effectDetail(this._i18n.one(e), this._i18n.one(s))}</span></p>`;
  }
  /** Starts the mode (uživatel 14. 11. 2026: „Q232 A“) or ends it; the popup stays and shows the new state once Home Assistant reports it. */
  async switchVentilation(t) {
    const e = this._config?.ventilationEntity;
    if (!(!e || !this.hass || this._ventilationEnding)) {
      this._ventilationEnding = !0, this._sheetError = void 0;
      try {
        await this.hass.callService(e.split(".")[0], t, { entity_id: e }), this.haptic("success"), window.clearTimeout(this._endTimer), this._endTimer = window.setTimeout(() => {
          this._ventilationEnding = !1;
        }, 1e4);
      } catch (n) {
        console.error("Klima Dashboard: switching the ventilation mode failed", n), this._sheetError = this._i18n.t.sheet.commandFailed, this._ventilationEnding = !1, this.haptic("failure");
      }
    }
  }
  // ----------------------------------------------------------------- cover
  renderCover(t, e) {
    const n = this.getState(e), o = n?.state.toLowerCase(), s = o !== void 0 && !ct(o), a = s ? St(n?.attributes.current_position) : void 0, r = s ? St(n?.attributes.current_tilt_position) : void 0, l = a !== void 0 && r !== void 0, d = o === "opening" || o === "closing", { t: h } = this._i18n, c = l ? h.cover.position(Math.round(a), Math.round(r)) : h.cover.unknown;
    return u`
      <button
        type="button"
        class="plain-button cover-panel ${d ? "moving" : ""}"
        aria-label=${h.cover.label(this.roomLabel(t), c, d)}
        @click=${() => this.showMoreInfo(e)}
      >
        <svg
          viewBox="0 0 ${Ee} ${hi}"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          ${_s(a, r)}
        </svg>
      </button>
      <div class="presets" role="group" aria-label=${h.cover.presets(this.roomLabel(t))}>
        ${t.presets.map((m) => this.renderPreset(t, m, a, r, s))}
      </div>
    `;
  }
  renderPreset(t, e, n, o, s) {
    const a = this._moving[t.name], r = a === e.id, l = a === void 0 && Je(n, o, e, this.tolerance()), d = `${t.name}|${e.id}`, { t: h } = this._i18n, c = kn(e, h, this._i18n.language), m = this._hint?.key === d && this._hint.error === !0;
    return u`
      <button
        type="button"
        class="plain-button preset ${this._flash === d ? "sent" : ""} ${s ? "" : "unavailable"} ${r ? "pending" : ""} ${m ? "failed" : ""}"
        title=${c}
        aria-pressed=${l ? "true" : "false"}
        aria-busy=${r ? "true" : p}
        aria-disabled=${s ? "false" : "true"}
        aria-label=${m && this._hint?.spoken ? `${h.cover.preset(this.roomLabel(t), c, _n(e, h, this._i18n.language), s)} ${this._hint.text} ${this._hint.spoken}` : h.cover.preset(this.roomLabel(t), c, _n(e, h, this._i18n.language), s)}
        @pointerdown=${(b) => this.pressStart(b, t, e, s)}
        @pointerup=${() => this.pressEnd(t, e, s)}
        @pointercancel=${() => this.pressCancel()}
        @pointerleave=${() => this.pressCancel()}
        @contextmenu=${(b) => b.preventDefault()}
        @click=${(b) => {
      b.detail === 0 && (s ? this.applyPreset(t, e) : this.showUnavailable(d));
    }}
      >
        ${An(e.icon)}
        ${this._hint?.key !== d ? p : m ? u`<span class="preset-hint error" role="alert"
                >${this._hint.text}<span class="sr-only"> ${this._hint.spoken}</span></span
              >` : u`<span class="preset-hint" role="status">${this._hint.text}</span>`}
      </button>
    `;
  }
  pressStart(t, e, n, o) {
    t.button !== 0 || !o || this._gesture.start(() => {
      window.clearTimeout(this._hintTimer), this._hint = void 0, this.applyPreset(e, n);
    });
  }
  pressEnd(t, e, n) {
    const o = `${t.name}|${e.id}`;
    if (!n) {
      this.showUnavailable(o);
      return;
    }
    const s = this._gesture.tap(o, performance.now());
    if (s !== "none") {
      if (window.clearTimeout(this._hintTimer), s === "double") {
        this._hint = void 0, this.applyPreset(t, e);
        return;
      }
      this._hintTimer = window.setTimeout(() => {
        this._gesture.pending(o) && (this._gesture.forget(), this.showHint(o, this._i18n.t.cover.hint, "selection"));
      }, Fn);
    }
  }
  pressCancel() {
    this._gesture.cancel();
  }
  showUnavailable(t) {
    this._gesture.forget(), window.clearTimeout(this._hintTimer), this.showHint(t, this._i18n.t.cover.unavailable, "warning");
  }
  showHint(t, e, n, o) {
    this._hint = { key: t, text: e, ...o ? { spoken: o.spoken, error: !0 } : {} }, this.haptic(n), window.clearTimeout(this._hintHideTimer), this._hintHideTimer = window.setTimeout(() => {
      this._hint = void 0;
    }, o ? kr : xr);
  }
  /** Tolerance (±, %) within which the blind is in a preset (`covers.tolerance`). */
  tolerance() {
    return this._config?.covers.tolerance ?? 5;
  }
  async applyPreset(t, e) {
    if (!this.hass || !t.cover || !this._config)
      return;
    const n = this.entityState(t.cover)?.toLowerCase();
    if (n === void 0 || ct(n)) {
      this.showUnavailable(`${t.name}|${e.id}`);
      return;
    }
    this.startMoving(t, t.cover, e);
    try {
      const [o, s] = this._config.covers.script.split(".");
      await this.hass.callService(o, s, {
        entity: t.cover,
        pos: e.position,
        tilt: e.tilt
      }), this.haptic("success"), this._flash = `${t.name}|${e.id}`, window.clearTimeout(this._flashTimer), this._flashTimer = window.setTimeout(() => {
        this._flash = void 0;
      }, $r);
    } catch (o) {
      console.error("Klima Dashboard: the blind script failed", o), this.endMoving(t.name);
      const { cover: s } = this._i18n.t;
      this.showHint(`${t.name}|${e.id}`, s.failedHint, "failure", { spoken: s.failed(this.roomLabel(t)) });
    }
  }
  /**
   * Preset sent: its icon pulses until the blind has arrived at its position and tilt (or is unavailable), or nothing
   * has changed for `covers.stall_seconds` (the movement was stopped somewhere else). A blind that is already there
   * needs no pulsing. The lifecycle is the kit's (ha-dashboard-kit/pending, spec kitu, Odezva).
   */
  startMoving(t, e, n) {
    this._moving = { ...this._moving, [t.name]: n.id }, this._pending.start(t.name, this.hass, {
      entities: [e],
      done: (o) => this.arrived(o.states[e], n),
      stallMs: (this._config?.covers.stall_seconds ?? 5) * 1e3
    });
  }
  /** The blind is at the preset (and not moving), or it cannot say: the pulse ends. */
  arrived(t, e) {
    const n = t?.state.toLowerCase();
    return n === void 0 || ct(n) ? !0 : Je(
      St(t?.attributes.current_position),
      St(t?.attributes.current_tilt_position),
      e,
      this.tolerance()
    ) && n !== "opening" && n !== "closing";
  }
  endMoving(t) {
    this._pending.stop(t);
  }
  /** The rooms whose preset is no longer on its way stop pulsing. */
  dropMoving() {
    const t = Object.keys(this._moving).filter((e) => !this._pending.has(e));
    if (t.length) {
      const e = { ...this._moving };
      t.forEach((n) => delete e[n]), this._moving = e;
    }
  }
  /** Haptic feedback through the Home Assistant app (ignored in a plain browser). */
  haptic(t) {
    this.dispatchEvent(new CustomEvent("haptic", { detail: t, bubbles: !0, composed: !0 }));
  }
  // ----------------------------------------------------------------- sheet
  renderSheet(t, e, n) {
    const o = this._sheet;
    if (!o)
      return p;
    const { t: s } = this._i18n;
    if (o.kind === "history")
      return this.renderSheetFrame(
        this.roomLabel(o.room),
        this.roomStatusLabel(o.room, t, e, n),
        this.renderRoomDetail(o.room, t, n),
        "history-sheet"
      );
    if (o.kind === "ventilation")
      return this.renderSheetFrame(s.ventilation.title, void 0, this.renderVentilationBody(Date.now()));
    if (o.kind === "outside")
      return this.renderSheetFrame(s.outside.title, void 0, this.renderOutsideBody());
    const { title: a, sub: r } = this.hvacTitle(o.kind);
    return this.renderSheetFrame(a, r, this.renderHvacBody(o.room, o.kind, t));
  }
  /** The state of a room in words, as its card says it ("Příjemné", "Vydýchaný vzduch"). */
  roomStatusLabel(t, e, n, o) {
    const s = t.thresholds.stale_minutes;
    return Qe(
      {
        temperature: this.reading(t.temperature, s, o),
        humidity: this.reading(t.humidity, s, o),
        co2: this.reading(t.carbon_dioxide, s, o),
        pm25: this.pm25Reading(t, o)
      },
      e,
      n,
      t,
      this._i18n.t
    ).label;
  }
  /**
   * The room detail (CURRENT_SPEC.md, Sjednocení s Energií a Domem, Detail místnosti): the switch of the period, the chart
   * of the temperature with the humidity and the chart of CO₂ with PM2.5 under each other with one pointer of time, and
   * under them the heating, the air conditioner, the windows and the blind of the room.
   */
  renderRoomDetail(t, e, n) {
    const { t: o } = this._i18n, s = this._config?.history.hours ?? 24, a = t.hasCo2 ? "co2" : t.hasPm25 ? "pm25" : void 0, r = s === Dn ? p : u`<kd-segmented
            class="detail-period"
            .label=${o.sheet.period}
            .options=${[
      { value: String(s), label: o.sheet.hoursShort(s) },
      { value: String(Dn), label: o.sheet.week }
    ]}
            .value=${String(this._historyHours)}
            @hdk-select=${(m) => {
      m.stopPropagation(), this._historyHours = Number(m.detail.value), this._scrubTime = void 0, this.loadRoomHistory(t);
    }}
          ></kd-segmented>`, l = this._historyModel, d = this._historyStatus === "ready" && l !== void 0, h = d && !ri(l, "temperature") && (!a || !ri(l, a)), c = !d || h ? u`<section class="detail-chart ${a ? "double" : ""}" data-part="temperature">${this.renderHistoryBody(t, "temperature", e)}</section>` : u`<section class="detail-chart" data-part="temperature">${this.renderHistoryBody(t, "temperature", e)}</section>
            ${a ? u`<section class="detail-chart" data-part="air">${this.renderHistoryBody(t, a, e)}</section>` : p}`;
    return u`
      ${r} ${c}
      ${this.renderDetailRows(t, n)}
    `;
  }
  /** From the room detail to the popup Topení / Klimatizace of that room (the sheet stays, its content changes). */
  openSystemFromDetail(t, e) {
    this._historyRequest += 1, this._scrubTime = void 0, this._sheetError = void 0, this._sheet = { kind: t, room: e }, this._hvacSelected = this.hvacSelection(t);
  }
  /**
   * Popup frame in the style of an iOS sheet (CURRENT_SPEC.md, Detail místnosti): a grabber,
   * closes by ✕, a tap outside, Escape, or by pulling the top part down.
   */
  renderSheetFrame(t, e, n, o = "") {
    return u`<kd-sheet
      open
      .heading=${t}
      .sub=${e ?? ""}
      .closeLabel=${this._i18n.t.sheet.close}
      ?wide=${o === "history-sheet"}
      @hdk-close=${() => this.closeSheet()}
      ><div class="sheet ${o}">${n}</div></kd-sheet
    >`;
  }
  /** Title of the Topení / Klimatizace popup: the system, or both when the switch under it chooses one. */
  hvacTitle(t) {
    const e = this.sheetRooms();
    return { title: e.some((o) => o.heating?.climate) && e.some((o) => o.air_conditioner) ? this._i18n.t.sheet.hvac : this._i18n.t.system[t] };
  }
  /** Topení / Klimatizace controls: the segmented switch on top, then the panel of the chosen system. */
  renderHvacBody(t, e, n) {
    const o = this.sheetRooms(), s = o.filter((f) => f.heating?.climate), a = o.filter((f) => f.air_conditioner), r = n ? ["climate", "heating"] : ["heating", "climate"], l = s.length > 0 && a.length > 0, { t: d } = this._i18n, h = e === "heating" ? "heating" : "cooling", c = (this._config?.rooms ?? []).filter((f) => this.hvacEntity(f, e)), m = u`<kd-climate
      .hass=${this.hass}
      .i18n=${this._i18n}
      .texts=${d.climatePopup}
      .system=${h}
      .rooms=${c.map((f) => ({ name: this.roomLabel(f), entity: this.hvacEntity(f, e) }))}
      .selected=${this._hvacSelected}
      .delayMs=${(this._config?.sendDelaySeconds ?? 2) * 1e3}
      @hdk-select-rooms=${(f) => this._hvacSelected = f.detail.selected}
      @hdk-error=${(f) => this._sheetError = f.detail.message}
      @hdk-more-info=${async (f) => {
      await this.flushClimate();
      const _ = c.find((w) => this.hvacEntity(w, e) === f.detail.entityId);
      _ && (this._sheet = { kind: "history", room: _, focus: "temperature" }, this._scrubTime = void 0, this._historyHours = this._config?.history.hours ?? 24, this.loadRoomHistory(_));
    }}
    ></kd-climate>`, b = l ? u`<div
          class="segmented"
          role="tablist"
          aria-label=${d.sheet.systems}
          @keydown=${(f) => this.segmentKeydown(f, r, e)}
        >
          ${r.map(
      (f) => u`<button
              type="button"
              role="tab"
              id=${`tab-${f}`}
              class="plain-button segment"
              data-system=${f}
              aria-selected=${f === e ? "true" : "false"}
              aria-controls="hvac-panel"
              tabindex=${f === e ? "0" : "-1"}
              @click=${() => this.switchSheet(f)}
            >
              ${d.system[f]}
            </button>`
    )}
        </div>` : p;
    return u`${b}
      <div class="hvac-panel" role=${l ? "tabpanel" : p} id="hvac-panel" aria-labelledby=${l ? `tab-${e}` : p}>
        ${m}
      </div>`;
  }
  segmentKeydown(t, e, n) {
    const o = e.indexOf(n);
    let s;
    t.key === "ArrowRight" || t.key === "ArrowDown" ? s = e[(o + 1) % e.length] : t.key === "ArrowLeft" || t.key === "ArrowUp" ? s = e[(o - 1 + e.length) % e.length] : t.key === "Home" ? s = e[0] : t.key === "End" && (s = e[e.length - 1]), s && (t.preventDefault(), this._focusSegment = s, s === n ? this.requestUpdate() : this.switchSheet(s));
  }
  /** "Teď" of the air chart is the reading of the room card (CO₂ and PM2.5), so a stale value is grey there too. */
  liveReading(t, e) {
    if (e === "temperature")
      return;
    const n = Date.now(), o = this.reading(t.carbon_dioxide, t.thresholds.stale_minutes, n), s = this.pm25Reading(t, n), a = e === "pm25" ? s : o;
    return {
      value: a.value,
      stale: a.stale === !0,
      secondary: e === "co2" ? { value: s.value, stale: s.stale === !0 } : void 0
    };
  }
  /** „Historie místnosti – 24 h“ with a readout that follows the finger (or the arrow keys). */
  renderHistoryBody(t, e, n) {
    const o = this._historyHours, { t: s } = this._i18n;
    let a;
    const r = this._historyModel;
    return this._historyStatus === "loading" ? a = u`<p class="sheet-message">${s.sheet.loading}</p>` : this._historyStatus === "error" || !r ? a = u`<p class="sheet-message error" role="alert">${s.sheet.historyFailed}</p>` : ri(r, e) ? a = u`<div
        class="chart-wrap ${e === "temperature" ? "temperature" : "air"}"
        tabindex="0"
        role="group"
        aria-label=${s.sheet.chart(ti(o * 60, s))}
        @pointerdown=${this.chartPointer}
        @pointermove=${this.chartPointer}
        @pointerup=${this.chartPointerEnd}
        @pointercancel=${this.chartPointerEnd}
        @pointerleave=${this.chartPointerLeave}
        @keydown=${this.chartKeydown}
      >
        ${Na(r, e, this.chartWidth(), this._scrubTime, this._i18n, n, this.liveReading(t, e))}
      </div>` : a = u`<p class="sheet-message">${s.sheet.noHistory(o)}</p>`, a;
  }
  /** The chart is drawn 1:1 in CSS pixels at the inner width of the popup. */
  chartWidth() {
    const t = window.matchMedia?.(yr).matches === !0;
    return Math.max(280, Math.min(t ? 960 : 460, window.innerWidth) - 32);
  }
  openSheet(t, e, n, o) {
    this._opener = n.currentTarget instanceof HTMLElement ? n.currentTarget : void 0, this._sheetError = void 0, this._announcement = "", this._sheet = { kind: t, room: e, focus: t === "history" ? o ?? "temperature" : void 0 }, (t === "heating" || t === "climate") && (this._hvacSelected = this.hvacSelection(t)), window.addEventListener("resize", this.handleResize, { passive: !0 }), t === "history" && (this._scrubTime = void 0, this._historyHours = this._config?.history.hours ?? 24, this._focusPart = o, this.loadRoomHistory(e));
  }
  /** The name of a room in the language of the card. */
  roomLabel(t) {
    return Zn(t, this._i18n.language);
  }
  /** Summary chip: the Topení / Klimatizace popup for the rooms the chip names. */
  openGroupSheet(t, e, n) {
    const o = (this._config?.rooms ?? []).filter((s) => e.includes(s.name));
    o.length !== 0 && (this.openSheet(t, o[0], n), this._sheet = { kind: t, room: o[0], rooms: o }, this._hvacSelected = this.hvacSelection(t));
  }
  /** The rooms a Topení / Klimatizace popup sets: one room, or the rooms of a summary chip that have the system. */
  sheetRooms() {
    const t = this._sheet;
    return t ? t.rooms ?? [t.room] : [];
  }
  /** The climate entity of a room for the system of the popup. */
  hvacEntity(t, e) {
    return e === "heating" ? t.heating?.climate : t.air_conditioner;
  }
  /** The rooms the popup opens with: the rooms of the popup that have the system, else the first room that has it. */
  hvacSelection(t) {
    const e = this.sheetRooms().map((o) => this.hvacEntity(o, t)).filter((o) => !!o);
    if (e.length) return e;
    const n = (this._config?.rooms ?? []).map((o) => this.hvacEntity(o, t)).find((o) => !!o);
    return n ? [n] : [];
  }
  /** Sends what waits in the popup Topení / Klimatizace at once (it closes or switches the system). */
  async flushClimate() {
    await this.renderRoot.querySelector("kd-climate")?.flush();
  }
  /** Segmented control in the HVAC popup: switch between Topení and Klimatizace. */
  switchSheet(t) {
    this._sheet && this._sheet.kind !== t && (this.flushClimate(), this._sheetError = void 0, this._sheet = { kind: t, room: this._sheet.room, rooms: this._sheet.rooms }, this._hvacSelected = this.hvacSelection(t));
  }
  closeSheet(t = !0) {
    window.removeEventListener("resize", this.handleResize), this.flushClimate(), this._historyRequest += 1, this._sheet = void 0, this._sheetError = void 0, this._ventilationEnding = !1, this._vent = void 0, this._ventRequest += 1, window.clearTimeout(this._endTimer), this._scrubTime = void 0, this._scrubbing = !1, t && this._opener?.focus(), this._opener = void 0;
  }
  async loadRoomHistory(t) {
    const e = ++this._historyRequest;
    if (this._historyStatus = "loading", this._historyModel = void 0, !this.hass) {
      this._historyStatus = "error";
      return;
    }
    const n = [
      t.temperature,
      t.humidity,
      t.heating?.overlay,
      t.heating?.climate,
      t.heating?.intensity,
      t.heating?.target,
      t.air_conditioner,
      t.carbon_dioxide,
      t.pm25,
      this.ventilationRooms().includes(t) ? this._config?.ventilationEntity : void 0,
      ...t.windows.map((r) => r.entity)
    ].filter((r) => !!r), o = this._config.history, s = Date.now(), a = s - this._historyHours * zt;
    try {
      const r = await ge(this.hass, n, a, s);
      if (e !== this._historyRequest)
        return;
      this._historyModel = _a(r, t, { startMs: a, endMs: s }, o, this.ventilationRooms().includes(t) ? this._config?.ventilationEntity : void 0), this._historyStatus = "ready";
    } catch (r) {
      console.error("Klima Dashboard: loading the room history failed", r), e === this._historyRequest && (this._historyStatus = "error");
    }
  }
  // ---------------------------------------------------------------- trends
  async refreshTrends() {
    await Promise.all([this.loadTrends(), this.loadReported(), this.loadForecast()]);
  }
  async loadForecast() {
    const t = this._config?.outside?.forecast;
    !this.hass || !t || Date.now() - this._forecastAt < wr || (this._forecastAt = Date.now(), this._forecast = await tr(this.hass, t));
  }
  async loadTrends() {
    if (!this.hass || !this._config || this._trendsLoading)
      return;
    const t = Rs(this._config);
    if (t.length === 0) {
      this._trendsLoaded = !0;
      return;
    }
    this._trendsLoading = !0;
    const { minutes: e, samples: n } = this._config.trends, o = Date.now(), s = o - e * 6e4;
    try {
      const a = await ge(this.hass, t, s, o), r = {};
      for (const l of t)
        r[l] = oa(a[l], s, o, n);
      this._trends = r;
    } catch (a) {
      console.error("Klima Dashboard: loading the history of the micro trends failed", a);
    } finally {
      this._trendsLoading = !1, this._trendsLoaded = !0;
    }
  }
  /**
   * When the room sensors last reported. The state pushed to cards has only last_updated,
   * which does not move while a sensor keeps reporting the same value, so the REST state
   * (with last_reported) is asked every 5 minutes. Without it nothing is marked stale.
   */
  async loadReported() {
    const t = this.hass;
    if (!t?.callApi || !this._config)
      return;
    const e = Ds(this._config), n = await Promise.allSettled(
      e.map(
        (s) => t.callApi("GET", `states/${s}`)
      )
    ), o = {};
    n.forEach((s, a) => {
      if (s.status === "fulfilled") {
        const r = Date.parse(s.value?.last_reported ?? s.value?.last_updated ?? "");
        Number.isFinite(r) && (o[e[a]] = r);
      }
    }), this._reported = o;
  }
  // ----------------------------------------------------------------- state
  /**
   * A room measurement with its freshness (CURRENT_SPEC.md, Chybějící data): stale when the
   * sensor has not reported for longer than `stale_minutes`. Only known report times count.
   */
  reading(t, e, n, o = !1) {
    const s = this.numberState(t);
    if (s === void 0 || !t)
      return {};
    const a = this._reported[t];
    if (a === void 0)
      return { value: s };
    const r = Date.parse(this.getState(t)?.last_updated ?? ""), l = Math.max(a, Number.isFinite(r) ? r : 0), d = Math.max(0, (n - l) / 6e4);
    return { value: s, ageMinutes: d, stale: !(o && s === 0) && d > e };
  }
  /**
   * PM2.5 of a room (CURRENT_SPEC.md, Chybějící data). A measured 0 µg/m³ is clean air and never
   * stale. The particle sensor shares the device of the CO₂ sensor (ALPSTUGA) and reports only a
   * change, which a steady value may not give for hours: while the CO₂ of the room is fresh, the
   * device is alive and the unchanged PM2.5 is fresh too.
   */
  pm25Reading(t, e) {
    const n = t.thresholds.stale_minutes, o = this.reading(t.pm25, n, e, !0);
    if (o.value === void 0 || o.stale !== !0)
      return o;
    const s = this.reading(t.carbon_dioxide, n, e);
    return s.value !== void 0 && s.stale === !1 ? { value: o.value, ageMinutes: s.ageMinutes, stale: !1 } : o;
  }
  /** Grey clock behind a stale value; the age is in the tooltip and for screen readers (CURRENT_SPEC.md, Chybějící data). */
  staleMark(t) {
    return t.stale ? u`<span class="stale-mark" aria-hidden="true">${ra()}</span>` : p;
  }
  staleTitle(t) {
    return t.stale && t.ageMinutes !== void 0 ? this._i18n.t.lastSeen(Xn(t.ageMinutes)) : void 0;
  }
  staleSpoken(t) {
    const e = this.staleTitle(t);
    return e ? `, ${e.toLowerCase()}` : "";
  }
  numberState(t) {
    const e = this.entityState(t);
    if (e === void 0 || ct(e.toLowerCase()))
      return;
    const n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : void 0;
  }
  getState(t) {
    return t ? this.hass?.states[t] : void 0;
  }
  entityState(t) {
    return this.getState(t)?.state;
  }
  /** The standard dialog of an entity of Home Assistant (the blind: its own position and tilt controls). */
  showMoreInfo(t) {
    t && this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: t }, bubbles: !0, composed: !0 }));
  }
};
Ki.styles = [Ti, dr];
let D = Ki;
U([
  N()
], D.prototype, "_config");
U([
  y({ attribute: !1 })
], D.prototype, "hass");
U([
  N()
], D.prototype, "_sheet");
U([
  N()
], D.prototype, "_sheetError");
U([
  N()
], D.prototype, "_hvacSelected");
U([
  N()
], D.prototype, "_ventilationEnding");
U([
  N()
], D.prototype, "_announcement");
U([
  N()
], D.prototype, "_vent");
U([
  N()
], D.prototype, "_historyStatus");
U([
  N()
], D.prototype, "_historyModel");
U([
  N()
], D.prototype, "_scrubTime");
U([
  N()
], D.prototype, "_forecast");
U([
  N()
], D.prototype, "_historyHours");
U([
  N()
], D.prototype, "_flash");
U([
  N()
], D.prototype, "_moving");
U([
  N()
], D.prototype, "_hint");
U([
  N()
], D.prototype, "_trends");
U([
  N()
], D.prototype, "_trendsLoaded");
U([
  N()
], D.prototype, "_reported");
U([
  N()
], D.prototype, "_historyRequest");
U([
  N()
], D.prototype, "_clock");
$s("kd");
ls("kd");
customElements.get("ha-klima-dashboard") || customElements.define("ha-klima-dashboard", D);
window.customCards = window.customCards ?? [];
window.customCards.some((i) => i.type === "ha-klima-dashboard") || window.customCards.push({
  type: "ha-klima-dashboard",
  name: "Klima Dashboard",
  // The card picker has no `hass` yet: the language Home Assistant set on the page.
  description: gi(Fa()).t.cardDescription,
  preview: !1
});
