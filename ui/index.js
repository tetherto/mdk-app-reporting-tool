import { useQueryView as zs, useMdkApp as ge, createQueryGate as Os, useMappedView as J, usePeriod as Ee, useQueryClient as Cs, useRefreshAction as $s, useNow as Ns, defineMdkApp as Ts, MDK_APP_PANEL_SLOT as Is } from "@tetherto/mdk-react-adapter";
import { SimpleTooltip as As, InfoCircleIcon as Rs, Typography as we, UNITS as A, formatNumber as Jr, FALLBACK as ze, formatValueUnit as Kr, formatBitcoin as Us, formatChartDate as Gr, DATE_TIME_FORMAT as Ms, buildBarChartOptions as Zs, BarChart as Ds, buildBarChartData as Ls, EmptyState as Fs, ChartContainer as js, PlugIcon as Bs, RightArrowIcon as xs, ExternalLinkIcon as Yr, Button as tt, CollapseIcon as Ws, ExpandIcon as Hs, TIME as Vs, ErrorCard as At, Loader as Rt, HASHRATE_TH_S_SCALES as _n, POWER_W_SCALES as ct, CHART_COLORS as P, MINER_STATUS_CHART_COLORS as Je, scaleSeriesToUnit as qr, PeriodControl as Oe, MONTHS as Js, formatFixed as Ks, Select as Xr, SelectTrigger as Qr, SelectValue as eo, SelectContent as to, SelectItem as nn, Input as Gs, DataTable as bn, SingleStatCard as Xe, W_TO_MW as Ht, BTC_SATS as Ut, BITCOIN_UNIT_LABELS as qn, CURRENCY as bt, isBitcoinUnit as no, scaleToUnit as De, DoughnutChart as wn, SegmentedControl as Le, BitcoinUnitToggle as ro, BITCOIN_UNITS as Ys, Tabs as qs, TabsList as Xs, TabsTrigger as dt, TabsContent as ft, ControlGroup as Qs, ExportButton as ei, CoreAlert as ti, LiveIcon as ni, Tag as oo, OperationsNavIcon as ri, FinancialsNavIcon as oi } from "@tetherto/mdk-react-devkit";
import { jsx as d, jsxs as b, Fragment as Q } from "react/jsx-runtime";
import { Link as so, useSearchParams as Ce, useNavigate as si } from "react-router";
import { useMemo as Ae, useState as j, useCallback as ee } from "react";
import { periodSearchParams as Sn, zonedDayOf as ii, mdkFetchParsed as ai, describeRequestError as ci, toCsvColumns as ui, downloadText as li, presetGranularity as di, periodRange as fi, buildAppPagePath as hi } from "@tetherto/mdk-ui-foundation";
const W = {
  DASHBOARD: "",
  HASHRATE: "hashrate",
  ENERGY: "energy",
  EFFICIENCY: "efficiency",
  MINERS: "miners",
  REVENUE_SUMMARY: "revenue-summary",
  COST_SUMMARY: "cost-summary",
  SUBSIDY_FEE: "subsidy-fee",
  HASH_BALANCE: "hash-balance",
  ENERGY_BALANCE: "energy-balance",
  COST_INPUT: "cost-input"
}, io = () => /* @__PURE__ */ d(
  As,
  {
    side: "left",
    content: "Power drawn by mining miners per unit of hashrate. Nominal is the hardware catalogue's rating for the fleet: nominal power over nominal hashrate.",
    children: /* @__PURE__ */ d("span", { className: "reporting-info", role: "img", "aria-label": "About site efficiency", children: /* @__PURE__ */ d(Rs, { size: 14 }) })
  }
), ve = ({ title: e, actions: t, headerAction: n, children: r }) => /* @__PURE__ */ b("section", { className: "reporting-page", children: [
  /* @__PURE__ */ b("header", { className: "reporting-page__header", children: [
    /* @__PURE__ */ d(we, { variant: "heading3", children: e }),
    n
  ] }),
  t === void 0 ? null : /* @__PURE__ */ d(ao, { children: t }),
  r
] }), ao = ({ children: e }) => /* @__PURE__ */ d("div", { className: "reporting-page__toolbar", children: e }), pi = A.ENERGY_MWH, kn = (e) => ({
  maximumFractionDigits: e,
  minimumFractionDigits: 0
}), B = (e, t = 2) => Jr(e, kn(t), ze), nt = (e, t = 2) => Kr(e.value, e.unit, kn(t), ze), mi = {
  hour: "yyyy-MM-dd HH:mm",
  day: "yyyy-MM-dd",
  week: "yyyy-MM-dd",
  month: "yyyy-MM"
}, gi = (e, t, n) => Gr(e, !0, mi[t], ze, n), vi = (e, t) => Gr(e, !0, Ms, ze, t), yi = "$k/BTC", Pt = (e, t) => Us(e, t, ze), le = (e, t, n = 2) => Kr(e, t, kn(n), ze), Ge = (e, t = 0) => le(e, "$", t), Xn = (e) => B(e), _i = 24, co = (e) => e.axis === "right" ? { yAxisID: "y1" } : {}, bi = (e) => ({
  label: e.label,
  values: e.values,
  color: e.color,
  stack: e.stack,
  ...co(e)
}), wi = (e) => ({
  label: e.label,
  values: e.values,
  color: e.color,
  dashed: e.dashed === !0,
  tension: 0,
  pointRadius: 0,
  spanGaps: !1,
  ...co(e)
}), Si = (e, t, n) => Ls({
  ...n === void 0 ? {} : { categoryPercentage: n },
  labels: e,
  series: t.filter((r) => r.type !== "line").map(bi),
  lines: t.filter((r) => r.type === "line").map(wi)
}), L = ({
  labels: e,
  series: t,
  unit: n,
  valueUnit: r = n,
  rightUnit: o,
  stacked: s,
  height: i = 280,
  formatValue: a = Xn,
  showDataLabels: u,
  categoryPercentage: c
}) => {
  const l = t.some((g) => g.axis === "right"), f = Ae(
    () => Si(e, t, c),
    [e, t, c]
  ), h = Ae(
    () => Zs({
      yTicksFormatter: a,
      yRightTicksFormatter: l ? Xn : null,
      categoryTicksPadding: _i,
      yUnit: n,
      yRightUnit: l ? o : void 0,
      yUnitPlacement: "top",
      tooltip: { showTitle: !0 },
      tooltipUnits: { y: r, y1: o }
    }),
    [l, a, n, r, o]
  );
  return /* @__PURE__ */ d("div", { className: "reporting-time-chart", children: /* @__PURE__ */ d(
    Ds,
    {
      data: f,
      options: h,
      height: i,
      isStacked: s,
      showDataLabels: u === !0 ? "auto" : !1,
      formatDataLabel: a,
      legendPosition: "bottom"
    }
  ) });
}, rt = ({ icon: e, message: t, action: n, size: r = "block" }) => /* @__PURE__ */ d(
  Fs,
  {
    className: r === "inline" ? "reporting-notice reporting-notice--inline" : "reporting-notice",
    image: e ?? "simple",
    size: r === "inline" ? "sm" : "md",
    layout: r,
    description: t,
    action: n
  }
), ki = "https://github.com/tetherto/mdk-app-reporting-tool#", uo = {
  pool: {
    text: "No pool is wired.",
    short: "No pool wired",
    link: "Wire your pool",
    anchor: "wire-your-pool"
  },
  poolUnreachable: {
    text: "Your pool is wired but not answering. The app retries every few minutes.",
    short: "Pool not answering",
    link: "Check your pool",
    anchor: "wire-your-pool"
  },
  market: {
    text: "No market data is wired.",
    short: "No market data wired",
    link: "Wire market data",
    anchor: "market-data"
  },
  marketUnreachable: {
    text: "Market data is wired but not loading. The app retries every few minutes; the market worker needs to reach its API.",
    short: "Market data not loading",
    link: "Check market data",
    anchor: "market-data"
  },
  poolSplit: {
    text: "Your pool does not report the subsidy / fee split. Revenue Summary estimates it from the network's fee share.",
    short: "No split reported",
    // The pool is wired and the operator can't change what it reports, so this
    // points to the estimate rather than to setup docs.
    link: "See the estimate",
    page: W.REVENUE_SUMMARY
  },
  split: {
    text: "The subsidy / fee split is unavailable: the pool doesn't report it and there is no network fee data for these days.",
    short: "No split available",
    link: "Wire your pool",
    anchor: "wire-your-pool"
  },
  costs: {
    text: "No costs entered for this period.",
    short: "No costs entered",
    link: "Open Cost Input",
    page: W.COST_INPUT
  },
  costsPartial: {
    text: "Costs aren't entered for every month of this period, so its totals can't be worked out.",
    short: "Costs missing for some months",
    link: "Open Cost Input",
    page: W.COST_INPUT
  }
};
function D(e, t, n = null) {
  return e.status === "loading" ? { kind: "loading" } : e.status === "error" ? { kind: "error", message: e.message } : n !== null ? { kind: "not-wired", source: n } : t(e.data) ? { kind: "empty" } : { kind: "data" };
}
const Pi = ({ source: e }) => {
  const t = uo[e];
  return "page" in t ? /* @__PURE__ */ b(so, { className: "reporting-notice__link", to: `../${t.page}`, children: [
    t.link,
    /* @__PURE__ */ d(xs, {})
  ] }) : /* @__PURE__ */ b(
    "a",
    {
      className: "reporting-notice__link",
      href: ki + t.anchor,
      target: "_blank",
      rel: "noreferrer",
      children: [
        t.link,
        /* @__PURE__ */ d(Yr, { size: 12 })
      ]
    }
  );
}, Mt = ({ source: e, size: t = "block" }) => {
  const { text: n, short: r } = uo[e], o = t === "inline";
  return /* @__PURE__ */ d(
    rt,
    {
      icon: /* @__PURE__ */ d(Bs, { size: o ? 14 : 32 }),
      message: t === "block" ? n : o ? r : `${r}.`,
      action: /* @__PURE__ */ d(Pi, { source: e }),
      size: o ? "inline" : "block"
    }
  );
}, Ei = "No data in this period. Pick another range above.", T = ({
  title: e,
  state: t,
  titleExtra: n,
  headerAction: r,
  expandable: o = !1,
  notWiredSize: s = "block",
  highlightedValue: i,
  emptyMessage: a = Ei,
  className: u,
  children: c
}) => {
  const [l, f] = j(!1), h = ["reporting-widget"];
  l && h.push("reporting-widget--expanded"), u !== void 0 && h.push(u);
  let g;
  return (r !== void 0 || o) && (g = /* @__PURE__ */ b("div", { className: "reporting-widget__actions", children: [
    r,
    o ? /* @__PURE__ */ d(
      tt,
      {
        variant: "ghost",
        "aria-label": l ? `Collapse ${e}` : `Expand ${e}`,
        title: l ? "Collapse" : "Expand",
        icon: l ? /* @__PURE__ */ d(Ws, {}) : /* @__PURE__ */ d(Hs, {}),
        onClick: () => f((m) => !m)
      }
    ) : null
  ] })), /* @__PURE__ */ d(
    js,
    {
      className: h.join(" "),
      title: e,
      titleExtra: n,
      headerAction: g,
      loading: t.kind === "loading",
      error: t.kind === "error" ? t.message : void 0,
      empty: t.kind === "empty",
      highlightedValue: i,
      emptyMessage: /* @__PURE__ */ d(rt, { message: a }),
      children: /* @__PURE__ */ d(zi, { state: t, notWiredSize: s, children: c })
    }
  );
}, zi = ({ state: e, notWiredSize: t, children: n }) => e.kind === "not-wired" ? /* @__PURE__ */ d(Mt, { source: e.source, size: t }) : /* @__PURE__ */ d(Q, { children: n }), Oi = "https://github.com/tetherto/mdk-app-reporting-tool#run-it-on-a-real-site", Ci = (e) => {
  const t = [e.siteConfig, e.catalogue].filter((n) => n !== null);
  return t.length === 0 ? null : t.join(" and ");
}, lo = ({
  problem: e,
  size: t = "block"
}) => {
  const n = Ci(e), r = e.code === "ERR_CONFIG_MISSING" ? "This app has no site config yet" : "This app's site config cannot be read";
  return /* @__PURE__ */ d(
    rt,
    {
      size: t,
      message: t === "inline" ? `${r}.` : /* @__PURE__ */ b(Q, { children: [
        /* @__PURE__ */ b("strong", { children: [
          r,
          "."
        ] }),
        n === null ? null : /* @__PURE__ */ b(Q, { children: [
          " ",
          "Write ",
          n,
          " — the site's name and timezone, its mining units, meters, pool and market devices, and the miner models they run."
        ] }),
        /* @__PURE__ */ d("br", {}),
        /* @__PURE__ */ d("span", { className: "reporting-setup__detail", children: e.message })
      ] }),
      action: /* @__PURE__ */ b("a", { className: "reporting-notice__link", href: Oi, target: "_blank", rel: "noreferrer", children: [
        "How to write a site config",
        /* @__PURE__ */ d(Yr, { size: 12 })
      ] })
    }
  );
};
function rn(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, o]) => t.indexOf(+r) === -1).map(([r, o]) => o);
}
function Qn(e, t = "|") {
  return e.map((n) => go(n)).join(t);
}
function on(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
class $i {
  constructor(t) {
    this._getter = t, this._value = void 0;
  }
  get value() {
    const t = this._getter;
    return t !== void 0 && (this._value = t(), this._getter = void 0), this._value;
  }
}
function Zt(e) {
  return new $i(e);
}
function Ni(e) {
  return e == null;
}
function Pn(e) {
  const t = e.startsWith("^") ? 1 : 0, n = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function Ti(e, t) {
  const n = e / t, r = Math.round(n), o = 4 * Number.EPSILON * Math.max(Math.abs(n), 1);
  return Math.abs(n - r) < o ? 0 : n - r;
}
function ye(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function En(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function me(e) {
  return En(e._zod.def) ?? e._zod.def.shape;
}
function fo(e, t, n) {
  Object.defineProperty(e, t, {
    get() {
      const r = n();
      return ye(this, t, r), r;
    },
    enumerable: !0,
    configurable: !0
  });
}
function ho(e, t, n) {
  t in e ? ye(e, t, n) : e[t] = n;
}
function Re(e, t, n, r) {
  const o = me(t);
  for (const s of n) {
    const i = Object.getOwnPropertyDescriptor(o, s);
    i.enumerable && (i.get ? fo(e, s, () => {
      const a = t._zod.def.shape[s];
      return r ? r(a, s) : a;
    }) : ho(e, s, r ? r(i.value, s) : i.value));
  }
}
function Ii(e, t) {
  for (const n of Reflect.ownKeys(t)) {
    const r = Object.getOwnPropertyDescriptor(t, n);
    r.enumerable && (r.get ? fo(e, n, () => t[n]) : ho(e, n, r.value));
  }
}
function q(...e) {
  const t = {};
  for (const n of e) {
    const r = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, r);
  }
  return Object.defineProperties({}, t);
}
function Ai(e) {
  return JSON.stringify(e);
}
function Ri(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
const po = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function ot(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
const Ui = /* @__PURE__ */ Zt(() => {
  if (ae.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare"))
    return !1;
  try {
    const e = Function;
    return new e(""), !0;
  } catch {
    return !1;
  }
});
function Fe(e) {
  if (ot(e) === !1)
    return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function")
    return !0;
  const n = t.prototype;
  return !(ot(n) === !1 || Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") === !1);
}
function mo(e) {
  return Fe(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
const Mi = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function je(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function $e(e, t, n) {
  const r = new e._zod.constr(t ?? e._zod.def);
  return (!t || n?.parent) && (r._zod.parent = e), r;
}
function _(e) {
  const t = e;
  if (!t)
    return {};
  if (typeof t == "string")
    return { error: () => t };
  if (t?.message !== void 0) {
    if (t?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
  }
  return delete t.message, typeof t.error == "string" ? { ...t, error: () => t.error } : t;
}
function go(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function Zi(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
const vo = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, Di = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function Li(e, t) {
  const n = e._zod.def, r = n.checks;
  if (r && r.length > 0)
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  const s = {};
  return Re(s, e, Dt(e, t)), $e(e, q(n, { shape: s, checks: [] }));
}
function Dt(e, t) {
  const n = me(e), r = [];
  for (const o of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(n, o)?.enumerable)
      throw new Error(`Unrecognized key: "${String(o)}"`);
    t[o] && r.push(o);
  }
  return r;
}
function Fi(e, t) {
  const n = e._zod.def, r = n.checks;
  if (r && r.length > 0)
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  const s = new Set(Dt(e, t)), i = {};
  return Re(i, e, Reflect.ownKeys(me(e)).filter((a) => !s.has(a))), $e(e, q(n, { shape: i, checks: [] }));
}
function ji(e, t) {
  if (!Fe(t))
    throw new Error("Invalid input to extend: expected a plain object");
  const n = e._zod.def.checks;
  if (n && n.length > 0) {
    const o = me(e);
    for (const s of Reflect.ownKeys(t))
      if (Object.getOwnPropertyDescriptor(o, s) !== void 0)
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return $e(e, q(e._zod.def, { shape: yo(e, t) }));
}
function yo(e, t) {
  const n = {};
  return Re(n, e, Reflect.ownKeys(me(e))), Ii(n, t), n;
}
function Bi(e, t) {
  if (!Fe(t))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  return $e(e, q(e._zod.def, { shape: yo(e, t) }));
}
function xi(e, t) {
  if (!t?._zod?.def)
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length)
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const n = {};
  Re(n, e, Reflect.ownKeys(me(e))), Re(n, t, Reflect.ownKeys(me(t)));
  const r = q(e._zod.def, {
    shape: n,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  });
  return $e(e, r);
}
function er(e, t, n, r = "partial") {
  const s = t._zod.def.checks;
  if (s && s.length > 0)
    throw new Error(`.${r}() cannot be used on object schemas containing refinements`);
  const a = n ? new Set(Dt(t, n)) : void 0, u = {};
  return Re(u, t, Reflect.ownKeys(me(t)), e && ((c, l) => a && !a.has(l) ? c : new e({ type: "optional", innerType: c }))), $e(t, q(t._zod.def, { shape: u, checks: [] }));
}
function Wi(e, t, n) {
  const r = n ? new Set(Dt(t, n)) : void 0, o = {};
  return Re(o, t, Reflect.ownKeys(me(t)), (s, i) => (
    // overwrite with non-optional
    r && !r.has(i) ? s : new e({ type: "nonoptional", innerType: s })
  )), $e(t, q(t._zod.def, { shape: o }));
}
function pe(e, t = 0) {
  if (e.aborted === !0)
    return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue !== !0)
      return !0;
  return !1;
}
function Hi(e, t = 0) {
  if (e.aborted === !0)
    return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue === !1)
      return !0;
  return !1;
}
function Me(e, t) {
  return t.map((n) => {
    var r;
    return (r = n).path ?? (r.path = []), n.path.unshift(e), n;
  });
}
function Ke(e) {
  return typeof e == "string" ? e : e?.message;
}
function tr(e) {
  const t = [];
  for (const n of e ?? []) {
    const r = n._zod.def;
    if (!/_(length|size)$|_equals$/.test(r.check))
      break;
    const o = r.maximum ?? r.length ?? r.size;
    o >= 0 && t.push([o, n]);
  }
  return t;
}
function sn(e, t, n) {
  var r;
  for (let o = t; o < e.length; o++)
    (r = e[o]).schema ?? (r.schema = n);
}
function Se(e, t, n) {
  var r;
  const o = e.inst?._zod?.traits;
  o?.has("$ZodType") && (o.has("$ZodCheck") ? (r = e).schema ?? (r.schema = e.inst) : e.schema = e.inst);
  const s = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, i = e.message ? e.message : Ke(e.inst?._zod.def?.error?.(e)) ?? Ke(s?.(e)) ?? Ke(t?.error?.(e)) ?? Ke(n.customError?.(e)) ?? Ke(n.localeError?.(e)) ?? "Invalid input", a = {};
  for (const u of Object.keys(e))
    u === "inst" || u === "schema" || u === "continue" || u === "input" || u === "__proto__" || (a[u] = e[u]);
  return a.path ?? (a.path = []), a.message = i, t?.reportInput && (a.input = e.input), a;
}
const Vi = /[\uD800-\uDBFF]/;
function zn(e) {
  const t = e.length;
  if (!Vi.test(e))
    return t;
  let n = t;
  for (let r = 0; r < t - 1; r++)
    (e.charCodeAt(r) & 64512) === 55296 && (e.charCodeAt(r + 1) & 64512) === 56320 && (n--, r++);
  return n;
}
function On(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Ji(e) {
  const t = typeof e;
  switch (t) {
    case "number":
      return Number.isNaN(e) ? "nan" : "number";
    case "object": {
      if (e === null)
        return "null";
      if (Array.isArray(e))
        return "array";
      const n = e;
      if (n && Object.getPrototypeOf(n) !== Object.prototype && "constructor" in n && n.constructor)
        return n.constructor.name;
    }
  }
  return t;
}
function st(...e) {
  const [t, n, r] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: n,
    inst: r
  } : { ...t };
}
function Ki(e, t) {
  for (const n in t) {
    const r = Object.getOwnPropertyDescriptor(t, n);
    r.get ? Object.defineProperty(e, n, { ...r, enumerable: !1 }) : Gi(e, n, r.value);
  }
}
function ke(e, t, n, r = !0) {
  return Object.defineProperty(e, t, { configurable: !0, writable: !0, enumerable: r, value: n }), n;
}
function _o(e, t, n) {
  return ke(e, t, n, !1);
}
function bo(e, t) {
  for (const n in e) {
    const r = e[n];
    Object.defineProperty(t, n, {
      configurable: !0,
      enumerable: !0,
      get() {
        return ke(this, n, r(this));
      },
      set(o) {
        ke(this, n, o);
      }
    });
  }
  return t;
}
function Gi(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? n : ke(this, t, n.bind(this));
    },
    set(r) {
      ke(this, t, r);
    }
  });
}
function Yi(e, t) {
  const n = Object.getPrototypeOf(e);
  return t in n ? void 0 : n;
}
let Vt, _e = !1;
const qi = {
  configurable: !0,
  get() {
    _e = !0;
  }
};
function E(e, t, n) {
  const r = Object.getPrototypeOf(e._zod);
  if (t in r && Vt !== e._zod) {
    Vt = void 0;
    return;
  }
  Vt = e._zod, Object.defineProperty(r, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, qi);
      const o = _e;
      _e = !1;
      try {
        const s = n(this);
        return _e ? delete this[t] : Object.defineProperty(this, t, { configurable: !0, writable: !0, value: s }), _e = _e || o, s;
      } catch (s) {
        throw delete this[t], _e = _e || o, s;
      }
    },
    set(o) {
      Object.defineProperty(this, t, { configurable: !0, writable: !0, value: o });
    }
  });
}
function Xi(e, t, n, r) {
  const o = Yi(e, t);
  o && Object.defineProperty(o, t, {
    configurable: !0,
    get() {
      const s = { configurable: !0, writable: !0, enumerable: r, value: void 0 };
      return Object.defineProperty(this, t, s), s.value = n(this), Object.defineProperty(this, t, s), s.value;
    },
    set(s) {
      Object.defineProperty(this, t, { configurable: !0, writable: !0, enumerable: r, value: s });
    }
  });
}
const Qi = "~constantCatch";
function ea(e) {
  const t = () => e;
  return t[Qi] = !0, t;
}
var nr;
const Jt = { value: void 0, enumerable: !1 };
let rr = "captureStackTrace" in Error ? Error : null;
function ta(e) {
  const t = rr;
  if (t) {
    const n = t.stackTraceLimit;
    if (typeof n == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return rr = null, new e();
      }
      try {
        return new e();
      } finally {
        t.stackTraceLimit = n;
      }
    }
  }
  return new e();
}
function p(e, t, n, r) {
  const o = {};
  function s(h) {
    this.def = h, this.constr = f, this.traits = /* @__PURE__ */ new Set();
  }
  s.prototype = o;
  const i = n, a = i && /* @__PURE__ */ new WeakSet();
  function u(h, g) {
    if (h._zod) {
      if (h._zod.traits.has(e))
        return;
    } else {
      Jt.value = new s(g);
      try {
        Object.defineProperty(h, "_zod", Jt);
      } finally {
        Jt.value = void 0;
      }
    }
    if (h._zod.traits.add(e), t(h, g), a) {
      const y = Object.getPrototypeOf(h), v = h._zod.constr.prototype;
      let w = y;
      for (; w && w !== v; )
        w = Object.getPrototypeOf(w);
      const N = w ?? y;
      a.has(N) || (a.add(N), Ki(N, i));
    }
    const m = f.prototype;
    for (const y in m)
      Object.prototype.hasOwnProperty.call(m, y) && (y in h || (h[y] = m[y].bind(h)));
  }
  const c = r?.Parent ?? Object;
  class l extends c {
  }
  Object.defineProperty(l, "name", { value: e });
  function f(h) {
    const g = r?.Parent ? ta(l) : this;
    u(g, h);
    const m = g._zod.deferred;
    if (m) {
      for (const v of m)
        v();
      g._zod.deferred = void 0;
    }
    const y = globalThis.__zod_globalConfig?.postProcessor;
    return y && y(g), g;
  }
  return Object.defineProperty(f, "init", { value: u }), Object.defineProperty(f, Symbol.hasInstance, {
    value: (h) => r?.Parent && h instanceof r.Parent ? !0 : h?._zod?.traits?.has(e)
  }), Object.defineProperty(f, "name", { value: e }), f;
}
class Ie extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
class wo extends Error {
  constructor(t) {
    super(`Encountered unidirectional transform during encode: ${t}`), this.name = "ZodEncodeError";
  }
}
(nr = globalThis).__zod_globalConfig ?? (nr.__zod_globalConfig = {});
const ae = globalThis.__zod_globalConfig;
function de(e) {
  return e && Object.assign(ae, e), ae;
}
function na() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, on, 2)), e.message;
}
function ra(e) {
  this._zod.message = e;
}
const oa = {
  get: na,
  set: ra,
  enumerable: !0,
  configurable: !0
}, Kt = { value: void 0, enumerable: !1 }, or = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), sa = (e, t) => {
  e.name = "$ZodError", Kt.value = t, Object.defineProperty(e, "issues", Kt), Kt.value = void 0, Object.defineProperty(e, "message", oa);
  const n = Object.getPrototypeOf(e);
  or.has(n) || (or.add(n), Object.defineProperty(n, "toString", {
    configurable: !0,
    enumerable: !1,
    get() {
      const r = () => this.message;
      return Object.defineProperty(this, "toString", { value: r, configurable: !0, writable: !0 }), r;
    },
    set(r) {
      Object.defineProperty(this, "toString", { value: r, configurable: !0, writable: !0 });
    }
  }));
}, ia = p("$ZodError", sa);
function aa(e, t, n) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, { value: n(), writable: !0, enumerable: !0, configurable: !0 }) : e[t] = n()), e[t];
}
function ca(e, t = (n) => n.message) {
  const n = {}, r = [];
  for (const o of e.issues)
    o.path.length > 0 ? aa(n, o.path[0], () => []).push(t(o)) : r.push(t(o));
  return { formErrors: r, fieldErrors: n };
}
function ua(e, t = (n) => n.message) {
  const n = { _errors: [] }, r = (o, s = []) => {
    for (const i of o.issues)
      if (i.code === "invalid_union" && i.errors.length)
        i.errors.map((a) => r({ issues: a }, [...s, ...i.path]));
      else if (i.code === "invalid_key")
        r({ issues: i.issues }, [...s, ...i.path]);
      else if (i.code === "invalid_element")
        r({ issues: i.issues }, [...s, ...i.path]);
      else {
        const a = [...s, ...i.path];
        if (a.length === 0)
          n._errors.push(t(i));
        else {
          let u = n, c = 0;
          for (; c < a.length; ) {
            const l = a[c], f = c === a.length - 1;
            if (l === "_errors") {
              f && u._errors.push(t(i)), c++;
              continue;
            }
            Object.prototype.hasOwnProperty.call(u, l) || Object.defineProperty(u, l, {
              value: { _errors: [] },
              enumerable: !0,
              writable: !0,
              configurable: !0
            });
            const h = u[l];
            f && h._errors.push(t(i)), u = h, c++;
          }
        }
      }
  };
  return r(e), n;
}
function Lt(e, t) {
  return { callee: t?.callee ?? e, Err: t?.Err };
}
const Cn = (e) => {
  const t = (n, r, o, s) => {
    const i = o ? { ...o, async: !1 } : { async: !1 }, a = n._zod.run({ value: r, issues: [] }, i);
    if (a instanceof Promise)
      throw new Ie();
    if (a.issues.length) {
      const u = new (s?.Err ?? e)(a.issues.map((c) => Se(c, i, de())));
      throw po(u, s?.callee ?? t), u;
    }
    return a.value;
  };
  return t;
}, $n = (e) => {
  const t = async (n, r, o, s) => {
    const i = o ? { ...o, async: !0 } : { async: !0 };
    let a = n._zod.run({ value: r, issues: [] }, i);
    if (a instanceof Promise && (a = await a), a.issues.length) {
      const u = new (s?.Err ?? e)(a.issues.map((c) => Se(c, i, de())));
      throw po(u, s?.callee ?? t), u;
    }
    return a.value;
  };
  return t;
}, Nn = (e) => (t, n, r) => {
  const o = r ? { ...r, async: !1 } : { async: !1 }, s = t._zod.run({ value: n, issues: [] }, o);
  if (s instanceof Promise)
    throw new Ie();
  return s.issues.length ? So(e, s.issues, o) : { success: !0, data: s.value };
};
function So(e, t, n) {
  let r;
  return {
    success: !1,
    get error() {
      return r || (r = new e(t.map((o) => Se(o, n, de()))), t = void 0, n = void 0), r;
    },
    set error(o) {
      r = o, t = void 0, n = void 0;
    }
  };
}
const Tn = (e) => async (t, n, r) => {
  const o = r ? { ...r, async: !0 } : { async: !0 };
  let s = t._zod.run({ value: n, issues: [] }, o);
  return s instanceof Promise && (s = await s), s.issues.length ? So(e, s.issues, o) : { success: !0, data: s.value };
}, la = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), da = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), fa = ((e, t, n) => {
  const r = e._zod.bag.validator;
  if (r !== void 0) {
    if (r(t) !== la)
      return !0;
    if (r.definite === !0 && n === void 0)
      return !1;
  }
  return ha(e, t, n);
});
function ha(e, t, n) {
  const r = n ? { ...n, async: !1, abortEarly: !0 } : { async: !1, abortEarly: !0 }, o = e._zod.bag.fallbackRun;
  let s;
  if (o ? (r[da] = !0, s = o({ value: t, issues: [] }, r)) : s = e._zod.run({ value: t, issues: [] }, r), s instanceof Promise)
    throw new Ie();
  return s.issues.length === 0;
}
const pa = async (e, t, n) => {
  const r = n ? { ...n, async: !0, abortEarly: !0 } : { async: !0, abortEarly: !0 };
  let o = e._zod.run({ value: t, issues: [] }, r);
  return o instanceof Promise && (o = await o), o.issues.length === 0;
}, ma = (e) => {
  const t = Cn(e), n = (r, o, s, i) => {
    const a = s ? { ...s, direction: "backward" } : { direction: "backward" };
    return t(r, o, a, Lt(n, i));
  };
  return n;
}, ga = (e) => {
  const t = Cn(e), n = (r, o, s, i) => t(r, o, s, Lt(n, i));
  return n;
}, va = (e) => {
  const t = $n(e), n = async (r, o, s, i) => {
    const a = s ? { ...s, direction: "backward" } : { direction: "backward" };
    return await t(r, o, a, Lt(n, i));
  };
  return n;
}, ya = (e) => {
  const t = $n(e), n = async (r, o, s, i) => await t(r, o, s, Lt(n, i));
  return n;
}, _a = (e) => (t, n, r) => {
  const o = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return Nn(e)(t, n, o);
}, ba = (e) => (t, n, r) => Nn(e)(t, n, r), wa = (e) => async (t, n, r) => {
  const o = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return Tn(e)(t, n, o);
}, Sa = (e) => async (t, n, r) => Tn(e)(t, n, r), ka = /^[cC][0-9a-z]{6,}$/, Pa = /^[0-9a-z]+$/, Ea = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, za = /^[0-9a-vA-V]{20}$/, Oa = /^[A-Za-z0-9]{27}$/, Ca = /^[a-zA-Z0-9_-]{21}$/;
function $a(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
const Na = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Ta = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, sr = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Ia = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Aa = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function Ra() {
  return new RegExp(Aa, "u");
}
const Ua = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Ma = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Za = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Da = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, La = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Fa = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, ja = /^https?$/, Ba = /^\+[1-9]\d{6,14}$/, ko = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function xa(e) {
  return new RegExp(`^${e}$`);
}
const Wa = /* @__PURE__ */ xa(ko);
function an(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Ha(e) {
  return new RegExp(`^${an(e)}$`);
}
function Va(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const n = `${an({ precision: e.precision, seconds: !0 })}(?:${t.join("|")})`, r = e.local ? `${n}|${an({ precision: e.precision })}` : n;
  return new RegExp(`^${ko}T(?:${r})$`);
}
const Ja = /^[\s\S]{0,}$/, Ka = /^-?\d+$/, In = /^-?\d+(?:\.\d+)?$/, Ga = /^(?:true|false)$/i, Ya = /^[^A-Z]*$/, qa = /^[^a-z]*$/, K = /* @__PURE__ */ p("$ZodCheck", (e, t) => {
  var n;
  e._zod ?? (e._zod = {}), e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), An = (e) => {
  const t = e.value;
  return !Ni(t) && t.length !== void 0;
}, Et = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, Po = /* @__PURE__ */ p("$ZodCheckLessThan", (e, t) => {
  K.init(e, t);
  const n = Et[typeof t.value];
  e._zod.check = (r) => {
    (t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
      origin: Et[typeof r.value] ?? n,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: r.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Eo = /* @__PURE__ */ p("$ZodCheckGreaterThan", (e, t) => {
  K.init(e, t);
  const n = Et[typeof t.value];
  e._zod.check = (r) => {
    (t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
      origin: Et[typeof r.value] ?? n,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: r.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Xa = /* @__PURE__ */ p("$ZodCheckMultipleOf", (e, t) => {
  K.init(e, t), e._zod.check = (n) => {
    if (typeof n.value != typeof t.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof n.value == "bigint" ? (
      // `value % 0n` throws, and nothing is a multiple of zero — the number branch already fails this way via NaN
      t.value !== BigInt(0) && n.value % t.value === BigInt(0)
    ) : Ti(n.value, t.value) === 0) || n.issues.push({
      origin: typeof n.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Qa = /* @__PURE__ */ p("$ZodCheckNumberFormat", (e, t) => {
  K.init(e, t), t.format = t.format || "float64";
  const n = t.format?.includes("int"), r = n ? "int" : "number", [o, s] = vo[t.format];
  e._zod.check = (i) => {
    const a = i.value;
    if (n) {
      if (!Number.isInteger(a)) {
        i.issues.push({
          expected: r,
          format: t.format,
          code: "invalid_type",
          continue: !1,
          input: a,
          inst: e
        });
        return;
      }
      if (!Number.isSafeInteger(a)) {
        a > 0 ? i.issues.push({
          input: a,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: r,
          inclusive: !0,
          continue: !t.abort
        }) : i.issues.push({
          input: a,
          code: "too_small",
          minimum: Number.MIN_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: r,
          inclusive: !0,
          continue: !t.abort
        });
        return;
      }
    }
    a < o && i.issues.push({
      origin: "number",
      input: a,
      code: "too_small",
      minimum: o,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    }), a > s && i.issues.push({
      origin: "number",
      input: a,
      code: "too_big",
      maximum: s,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    });
  };
}), ec = /* @__PURE__ */ p("$ZodCheckMaxLength", (e, t) => {
  var n;
  K.init(e, t), (n = e._zod.def).when ?? (n.when = An), e._zod.check = (r) => {
    const o = r.value, s = o.length;
    if ((typeof o == "string" && s > t.maximum ? zn(o) : s) <= t.maximum)
      return;
    const a = On(o);
    r.issues.push({
      origin: a,
      code: "too_big",
      maximum: t.maximum,
      inclusive: !0,
      input: o,
      inst: e,
      continue: !t.abort
    });
  };
}), tc = /* @__PURE__ */ p("$ZodCheckMinLength", (e, t) => {
  var n;
  K.init(e, t), (n = e._zod.def).when ?? (n.when = An), e._zod.check = (r) => {
    const o = r.value, s = o.length;
    if ((typeof o == "string" && s >= t.minimum && s < t.minimum * 2 ? zn(o) : s) >= t.minimum)
      return;
    const a = On(o);
    r.issues.push({
      origin: a,
      code: "too_small",
      minimum: t.minimum,
      inclusive: !0,
      input: o,
      inst: e,
      continue: !t.abort
    });
  };
}), nc = /* @__PURE__ */ p("$ZodCheckLengthEquals", (e, t) => {
  var n;
  K.init(e, t), (n = e._zod.def).when ?? (n.when = An), e._zod.check = (r) => {
    const o = r.value, s = o.length, i = typeof o == "string" && s >= t.length && s <= t.length * 2 ? zn(o) : s;
    if (i === t.length)
      return;
    const a = On(o), u = i > t.length;
    r.issues.push({
      origin: a,
      ...u ? { code: "too_big", maximum: t.length } : { code: "too_small", minimum: t.length },
      inclusive: !0,
      exact: !0,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Ft = /* @__PURE__ */ p("$ZodCheckStringFormat", (e, t) => {
  var n, r;
  K.init(e, t), t.pattern ? (n = e._zod).check ?? (n.check = (o) => {
    t.pattern.lastIndex = 0, !t.pattern.test(o.value) && o.issues.push({
      origin: "string",
      code: "invalid_format",
      format: t.format,
      input: o.value,
      ...t.pattern ? { pattern: t.pattern.toString() } : {},
      inst: e,
      continue: !t.abort
    });
  }) : (r = e._zod).check ?? (r.check = () => {
  });
}), rc = /* @__PURE__ */ p("$ZodCheckRegex", (e, t) => {
  Ft.init(e, t), e._zod.check = (n) => {
    t.pattern.lastIndex = 0, !t.pattern.test(n.value) && n.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: n.value,
      pattern: t.pattern.toString(),
      inst: e,
      continue: !t.abort
    });
  };
}), oc = /* @__PURE__ */ p("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = Ya), Ft.init(e, t);
}), sc = /* @__PURE__ */ p("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = qa), Ft.init(e, t);
}), ic = /* @__PURE__ */ p("$ZodCheckIncludes", (e, t) => {
  K.init(e, t);
  const n = je(t.includes), r = new RegExp(typeof t.position == "number" ? `^.{${t.position},}${n}` : n);
  t.pattern = r, e._zod.check = (o) => {
    o.value.includes(t.includes, t.position) || o.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: t.includes,
      input: o.value,
      inst: e,
      continue: !t.abort
    });
  };
}), ac = /* @__PURE__ */ p("$ZodCheckStartsWith", (e, t) => {
  K.init(e, t);
  const n = new RegExp(`^${je(t.prefix)}.*`);
  t.pattern ?? (t.pattern = n), e._zod.check = (r) => {
    r.value.startsWith(t.prefix) || r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: t.prefix,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), cc = /* @__PURE__ */ p("$ZodCheckEndsWith", (e, t) => {
  K.init(e, t);
  const n = new RegExp(`.*${je(t.suffix)}$`);
  t.pattern ?? (t.pattern = n), e._zod.check = (r) => {
    r.value.endsWith(t.suffix) || r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: t.suffix,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), uc = /* @__PURE__ */ p("$ZodCheckOverwrite", (e, t) => {
  K.init(e, t), e._zod.check = (n) => {
    n.value = t.tx(n.value);
  };
});
class lc {
  constructor(t = [], n = {}) {
    this.content = [], this.indent = 0, this.args = t, this.closed = n;
  }
  // the compiler catches a child's throw and keeps writing into this doc, so the indent has to unwind with it
  indented(t) {
    this.indent += 1;
    try {
      t(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(t) {
    if (typeof t == "function") {
      t(this, { execution: "sync" }), t(this, { execution: "async" });
      return;
    }
    const r = t.split(`
`).filter((i) => i), o = Math.min(...r.map((i) => i.length - i.trimStart().length)), s = r.map((i) => i.slice(o)).map((i) => " ".repeat(this.indent * 2) + i);
    for (const i of s)
      this.content.push(i);
  }
  compile() {
    const t = Function, n = this?.content ?? [""];
    return new t(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${n.join(`
`)}
};`)(...Object.values(this.closed));
  }
}
const dc = {
  major: 4,
  minor: 6,
  patch: 7
}, U = /* @__PURE__ */ p("$ZodType", (e, t) => {
  var n;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = dc;
  const r = e._zod.def.checks, o = e._zod.traits.has("$ZodCheck") ? [e, ...r ?? []] : r?.length ? [...r] : [];
  for (const s of o)
    for (const i of s._zod.onattach)
      i(e);
  if (o.length === 0)
    (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const s = (a, u, c) => {
      if (a.memo)
        return a;
      let l = pe(a), f;
      for (const h of u) {
        if (h._zod.def.when) {
          if (Hi(a) || !h._zod.def.when(a))
            continue;
        } else if (l)
          continue;
        const g = a.issues.length, m = h._zod.check(a);
        if (m instanceof Promise && c?.async === !1)
          throw new Ie();
        if (f || m instanceof Promise)
          f = (f ?? Promise.resolve()).then(async () => {
            await m, a.issues.length !== g && (sn(a.issues, g, e), l || (l = pe(a, g)));
          });
        else {
          if (a.issues.length === g)
            continue;
          sn(a.issues, g, e), l || (l = pe(a, g));
        }
      }
      return f ? f.then(() => a) : a;
    }, i = (a, u, c) => {
      if (pe(a))
        return a.aborted = !0, a;
      const l = s(u, o, c);
      if (l instanceof Promise) {
        if (c.async === !1)
          throw new Ie();
        return l.then((f) => e._zod.parse(f, c));
      }
      return e._zod.parse(l, c);
    };
    e._zod.run = (a, u) => {
      if (u.skipChecks)
        return e._zod.parse(a, u);
      if (u.direction === "backward") {
        const l = e._zod.parse({ value: a.value, issues: [] }, { ...u, skipChecks: !0 });
        return l instanceof Promise ? l.then((f) => i(f, a, u)) : i(l, a, u);
      }
      const c = e._zod.parse(a, u);
      if (c instanceof Promise) {
        if (u.async === !1)
          throw new Ie();
        return c.then((l) => s(l, o, u));
      }
      return s(c, o, u);
    };
  }
}, {
  // Wrappers extend this by installing a richer factory over it; reading it eagerly would defeat the laziness.
  get "~standard"() {
    return _o(this, "~standard", Oo(this));
  },
  set "~standard"(e) {
    ke(this, "~standard", e);
  }
}), zo = (e, t) => e.issues.length ? { issues: e.issues.map((n) => Se(n, t, de())) } : { value: e.value };
async function fc(e, t) {
  const n = { async: !0 };
  return zo(await e._zod.run({ value: t, issues: [] }, n), n);
}
function Oo(e) {
  return {
    validate: (t) => {
      const n = { async: !1 };
      try {
        const r = e._zod.run({ value: t, issues: [] }, n);
        if (!(r instanceof Promise))
          return zo(r, n);
      } catch {
      }
      return fc(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
const Rn = /* @__PURE__ */ p("$ZodString", (e, t) => {
  U.init(e, t), e._zod.pattern = t.pattern ?? Ja, e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = String(n.value);
      } catch {
      }
    return typeof n.value == "string" || n.issues.push({
      expected: "string",
      code: "invalid_type",
      input: n.value,
      inst: e
    }), n;
  };
}), R = /* @__PURE__ */ p("$ZodStringFormat", (e, t) => {
  Ft.init(e, t), Rn.init(e, t);
}), hc = /* @__PURE__ */ p("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = Ta), R.init(e, t);
}), pc = /* @__PURE__ */ p("$ZodUUID", (e, t) => {
  if (t.version) {
    const r = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    }[t.version];
    if (r === void 0)
      throw new Error(`Invalid UUID version: "${t.version}"`);
    t.pattern ?? (t.pattern = sr(r));
  } else
    t.pattern ?? (t.pattern = sr());
  R.init(e, t);
}), mc = /* @__PURE__ */ p("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = Ia), R.init(e, t);
}), Co = 1, zt = 2;
function $o(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function gc(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? $o(e) || zt : vc(e, t);
}
function vc(e, t) {
  if (!t.normalize && t.protocol?.source === ja.source && !/^https?:\/\//i.test(e))
    return Co;
  try {
    if (typeof URL < "u") {
      const n = URL;
      if (typeof n.parse == "function")
        return n.parse(e) ?? zt;
    }
    return new URL(e);
  } catch {
    return zt;
  }
}
const yc = /[\t\n\r]/g;
function ir(e) {
  return e.replace(yc, "");
}
function _c(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function bc(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
const wc = /* @__PURE__ */ p("$ZodURL", (e, t) => {
  R.init(e, t), e._zod.check = (n) => {
    try {
      const r = n.value.trim(), o = gc(r, t);
      if (o === Co) {
        n.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: n.value,
          inst: e,
          continue: !t.abort
        });
        return;
      }
      if (o === zt) {
        n.issues.push({
          code: "invalid_format",
          format: "url",
          input: n.value,
          inst: e,
          continue: !t.abort
        });
        return;
      }
      if (o === !0) {
        n.value = ir(r);
        return;
      }
      t.hostname && !_c(o, t.hostname) && n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: n.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !bc(o, t.protocol) && n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: n.value,
        inst: e,
        continue: !t.abort
      }), n.value = t.normalize ? o.href : ir(r);
      return;
    } catch {
      n.issues.push({
        code: "invalid_format",
        format: "url",
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
}), Sc = /* @__PURE__ */ p("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = Ra()), R.init(e, t);
}), kc = /* @__PURE__ */ p("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1))
    throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? Ca : $a(t.length)), R.init(e, t);
}), Pc = /* @__PURE__ */ p("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = ka), R.init(e, t);
}), Ec = /* @__PURE__ */ p("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = Pa), R.init(e, t);
}), zc = /* @__PURE__ */ p("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = Ea), R.init(e, t);
}), Oc = /* @__PURE__ */ p("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = za), R.init(e, t);
}), Cc = /* @__PURE__ */ p("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = Oa), R.init(e, t);
}), $c = /* @__PURE__ */ p("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Va(t)), R.init(e, t);
}), Nc = /* @__PURE__ */ p("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Wa), R.init(e, t);
}), Tc = /* @__PURE__ */ p("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = Ha(t)), R.init(e, t);
}), Ic = /* @__PURE__ */ p("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = Na), R.init(e, t);
}), Ac = /* @__PURE__ */ p("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Ua), R.init(e, t);
}), Rc = /^[0-9a-fA-F:.]+$/;
function No(e) {
  return Rc.test(e) ? $o(`http://[${e}]`) : !1;
}
const Uc = /* @__PURE__ */ p("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = Ma), R.init(e, t), e._zod.check = (n) => {
    No(n.value) || n.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Mc = /* @__PURE__ */ p("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = Za), R.init(e, t);
});
function Zc(e) {
  const t = e.split("/");
  if (t.length !== 2)
    return !1;
  const [n, r] = t;
  if (!r)
    return !1;
  const o = Number(r);
  return `${o}` !== r || o < 0 || o > 128 ? !1 : No(n);
}
const Dc = /* @__PURE__ */ p("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = Da), R.init(e, t), e._zod.check = (n) => {
    Zc(n.value) || n.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function To(e) {
  if (e === "")
    return !0;
  if (/\s/.test(e) || e.length % 4 !== 0)
    return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
const Io = /^[0-9a-zA-Z+/]*={0,2}$/, Lc = /* @__PURE__ */ p("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = Io), R.init(e, t), e._zod.check = (n) => {
    To(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Un = /^[A-Za-z0-9_-]*$/;
function Fc(e) {
  if (!Un.test(e))
    return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/"), n = t.padEnd(Math.ceil(t.length / 4) * 4, "=");
  return To(n);
}
const jc = /* @__PURE__ */ p("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = Un), R.init(e, t), e._zod.check = (n) => {
    Fc(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Bc = /* @__PURE__ */ p("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = Ba), R.init(e, t);
});
function xc(e, t = null) {
  try {
    const n = e.split(".");
    if (n.length !== 3)
      return !1;
    const [r] = n;
    if (!r)
      return !1;
    const o = JSON.parse(atob(r));
    return !("typ" in o && o?.typ !== "JWT" || !o.alg || t && (!("alg" in o) || o.alg !== t));
  } catch {
    return !1;
  }
}
const Wc = /* @__PURE__ */ p("$ZodJWT", (e, t) => {
  R.init(e, t), e._zod.check = (n) => {
    xc(n.value, t.alg) || n.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Ao = /* @__PURE__ */ p("$ZodNumber", (e, t) => {
  U.init(e, t), e._zod.pattern = In, e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = Number(n.value);
      } catch {
      }
    const o = n.value;
    if (typeof o == "number" && !Number.isNaN(o) && Number.isFinite(o))
      return n;
    const s = typeof o == "number" ? Number.isNaN(o) ? "NaN" : Number.isFinite(o) ? void 0 : String(o) : void 0;
    return n.issues.push({
      expected: "number",
      code: "invalid_type",
      input: o,
      inst: e,
      ...s ? { received: s } : {}
    }), n;
  };
}), Hc = /* @__PURE__ */ p("$ZodNumberFormat", (e, t) => {
  Qa.init(e, t), Ao.init(e, t);
}), Vc = /* @__PURE__ */ p("$ZodBoolean", (e, t) => {
  U.init(e, t), e._zod.pattern = Ga, e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = !!n.value;
      } catch {
      }
    const o = n.value;
    return typeof o == "boolean" || n.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input: o,
      inst: e
    }), n;
  };
}), Jc = /* @__PURE__ */ p("$ZodUnknown", (e, t) => {
  U.init(e, t), e._zod.parse = (n) => n;
}), Kc = /* @__PURE__ */ p("$ZodNever", (e, t) => {
  U.init(e, t), e._zod.parse = (n, r) => (n.issues.push({
    expected: "never",
    code: "invalid_type",
    input: n.value,
    inst: e
  }), n);
});
function Gc(e, t) {
  const n = tr(e._zod.def.checks);
  if (!n.length)
    return;
  const r = Math.min(...n.map((s) => s[0])), o = e._zod.parse;
  e._zod.parse = (s, i) => {
    const a = t(s.value);
    if (a > r && !i?.skipChecks && i?.direction !== "backward") {
      for (const [u, c] of tr(e._zod.def.checks))
        if (a > u && c._zod.def.when(s)) {
          const l = s.issues.length;
          return c._zod.check(s), s.issues[l].continue = !1, sn(s.issues, l, e), s;
        }
    }
    return o(s, i);
  };
}
const Yc = (e) => Array.isArray(e) ? e.length : -1;
function ar(e, t, n) {
  e.issues.length && t.issues.push(...Me(n, e.issues)), t.value[n] = e.value;
}
const qc = /* @__PURE__ */ p("$ZodArray", (e, t) => {
  U.init(e, t);
  const n = ae.memoizer;
  n?.attach(e), e._zod.parse = (r, o) => {
    const s = r.value;
    if (!Array.isArray(s))
      return r.issues.push({
        expected: "array",
        code: "invalid_type",
        input: s,
        inst: e
      }), r;
    r.value = n ? n.alloc(e, r, Array(s.length), o) : Array(s.length);
    const i = [], a = o?.abortEarly;
    for (let u = 0; u < s.length; u++) {
      const c = s[u], l = t.element._zod.run({
        value: c,
        issues: []
      }, o);
      if (l instanceof Promise)
        i.push(l.then((f) => ar(f, r, u)));
      else if (ar(l, r, u), a && l.issues.length !== 0 && pe(l))
        break;
    }
    return i.length ? Promise.all(i).then(() => r) : r;
  }, Gc(e, Yc);
});
function Ot(e, t, n, r, o, s) {
  const i = n in r, a = s === "optional";
  if (!(!i && a && o === "optional")) {
    if (e.issues.length) {
      if (o !== void 0 && a && !i)
        return;
      t.issues.push(...Me(n, e.issues));
    }
    if (!i && o === void 0) {
      e.issues.length || t.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [n]
      });
      return;
    }
    e.value === void 0 ? (i || o === "defaulted" && !a) && (t.value[n] = void 0) : t.value[n] = e.value;
  }
}
const Xc = [];
function Ro(e) {
  const t = Object.keys(e.shape), n = Object.getOwnPropertySymbols(e.shape), r = n.length ? n : Xc, o = r.length ? [...t, ...r] : t;
  for (const i of o)
    if (!e.shape?.[i]?._zod?.traits?.has("$ZodType"))
      throw new Error(`Invalid element at key "${String(i)}": expected a Zod schema`);
  const s = Zi(e.shape);
  return {
    ...e,
    allKeys: o,
    symbolKeys: r,
    // string-only: handleCatchall matches it against `for...in`, which never yields a symbol
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(s)
  };
}
function Uo(e, t, n, r, o, s, i) {
  const a = [], u = o.keySet, c = o.catchall._zod, l = c.def.type, f = c.optin, h = c.optout;
  let g = 0;
  for (const m in t) {
    if (i && n.issues.length !== g) {
      if (pe(n, g))
        break;
      g = n.issues.length;
    }
    if (u.has(m))
      continue;
    if (m === "__proto__") {
      l === "never" && a.push(m);
      continue;
    }
    if (l === "never") {
      a.push(m);
      continue;
    }
    const y = c.run({ value: t[m], issues: [] }, r);
    y instanceof Promise ? e.push(y.then((v) => Ot(v, n, m, t, f, h))) : Ot(y, n, m, t, f, h);
  }
  return a.length && n.issues.push({
    code: "unrecognized_keys",
    keys: a,
    input: t,
    inst: s,
    // Describes the shape of the input, not the validity of the parsed value, so it never aborts. The parse still fails; the schema's own checks just get to run first, and an enclosing intersection can reconcile the key against a sibling operand.
    continue: !0
  }), e.length ? Promise.all(e).then(() => n) : n;
}
const Qc = /* @__PURE__ */ p("$ZodObject", (e, t) => {
  U.init(e, t);
  const n = Object.getOwnPropertyDescriptor(t, "shape"), r = n?.get ? n.get.raw : t.shape ?? {};
  if (r) {
    const c = () => {
      const l = { ...r };
      return Object.defineProperty(t, "shape", { value: l }), c.raw = l, l;
    };
    c.raw = r, Object.defineProperty(t, "shape", { get: c });
  }
  const o = Zt(() => Ro(t));
  E(e, "propValues", (c) => {
    const l = c.def.shape, f = {};
    for (const h in l) {
      const g = l[h]._zod;
      if (g.values) {
        Object.prototype.hasOwnProperty.call(f, h) || ye(f, h, /* @__PURE__ */ new Set());
        for (const m of g.values)
          f[h].add(m);
        g.optin !== void 0 && f[h].add(void 0);
      }
    }
    return f;
  });
  const s = ot, i = t.catchall;
  let a;
  const u = ae.memoizer;
  u?.attach(e), e._zod.parse = (c, l) => {
    a ?? (a = o.value);
    const f = c.value;
    if (!s(f))
      return c.issues.push({
        expected: "object",
        code: "invalid_type",
        input: f,
        inst: e
      }), c;
    c.value = u ? u.alloc(e, c, {}, l) : {};
    const h = [], g = a.shape, m = l?.abortEarly;
    let y = c.issues.length;
    for (const v of a.allKeys) {
      if (m && c.issues.length !== y) {
        if (pe(c, y))
          break;
        y = c.issues.length;
      }
      if (v === "__proto__")
        continue;
      const w = g[v], N = w._zod.optin, Te = w._zod.optout, fe = w._zod.run({ value: f[v], issues: [] }, l);
      fe instanceof Promise ? h.push(fe.then((k) => Ot(k, c, v, f, N, Te))) : Ot(fe, c, v, f, N, Te);
    }
    return i ? Uo(h, f, c, l, o.value, e, m === !0) : h.length ? Promise.all(h).then(() => c) : c;
  };
}), eu = /* @__PURE__ */ p("$ZodObjectJIT", (e, t) => {
  Qc.init(e, t);
  const n = e._zod.parse, r = Zt(() => Ro(t)), o = ae.memoizer, s = (g) => {
    const m = r.value, y = m.symbolKeys, v = new lc(["payload", "ctx"], { shape: g, inst: e, memo: o, syms: y }), w = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`, N = (k, C) => `
          let ${k}_ab = false;
          for (let i = 0; i < ${k}.issues.length; i++) {
            const iss = ${k}.issues[i];
            iss.path = iss.path ? [${C}, ...iss.path] : [${C}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${k}_ab = true;
          }
          if (${k}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    v.write("const input = payload.value;");
    const Te = /* @__PURE__ */ Object.create(null);
    let fe = 0;
    for (const k of m.allKeys)
      Te[k] = `key_${fe++}`;
    v.write(o ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const k of m.allKeys) {
      if (k === "__proto__")
        continue;
      const C = Te[k], G = typeof k == "symbol" ? `syms[${y.indexOf(k)}]` : Ai(k), xt = `${G} in input`, Gn = g[k], Wt = Gn?._zod?.optin, Yn = Wt !== void 0, Ps = Gn?._zod?.optout === "optional";
      if (v.write(`const ${C} = ${w(G)};`), Yn && Ps) {
        const Es = Wt === "optional" ? `${C}_present` : `${C}.value !== undefined || ${C}_present`;
        v.write(`
        const ${C}_present = ${xt};
        if (!${C}.issues.length || ${C}_present) {
          if (${C}.issues.length) {${N(C, G)}
          }

          if (${Es}) {
            newResult[${G}] = ${C}.value;
          }
        }

      `);
      } else Yn ? (v.write(`
        if (${C}.issues.length) {${N(C, G)}
        }
      `), Wt === "defaulted" ? v.write(`newResult[${G}] = ${C}.value;`) : v.write(`
        if (${C}.value !== undefined || ${xt}) {
          newResult[${G}] = ${C}.value;
        }
      `)) : v.write(`
        const ${C}_present = ${xt};
        if (${C}.issues.length) {${N(C, G)}
        }
        if (!${C}_present && !${C}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${G}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${C}_present) {
          newResult[${G}] = ${C}.value;
        }

      `);
    }
    return v.write("payload.value = newResult;"), v.write("return payload;"), v.compile();
  };
  let i;
  const a = ot, u = !ae.jitless, l = u && Ui.value, f = t.catchall;
  let h;
  e._zod.parse = (g, m) => {
    h ?? (h = r.value);
    const y = g.value;
    return a(y) ? u && l && m?.async === !1 && m.jitless !== !0 ? (i || (i = s(t.shape)), g = i(g, m), f ? Uo([], y, g, m, h, e, m?.abortEarly === !0) : g) : n(g, m) : (g.issues.push({
      expected: "object",
      code: "invalid_type",
      input: y,
      inst: e
    }), g);
  };
});
function cr(e, t, n, r) {
  for (const s of e)
    if (s.issues.length === 0)
      return t.value = s.value, t;
  const o = e.filter((s) => !pe(s));
  return o.length === 1 ? (t.value = o[0].value, o[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: n,
    errors: e.map((s) => s.issues.map((i) => Se(i, r, de())))
  }), t);
}
const Mo = /* @__PURE__ */ p("$ZodUnion", (e, t) => {
  U.init(e, t), E(e, "optin", (r) => r.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : r.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0), E(e, "optout", (r) => r.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0), E(e, "values", (r) => {
    if (r.def.options.every((o) => o._zod.values))
      return new Set(r.def.options.flatMap((o) => Array.from(o._zod.values)));
  }), E(e, "pattern", (r) => {
    if (r.def.options.every((o) => o._zod.pattern)) {
      const o = r.def.options.map((s) => s._zod.pattern);
      return new RegExp(`^(${o.map((s) => Pn(s.source)).join("|")})$`);
    }
  });
  const n = t.options.length === 1 ? t.options[0]._zod.run : null;
  e._zod.parse = (r, o) => {
    if (n)
      return n(r, o);
    let s = !1;
    const i = [];
    for (const a of t.options) {
      const u = a._zod.run({
        value: r.value,
        issues: []
      }, o);
      if (u instanceof Promise)
        i.push(u), s = !0;
      else {
        if (u.issues.length === 0)
          return u;
        i.push(u);
      }
    }
    return s ? Promise.all(i).then((a) => cr(a, r, e, o)) : cr(i, r, e, o);
  };
});
function tu(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.options) {
    const r = n._zod.propValues?.[e.discriminator];
    if (!r || r.size === 0)
      throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(n)}"`);
    for (const o of r)
      if (t.has(o)) {
        if (o !== void 0)
          throw new Error(`Duplicate discriminator value "${String(o)}"`);
        t.set(o, null);
      } else
        t.set(o, n);
  }
  return t;
}
const nu = /* @__PURE__ */ p("$ZodDiscriminatedUnion", (e, t) => {
  t.inclusive = !1, Mo.init(e, t);
  const n = e._zod.parse;
  E(e, "propValues", (o) => {
    const s = {};
    let i = 0;
    for (const a of o.def.options) {
      const u = a._zod.propValues;
      if (!u || Object.keys(u).length === 0)
        throw new Error(`Invalid discriminated union option at index "${o.def.options.indexOf(a)}"`);
      u[o.def.discriminator]?.has(void 0) && i++;
      for (const [c, l] of Object.entries(u)) {
        Object.prototype.hasOwnProperty.call(s, c) || ye(s, c, /* @__PURE__ */ new Set());
        for (const f of l)
          s[c].add(f);
      }
    }
    return !o.def.unionFallback && i > 1 && s[o.def.discriminator]?.delete(void 0), s;
  }), t.options.forEach((o, s) => {
    const i = En(o._zod.def);
    if (i && !Object.prototype.hasOwnProperty.call(i, t.discriminator))
      throw new Error(`Invalid discriminated union option at index "${s}"`);
  });
  const r = Zt(() => tu(t));
  e._zod.parse = (o, s) => {
    const i = o.value;
    if (!ot(i))
      return o.issues.push({
        code: "invalid_type",
        expected: "object",
        input: i,
        inst: e
      }), o;
    const a = i?.[t.discriminator], u = r.value.get(a);
    return u && (a !== void 0 || s.direction !== "backward") ? u._zod.run(o, s) : t.unionFallback || s.direction === "backward" ? n(o, s) : (o.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      discriminator: t.discriminator,
      options: Array.from(r.value.keys()).filter((c) => r.value.get(c) !== null),
      input: i,
      path: [t.discriminator],
      inst: e
    }), o);
  };
}), ru = /* @__PURE__ */ p("$ZodIntersection", (e, t) => {
  U.init(e, t), e._zod.parse = (n, r) => {
    const o = n.value, s = t.left._zod.run({ value: o, issues: [] }, r), i = t.right._zod.run({ value: o, issues: [] }, r);
    return s instanceof Promise || i instanceof Promise ? Promise.all([s, i]).then(([u, c]) => ur(n, u, c)) : ur(n, s, i);
  };
});
function cn(e, t) {
  if (e === t)
    return { valid: !0, data: e };
  if (e instanceof Date && t instanceof Date && +e == +t)
    return { valid: !0, data: e };
  if (Fe(e) && Fe(t)) {
    const n = Object.keys(t), r = Object.keys(e).filter((s) => n.indexOf(s) !== -1), o = { ...e, ...t };
    Object.prototype.hasOwnProperty.call(o, "__proto__") && delete o.__proto__;
    for (const s of r) {
      if (s === "__proto__")
        continue;
      const i = cn(e[s], t[s]);
      if (!i.valid)
        return {
          valid: !1,
          mergeErrorPath: [s, ...i.mergeErrorPath]
        };
      o[s] = i.data;
    }
    return { valid: !0, data: o };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length)
      return { valid: !1, mergeErrorPath: [] };
    const n = [];
    for (let r = 0; r < e.length; r++) {
      const o = e[r], s = t[r], i = cn(o, s);
      if (!i.valid)
        return {
          valid: !1,
          mergeErrorPath: [r, ...i.mergeErrorPath]
        };
      n.push(i.data);
    }
    return { valid: !0, data: n };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function ur(e, t, n) {
  const r = /* @__PURE__ */ new Map();
  let o;
  const s = /* @__PURE__ */ new Map(), i = (c, l) => {
    let f;
    if (c.code === "unrecognized_keys" && !c.path?.length)
      o ?? (o = c), f = c.keys;
    else if (c.code === "invalid_key" && c.origin === "record" && c.path?.length === 1) {
      const h = String(c.path[0]);
      s.has(h) || s.set(h, c), f = [h];
    } else
      return !1;
    for (const h of f)
      r.has(h) || r.set(h, {}), r.get(h)[l] = !0;
    return !0;
  };
  for (const c of t.issues)
    i(c, "l") || e.issues.push(c);
  for (const c of n.issues)
    i(c, "r") || e.issues.push(c);
  const a = [...r].filter(([, c]) => c.l && c.r).map(([c]) => c);
  if (a.length) {
    const c = o ? a.filter((l) => o.keys.includes(l)) : [];
    c.length && e.issues.push({ ...o, keys: c });
    for (const l of a)
      !c.includes(l) && s.has(l) && e.issues.push(s.get(l));
  }
  const u = cn(t.value, n.value);
  if (!u.valid) {
    if (pe(e))
      return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(u.mergeErrorPath)}`);
  }
  return e.value = u.data, e;
}
const ou = /* @__PURE__ */ p("$ZodRecord", (e, t) => {
  U.init(e, t);
  const n = ae.memoizer;
  n?.attach(e), e._zod.parse = (r, o) => {
    const s = r.value;
    if (!Fe(s))
      return r.issues.push({
        expected: "record",
        code: "invalid_type",
        input: s,
        inst: e
      }), r;
    const i = [], a = t.keyType._zod.values;
    if (a && !t.partial) {
      r.value = n ? n.alloc(e, r, {}, o) : {};
      const u = /* @__PURE__ */ new Set();
      for (const l of a)
        if (typeof l == "string" || typeof l == "number" || typeof l == "symbol") {
          if (u.add(typeof l == "number" ? l.toString() : l), l === "__proto__")
            continue;
          const f = t.keyType._zod.run({ value: l, issues: [] }, o);
          if (f instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          if (f.issues.length) {
            r.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: f.issues.map((m) => Se(m, o, de())),
              input: l,
              path: [l],
              inst: e
            });
            continue;
          }
          const h = f.value;
          if (h === "__proto__")
            continue;
          const g = t.valueType._zod.run({ value: s[l], issues: [] }, o);
          g instanceof Promise ? i.push(g.then((m) => {
            m.issues.length && r.issues.push(...Me(l, m.issues)), r.value[h] = m.value;
          })) : (g.issues.length && r.issues.push(...Me(l, g.issues)), r.value[h] = g.value);
        }
      let c;
      for (const l in s)
        if (!u.has(l))
          if (t.mode === "loose") {
            if (l === "__proto__")
              continue;
            r.value[l] = s[l];
          } else
            c = c ?? [], c.push(l);
      c && c.length > 0 && r.issues.push({
        code: "unrecognized_keys",
        input: s,
        inst: e,
        keys: c,
        continue: !0
      });
    } else {
      r.value = n ? n.alloc(e, r, {}, o) : {};
      let u;
      for (const c of Reflect.ownKeys(s)) {
        if (c === "__proto__" || !Object.prototype.propertyIsEnumerable.call(s, c))
          continue;
        let l = t.keyType._zod.run({ value: c, issues: [] }, o);
        if (l instanceof Promise)
          throw new Error("Async schemas not supported in object keys currently");
        if (typeof c == "string" && In.test(c) && l.issues.length) {
          const m = t.keyType._zod.run({ value: Number(c), issues: [] }, o);
          if (m instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          m.issues.length === 0 && (l = m);
        }
        if (l.issues.length) {
          t.mode === "loose" ? r.value[c] = s[c] : a ? (u = u ?? [], u.push(c)) : r.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: l.issues.map((m) => Se(m, o, de())),
            input: c,
            path: [c],
            inst: e
          });
          continue;
        }
        const h = l.value;
        if (h === "__proto__")
          continue;
        const g = t.valueType._zod.run({ value: s[c], issues: [] }, o);
        g instanceof Promise ? i.push(g.then((m) => {
          m.issues.length && r.issues.push(...Me(c, m.issues)), r.value[h] = m.value;
        })) : (g.issues.length && r.issues.push(...Me(c, g.issues)), r.value[h] = g.value);
      }
      u && u.length > 0 && r.issues.push({
        code: "unrecognized_keys",
        input: s,
        inst: e,
        keys: u,
        continue: !0
      });
    }
    return i.length ? Promise.all(i).then(() => r) : r;
  };
}), su = /* @__PURE__ */ p("$ZodEnum", (e, t) => {
  U.init(e, t);
  const n = rn(t.entries), r = new Set(n);
  e._zod.values = r, E(e, "pattern", (o) => {
    const s = rn(o.def.entries).filter((i) => Mi.has(typeof i));
    return new RegExp(s.length ? `^(${s.map((i) => je(i.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (o, s) => {
    const i = o.value;
    return r.has(i) || o.issues.push({
      code: "invalid_value",
      values: n,
      input: i,
      inst: e
    }), o;
  };
}), iu = /* @__PURE__ */ p("$ZodLiteral", (e, t) => {
  U.init(e, t);
  const n = new Set(t.values);
  e._zod.values = n, E(e, "pattern", (r) => {
    const o = r.def.values;
    return new RegExp(o.length ? `^(${o.map((s) => typeof s == "string" ? je(s) : s ? je(s.toString()) : String(s)).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (r, o) => {
    const s = r.value;
    return n.has(s) || r.issues.push({
      code: "invalid_value",
      values: t.values,
      input: s,
      inst: e
    }), r;
  };
}), au = /* @__PURE__ */ p("$ZodTransform", (e, t) => {
  U.init(e, t), e._zod.optin = "optional", ae.memoizer?.guard(e), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      throw new wo(e.constructor.name);
    const o = t.transform(n.value, n);
    if (r.async)
      return (o instanceof Promise ? o : Promise.resolve(o)).then((i) => (n.value = i, n));
    if (o instanceof Promise)
      throw new Ie();
    return n.value = o, n;
  };
});
function lr(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
const Zo = /* @__PURE__ */ p("$ZodOptional", (e, t) => {
  U.init(e, t), E(e, "optin", (n) => n.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", E(e, "values", (n) => {
    const r = n.def.innerType._zod.values;
    return r ? /* @__PURE__ */ new Set([...r, void 0]) : void 0;
  }), E(e, "pattern", (n) => {
    const r = n.def.innerType._zod.pattern;
    return r ? new RegExp(`^(${Pn(r.source)})?$`) : void 0;
  }), e._zod.parse = (n, r) => {
    if (n.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted")
        return n;
      const o = t.innerType._zod.run({ value: n.value, issues: [] }, r);
      return o instanceof Promise ? o.then((s) => lr(n, s)) : lr(n, o);
    }
    return t.innerType._zod.run(n, r);
  };
}), cu = /* @__PURE__ */ p("$ZodExactOptional", (e, t) => {
  Zo.init(e, t), E(e, "values", (n) => n.def.innerType._zod.values), E(e, "pattern", (n) => n.def.innerType._zod.pattern), e._zod.parse = (n, r) => t.innerType._zod.run(n, r);
}), uu = /* @__PURE__ */ p("$ZodNullable", (e, t) => {
  U.init(e, t), E(e, "optin", (n) => n.def.innerType._zod.optin), E(e, "optout", (n) => n.def.innerType._zod.optout), E(e, "pattern", (n) => {
    const r = n.def.innerType._zod.pattern;
    return r ? new RegExp(`^(${Pn(r.source)}|null)$`) : void 0;
  }), E(e, "values", (n) => n.def.innerType._zod.values ? /* @__PURE__ */ new Set([...n.def.innerType._zod.values, null]) : void 0), e._zod.parse = (n, r) => n.value === null ? n : t.innerType._zod.run(n, r);
}), lu = /* @__PURE__ */ p("$ZodDefault", (e, t) => {
  U.init(e, t), e._zod.optin = "defaulted", E(e, "values", (n) => n.def.innerType._zod.values), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    if (n.value === void 0)
      return n.value = t.defaultValue, n;
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then((s) => dr(s, t)) : dr(o, t);
  };
});
function dr(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
const du = /* @__PURE__ */ p("$ZodPrefault", (e, t) => {
  U.init(e, t), e._zod.optin = "defaulted", E(e, "values", (n) => n.def.innerType._zod.values), e._zod.parse = (n, r) => (r.direction === "backward" || n.value === void 0 && (n.value = t.defaultValue), t.innerType._zod.run(n, r));
}), fu = /* @__PURE__ */ p("$ZodNonOptional", (e, t) => {
  U.init(e, t), E(e, "values", (n) => {
    const r = n.def.innerType._zod.values;
    return r ? new Set([...r].filter((o) => o !== void 0)) : void 0;
  }), e._zod.parse = (n, r) => {
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then((s) => fr(s, e)) : fr(o, e);
  };
});
function fr(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function hr(e, t, n, r) {
  return t.issues.length ? (e.value = n.catchValue({
    ...t,
    value: e.value,
    error: {
      issues: t.issues.map((o) => Se(o, r, de()))
    },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
const hu = /* @__PURE__ */ p("$ZodCatch", (e, t) => {
  U.init(e, t), E(e, "optin", (n) => n.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), E(e, "optout", (n) => n.def.innerType._zod.optout), E(e, "values", (n) => n.def.innerType._zod.values), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    const o = t.innerType._zod.run({ value: n.value, issues: [] }, r);
    return o instanceof Promise ? o.then((s) => hr(n, s, t, r)) : hr(n, o, t, r);
  };
}), pu = /* @__PURE__ */ p("$ZodPipe", (e, t) => {
  U.init(e, t), E(e, "values", (n) => n.def.in._zod.values), E(e, "optin", (n) => n.def.in._zod.optin), E(e, "optout", (n) => n.def.out._zod.optout), E(e, "propValues", (n) => n.def.in._zod.propValues), e._zod.parse = (n, r) => {
    if (r.direction === "backward") {
      const s = t.out._zod.run(n, r);
      return s instanceof Promise ? s.then((i) => ht(i, t.in, r)) : ht(s, t.in, r);
    }
    const o = t.in._zod.run(n, r);
    return o instanceof Promise ? o.then((s) => ht(s, t.out, r)) : ht(o, t.out, r);
  };
});
function ht(e, t, n) {
  return e.issues.some((r) => r.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({ value: e.value, issues: e.issues }, n);
}
const mu = /* @__PURE__ */ p("$ZodReadonly", (e, t) => {
  U.init(e, t), E(e, "propValues", (n) => n.def.innerType._zod.propValues), E(e, "values", (n) => n.def.innerType._zod.values), E(e, "optin", (n) => n.def.innerType?._zod?.optin), E(e, "optout", (n) => n.def.innerType?._zod?.optout), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then(pr) : pr(o);
  };
});
function pr(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
const gu = /* @__PURE__ */ p("$ZodCustom", (e, t) => {
  K.init(e, t), U.init(e, t), e._zod.parse = (n, r) => n, e._zod.check = (n) => {
    const r = n.value, o = t.fn(r);
    if (o instanceof Promise)
      return o.then((s) => mr(s, n, r, e));
    mr(o, n, r, e);
  };
});
function mr(e, t, n, r) {
  if (!e) {
    const o = {
      code: "custom",
      input: n,
      inst: r,
      // incorporates params.error into issue reporting
      path: [...r._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !r._zod.def.abort
      // params: inst._zod.def.params,
    };
    r._zod.def.params && (o.params = r._zod.def.params), t.issues.push(st(o));
  }
}
class vu extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}
const un = "~memo", gr = [];
function Do(e) {
  return e !== null && typeof e == "object";
}
function Gt(e) {
  return e.map((t) => t.path ? { ...t, path: t.path.slice() } : { ...t });
}
const Lo = /* @__PURE__ */ new WeakMap(), Ye = 0, wt = 1, Qe = 2;
function St(e, t, n) {
  const r = Lo.get(e);
  if (r !== void 0)
    return r ? Qe : Ye;
  if (t.has(e))
    return Qe;
  t.add(e);
  let o = Ye;
  const s = (l) => {
    if (o !== Qe && l?._zod) {
      const f = St(l, t);
      f > o && (o = f);
    }
  }, i = (l, f) => {
    let h = Ye;
    for (const g of Reflect.ownKeys(l)) {
      const m = Object.getOwnPropertyDescriptor(l, g);
      if (!m.enumerable)
        continue;
      const y = m.get ? wt : m.value?._zod ? St(m.value, t) : Ye;
      y > h && (h = y);
    }
    return h;
  }, a = (l) => {
    l > o && (o = l);
  }, u = e._zod.def;
  switch (u.type) {
    case "object": {
      const l = En(u);
      a(l ? i(l) : wt), s(u.catchall);
      break;
    }
    case "array":
      s(u.element);
      break;
    case "tuple":
      for (const l of u.items)
        s(l);
      s(u.rest);
      break;
    case "record":
    case "map":
      s(u.keyType), s(u.valueType);
      break;
    case "set":
      s(u.valueType);
      break;
    case "union":
      for (const l of u.options)
        s(l);
      break;
    case "intersection":
      s(u.left), s(u.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      s(u.innerType);
      break;
    case "pipe":
      s(u.in), s(u.out);
      break;
    case "function":
      s(u.input), s(u.output);
      break;
    // `$ZodLazy` caches its inner on the def, so a resolved edge is followed exactly
    case "lazy": {
      const l = u._cachedInner ?? void 0;
      a(l ? St(l, t) : wt);
      break;
    }
    // a leaf by choice: `parts` are regex fragments, not data positions
    case "template_literal":
    // leaves
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default:
      for (const l in u) {
        const f = Object.getOwnPropertyDescriptor(u, l);
        if (!f || f.get)
          continue;
        const h = f.value;
        if (!(!h || typeof h != "object")) {
          if (h._zod)
            s(h);
          else if (Array.isArray(h))
            for (const g of h)
              s(g);
        }
      }
  }
  return t.delete(e), yu(e, o);
}
function yu(e, t) {
  return t !== wt && Lo.set(e, t === Qe), t;
}
function _u(e, t) {
  let n = e.buckets.get(t);
  return n || (n = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, n)), n;
}
let pt;
const mt = [], bu = {
  alloc(e, t, n) {
    const r = pt;
    if (!r)
      return n;
    pt = void 0;
    const o = { value: n, issues: null };
    return r.set(t.value, o), mt.push(o), n;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const n = e._zod.parse, r = (o, s) => {
        if (s.direction !== "backward" && Su(s, o.value))
          throw new vu();
        return n(o, s);
      };
      e._zod.parse = r, e._zod.run === n && (e._zod.run = r);
    });
  },
  attach(e) {
    var t;
    let n, r = !1, o, s;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const i = e._zod.parse, a = (u, c) => {
        if (n === void 0) {
          const w = St(e, /* @__PURE__ */ new Set());
          if (w === Ye)
            return e._zod.parse = i, e._zod.run === a && (e._zod.run = i), i(u, c);
          w === Qe || r ? n = !0 : r = !0;
        }
        const l = u.value;
        if (!Do(l))
          return i(u, c);
        let f = c[un];
        f || (f = { buckets: /* @__PURE__ */ new WeakMap(), backEdges: void 0 }, c[un] = f);
        let h;
        o === c ? h = s : (h = _u(f, e), o = c, s = h);
        const g = h.get(l);
        if (g)
          return u.value = g.value, g.issues ? g.issues.length && u.issues.push(...Gt(g.issues)) : (u.memo = !0, f.backEdges ?? (f.backEdges = /* @__PURE__ */ new WeakSet()), f.backEdges.add(g.value)), u;
        pt = h;
        const m = mt.length, y = i(u, c);
        pt = void 0;
        const v = mt.length > m ? mt.pop() : void 0;
        return y instanceof Promise ? y.then((w) => (v && (v.issues = w.issues.length ? Gt(w.issues) : gr), w)) : (v && (v.issues = y.issues.length ? Gt(y.issues) : gr), y);
      };
      e._zod.parse = a, e._zod.run === i && (e._zod.run = a);
    });
  }
};
function wu() {
  return bu;
}
function Su(e, t) {
  const n = e[un]?.backEdges;
  return n !== void 0 && Do(t) && n.has(t);
}
const ku = () => {
  const e = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" },
    map: { unit: "entries", verb: "to have" }
  };
  function t(s) {
    return e[s] ?? null;
  }
  const n = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    currency_code: "currency code",
    credit_card: "credit card number",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  }, r = {
    // Compatibility: "nan" -> "NaN" for display
    nan: "NaN"
    // All other type names omitted - they fall back to raw values via ?? operator
  };
  function o(s, i) {
    return s === "number" && typeof i == "number" && !Number.isFinite(i) ? String(i) : r[s] ?? s;
  }
  return (s) => {
    switch (s.code) {
      case "invalid_type": {
        const i = o(s.expected), a = Ji(s.input), u = o(a, s.input);
        return `Invalid input: expected ${i}, received ${u}`;
      }
      case "invalid_value":
        return s.values.length === 1 ? `Invalid input: expected ${go(s.values[0])}` : `Invalid option: expected one of ${Qn(s.values, "|")}`;
      case "too_big": {
        const i = s.exact ? "exactly " : s.inclusive ? "<=" : "<", a = t(s.origin);
        return a ? `Too big: expected ${s.origin ?? "value"} to have ${i}${s.maximum.toString()} ${a.unit ?? "elements"}` : `Too big: expected ${s.origin ?? "value"} to be ${i}${s.maximum.toString()}`;
      }
      case "too_small": {
        const i = s.exact ? "exactly " : s.inclusive ? ">=" : ">", a = t(s.origin);
        return a ? `Too small: expected ${s.origin} to have ${i}${s.minimum.toString()} ${a.unit}` : `Too small: expected ${s.origin} to be ${i}${s.minimum.toString()}`;
      }
      case "invalid_format": {
        const i = s;
        return i.format === "starts_with" ? `Invalid string: must start with "${i.prefix}"` : i.format === "ends_with" ? `Invalid string: must end with "${i.suffix}"` : i.format === "includes" ? `Invalid string: must include "${i.includes}"` : i.format === "regex" ? `Invalid string: must match pattern ${i.pattern}` : `Invalid ${n[i.format] ?? s.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${s.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${s.keys.length > 1 ? "s" : ""}: ${Qn(s.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${s.origin}`;
      case "invalid_union":
        return s.options && Array.isArray(s.options) && s.options.length > 0 ? `Invalid discriminator value. Expected ${s.options.map((a) => `'${a}'`).join(" | ")}` : s.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
      case "invalid_element":
        return `Invalid value in ${s.origin}`;
      default:
        return "Invalid input";
    }
  };
};
function Pu() {
  return {
    localeError: ku()
  };
}
var vr;
class Eu {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
  }
  add(t, ...n) {
    const r = n[0];
    return this._map.set(t, r), r && typeof r == "object" && "id" in r && this._idmap.set(r.id, t), this;
  }
  clear() {
    return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
  }
  remove(t) {
    const n = this._map.get(t);
    return n && typeof n == "object" && "id" in n && this._idmap.delete(n.id), this._map.delete(t), this;
  }
  get(t) {
    const n = t._zod.parent;
    if (n) {
      const r = { ...this.get(n) ?? {} };
      delete r.id;
      const o = { ...r, ...this._map.get(t) };
      return Object.keys(o).length ? o : void 0;
    }
    return this._map.get(t);
  }
  has(t) {
    return this._map.has(t);
  }
}
function zu() {
  return new Eu();
}
(vr = globalThis).__zod_globalRegistry ?? (vr.__zod_globalRegistry = zu());
const qe = globalThis.__zod_globalRegistry;
function Fo(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function Ou(e, t) {
  return new e(Fo({ type: "string", ..._(t) }));
}
// @__NO_SIDE_EFFECTS__
function Cu(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $u(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Nu(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Tu(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Iu(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Au(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ru(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Uu(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Mu(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Zu(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Du(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Lu(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Fu(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ju(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Bu(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function xu(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Wu(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Hu(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Vu(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ju(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ku(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Gu(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Yu(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function qu(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Xu(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Qu(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function el(e, t) {
  return new e(Fo({ type: "number", checks: [], ..._(t) }));
}
// @__NO_SIDE_EFFECTS__
function tl(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function nl(e, t) {
  return new e({
    type: "boolean",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function rl(e) {
  return new e({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function ol(e, t) {
  return new e({
    type: "never",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function yr(e, t) {
  return new Po({
    check: "less_than",
    ..._(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Yt(e, t) {
  return new Po({
    check: "less_than",
    ..._(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function _r(e, t) {
  return new Eo({
    check: "greater_than",
    ..._(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function qt(e, t) {
  return new Eo({
    check: "greater_than",
    ..._(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function br(e, t) {
  return new Xa({
    check: "multiple_of",
    ..._(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function jo(e, t) {
  return new ec({
    check: "max_length",
    ..._(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Ct(e, t) {
  return new tc({
    check: "min_length",
    ..._(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Bo(e, t) {
  return new nc({
    check: "length_equals",
    ..._(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function sl(e, t) {
  return new rc({
    check: "string_format",
    format: "regex",
    ..._(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function il(e) {
  return new oc({
    check: "string_format",
    format: "lowercase",
    ..._(e)
  });
}
// @__NO_SIDE_EFFECTS__
function al(e) {
  return new sc({
    check: "string_format",
    format: "uppercase",
    ..._(e)
  });
}
// @__NO_SIDE_EFFECTS__
function cl(e, t) {
  return new ic({
    check: "string_format",
    format: "includes",
    ..._(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function ul(e, t) {
  return new ac({
    check: "string_format",
    format: "starts_with",
    ..._(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function ll(e, t) {
  return new cc({
    check: "string_format",
    format: "ends_with",
    ..._(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function We(e) {
  return new uc({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function dl(e) {
  return /* @__PURE__ */ We((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function fl() {
  return /* @__PURE__ */ We((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function hl() {
  return /* @__PURE__ */ We((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function pl() {
  return /* @__PURE__ */ We((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function ml() {
  return /* @__PURE__ */ We((e) => Ri(e));
}
// @__NO_SIDE_EFFECTS__
function gl(e, t, n) {
  return new e({
    type: "array",
    element: t,
    // get element() {
    //   return element;
    // },
    ..._(n)
  });
}
// @__NO_SIDE_EFFECTS__
function vl(e, t, n) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ..._(n)
  });
}
// @__NO_SIDE_EFFECTS__
function yl(e, t) {
  const n = /* @__PURE__ */ _l((r) => (r.addIssue = (o) => {
    if (typeof o == "string")
      r.issues.push(st(o, r.value, n._zod.def));
    else {
      const s = o;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = r.value), s.inst ?? (s.inst = n), s.continue ?? (s.continue = !n._zod.def.abort), r.issues.push(st(s));
    }
  }, e(r.value, r)), t);
  return n;
}
// @__NO_SIDE_EFFECTS__
function _l(e, t) {
  const n = new K({
    check: "custom",
    ..._(t)
  });
  return n._zod.check = e, n;
}
function et(e, ...t) {
  for (const n of t)
    for (const r of Reflect.ownKeys(n))
      Object.prototype.propertyIsEnumerable.call(n, r) && ye(e, r, n[r]);
  return e;
}
function xo(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? qe,
    target: t,
    unrepresentable: e?.unrepresentable ?? "throw",
    override: e?.override ?? (() => {
    }),
    io: e?.io ?? "output",
    counter: 0,
    seen: /* @__PURE__ */ new Map(),
    sharedDefsExtractedFor: void 0,
    sharedEmitDoneFor: void 0,
    cycles: e?.cycles ?? "ref",
    reused: e?.reused ?? "inline",
    intersections: [],
    deferred: [],
    external: e?.external ?? void 0
  };
}
function Pe(e, t, n, r, o) {
  const s = typeof t.unrepresentable == "function" ? t.unrepresentable({ zodSchema: e, path: r.path, message: o }) : t.unrepresentable;
  if (s === "any")
    return !1;
  if (s === void 0 || s === "throw")
    throw new Error(o);
  return Object.assign(n, s), !0;
}
function F(e, t, n = { path: [], schemaPath: [] }) {
  var r;
  const o = e._zod.def, s = t.seen.get(e);
  if (s)
    return s.count++, n.schemaPath.includes(e) && (s.cycle = n.path), s.schema;
  const i = { schema: {}, count: 1, cycle: void 0, path: n.path };
  t.seen.set(e, i), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
  const a = e._zod.toJSONSchema?.();
  if (a)
    i.schema = a;
  else {
    const l = {
      ...n,
      schemaPath: [...n.schemaPath, e],
      path: n.path
    };
    if (e._zod.processJSONSchema)
      e._zod.processJSONSchema(t, i.schema, l);
    else {
      const h = i.schema, g = t.processors[o.type];
      if (!g)
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`);
      g(e, t, h, l);
    }
    const f = e._zod.parent;
    f && (i.ref || (i.ref = f), F(f, t, l), t.seen.get(f).isParent = !0);
  }
  const u = t.metadataRegistry.get(e);
  return u && et(i.schema, u), t.io === "input" && x(e) && (delete i.schema.examples, delete i.schema.default), t.io === "input" && "_prefault" in i.schema && ((r = i.schema).default ?? (r.default = i.schema._prefault)), delete i.schema._prefault, t.seen.get(e).schema;
}
function wr(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function Wo(e, t) {
  const n = e.seen.get(t);
  if (!n)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (e.external && e.sharedDefsExtractedFor === e.external)
    return;
  const r = /* @__PURE__ */ new Map();
  for (const i of e.seen.entries()) {
    const a = e.metadataRegistry.get(i[0])?.id;
    if (a) {
      const u = r.get(a);
      if (u && u !== i[0])
        throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      r.set(a, i[0]);
    }
  }
  const o = (i) => {
    const a = e.target === "draft-2020-12" ? "$defs" : "definitions";
    if (e.external) {
      const f = e.external.registry.get(i[0])?.id, h = e.external.uri ?? ((m) => m);
      if (f)
        return { ref: h(f) };
      const g = i[1].defId ?? i[1].schema.id ?? `schema${e.counter++}`;
      return i[1].defId = g, { defId: g, ref: `${h("__shared")}#/${a}/${wr(g)}` };
    }
    const u = "#", c = `${u}/${a}/`;
    if (i[1] === n && !i[1].schema.id)
      return { ref: u };
    const l = i[1].schema.id ?? `__schema${e.counter++}`;
    return { defId: l, ref: c + wr(l) };
  }, s = (i) => {
    if (i[1].schema.$ref)
      return;
    const a = i[1], { ref: u, defId: c } = o(i);
    a.def = { ...a.schema }, c && (a.defId = c);
    const l = a.schema;
    for (const f in l)
      delete l[f];
    l.$ref = u;
  };
  if (e.cycles === "throw")
    for (const i of e.seen.entries()) {
      const a = i[1];
      if (a.cycle)
        throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (const i of e.seen.entries()) {
    const a = i[1];
    if (t === i[0]) {
      s(i);
      continue;
    }
    if (e.external) {
      const c = e.external.registry.get(i[0])?.id;
      if (t !== i[0] && c) {
        s(i);
        continue;
      }
    }
    if (e.metadataRegistry.get(i[0])?.id) {
      s(i);
      continue;
    }
    if (a.cycle) {
      s(i);
      continue;
    }
    a.count > 1 && e.reused === "ref" && s(i);
  }
  e.external && (e.sharedDefsExtractedFor = e.external);
}
function Ho(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0)
    return;
  const n = [];
  for (const r of t) {
    if (!r || typeof r != "object")
      return;
    Ho(r);
    const o = Object.keys(r);
    if (o.length !== 1 || o[0] !== "type")
      return;
    const s = r.type;
    for (const i of Array.isArray(s) ? s : [s]) {
      if (typeof i != "string")
        return;
      n.includes(i) || n.push(i);
    }
  }
  delete e.anyOf, e.type = n.length === 1 ? n[0] : n;
}
const Vo = /* @__PURE__ */ new Set(["type", "properties", "required", "additionalProperties"]), Sr = ["oneOf", "anyOf"];
function kr(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function ln(e) {
  const t = [];
  for (const s of e) {
    if (typeof s != "object" || s.type !== "object")
      return null;
    for (const i in s)
      if (!Vo.has(i))
        return null;
    t.push(s);
  }
  const n = {}, r = /* @__PURE__ */ new Set();
  for (const s of t) {
    for (const i in s.properties) {
      if (Object.prototype.hasOwnProperty.call(n, i))
        continue;
      const a = [];
      for (const c of t) {
        const l = c.properties?.[i] ?? kr(c);
        l != null && (a.some((f) => JSON.stringify(f) === JSON.stringify(l)) || a.push(l));
      }
      const u = a.length === 1 ? a[0] : ln(a) ?? { allOf: a };
      ye(n, i, u);
    }
    for (const i of s.required ?? [])
      r.add(i);
  }
  const o = { type: "object", properties: n };
  if (r.size && (o.required = [...r]), t.every((s) => s.additionalProperties === !1))
    o.additionalProperties = !1;
  else {
    const s = [];
    for (const i of t) {
      const a = kr(i);
      a && !s.some((u) => JSON.stringify(u) === JSON.stringify(a)) && s.push(a);
    }
    s.length === 1 ? o.additionalProperties = s[0] : s.length > 1 && (o.additionalProperties = { allOf: s });
  }
  return o;
}
function bl(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2)
    return;
  for (const o of Vo)
    if (o in e)
      return;
  const n = t.filter((o) => Sr.some((s) => Array.isArray(o[s])));
  let r = null;
  if (!n.length)
    r = ln(t);
  else {
    const o = n[0], s = Sr.find((u) => Array.isArray(o[u]));
    if (Object.keys(o).length !== 1)
      return;
    const i = t.filter((u) => u !== o), a = o[s].map((u) => ln([...i, u]));
    if (a.some((u) => !u))
      return;
    r = { [s]: a };
  }
  r && (delete e.allOf, et(e, r));
}
function Jo(e, t) {
  const n = e.seen.get(t);
  if (!n)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const r = (a) => {
    const u = e.seen.get(a);
    if (u.ref === null)
      return;
    const c = u.def ?? u.schema, l = { ...c }, f = u.ref;
    if (u.ref = null, f) {
      r(f);
      const g = e.seen.get(f), m = g.schema;
      if (m.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (c.allOf = c.allOf ?? [], c.allOf.push(m)) : et(c, m), et(c, l), a._zod.parent === f)
        for (const v in c)
          v === "$ref" || v === "allOf" || v in l || delete c[v];
      if (m.$ref && g.def)
        for (const v in c)
          v === "$ref" || v === "allOf" || v in g.def && JSON.stringify(c[v]) === JSON.stringify(g.def[v]) && delete c[v];
    }
    const h = a._zod.parent;
    if (h && h !== f) {
      r(h);
      const g = e.seen.get(h);
      if (g?.schema.$ref && (c.$ref = g.schema.$ref, g.def))
        for (const m in c)
          m === "$ref" || m === "allOf" || m in g.def && JSON.stringify(c[m]) === JSON.stringify(g.def[m]) && delete c[m];
    }
    e.override({
      zodSchema: a,
      jsonSchema: c,
      path: u.path ?? []
    });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (const a of [...e.seen.entries()].reverse())
      r(a[0]);
    if (e.target !== "openapi-3.0")
      for (const a of e.seen.entries())
        Ho(a[1].def ?? a[1].schema);
    for (const a of e.deferred)
      a();
    if (e.intersections.length) {
      const a = /* @__PURE__ */ new Map();
      for (const u of e.seen.values())
        for (const c of [u.schema, u.def]) {
          const l = c?.allOf;
          if (!Array.isArray(l))
            continue;
          const f = a.get(l);
          f ? f.push(c) : a.set(l, [c]);
        }
      for (const u of e.intersections)
        for (const c of a.get(u) ?? [])
          bl(c);
    }
  }
  const o = {};
  if (e.target === "draft-2020-12" ? o.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? o.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? o.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const a = e.external.registry.get(t)?.id;
    if (!a)
      throw new Error("Schema is missing an `id` property");
    o.$id = e.external.uri(a);
  }
  et(o, n.defId ? n.schema : n.def ?? n.schema);
  const s = e.metadataRegistry.get(t)?.id;
  s !== void 0 && o.id === s && delete o.id;
  const i = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external)
    for (const a of e.seen.entries()) {
      const u = a[1];
      u.def && u.defId && (u.def.id === u.defId && delete u.def.id, ye(i, u.defId, u.def));
    }
  e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(i).length > 0 && (e.target === "draft-2020-12" ? o.$defs = i : o.definitions = i);
  try {
    const a = JSON.parse(JSON.stringify(o));
    return Object.defineProperty(a, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: $t(t, "input", e.processors),
          output: $t(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), a;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function x(e, t) {
  const n = t ?? { seen: /* @__PURE__ */ new Set() };
  if (n.seen.has(e))
    return !1;
  n.seen.add(e);
  const r = e._zod.def;
  if (r.type === "transform")
    return !0;
  if (r.type === "array")
    return x(r.element, n);
  if (r.type === "set")
    return x(r.valueType, n);
  if (r.type === "lazy")
    return x(r.getter(), n);
  if (r.type === "promise" || r.type === "optional" || r.type === "nonoptional" || r.type === "nullable" || r.type === "readonly" || r.type === "default" || r.type === "prefault" || r.type === "catch")
    return x(r.innerType, n);
  if (r.type === "intersection")
    return x(r.left, n) || x(r.right, n);
  if (r.type === "record" || r.type === "map")
    return x(r.keyType, n) || x(r.valueType, n);
  if (r.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : x(r.in, n) || x(r.out, n);
  if (r.type === "object") {
    for (const o in r.shape)
      if (x(r.shape[o], n))
        return !0;
    return !1;
  }
  if (r.type === "union") {
    for (const o of r.options)
      if (x(o, n))
        return !0;
    return !1;
  }
  if (r.type === "tuple") {
    for (const o of r.items)
      if (x(o, n))
        return !0;
    return !!(r.rest && x(r.rest, n));
  }
  return !1;
}
const wl = (e, t = {}) => (n) => {
  const r = xo({ ...n, processors: t });
  return F(e, r), Wo(r, e), Jo(r, e);
}, $t = (e, t, n = {}) => (r) => {
  const { libraryOptions: o, target: s } = r ?? {}, i = xo({ ...o ?? {}, target: s, io: t, processors: n });
  return F(e, i), Wo(i, e), Jo(i, e);
}, Be = (e, t, n) => {
  (e[t] === void 0 || n > e[t]) && (e[t] = n);
}, xe = (e, t, n) => {
  (e[t] === void 0 || n < e[t]) && (e[t] = n);
}, Pr = (e, t) => {
  Be(e, "minimum", t), xe(e, "maximum", t);
}, Ko = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, Go = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, Yo = (e, t) => {
  e.mime = e.mime ? e.mime.filter((n) => t.includes(n)) : [...t];
}, qo = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, Er = (e, t) => Be(e, "minimum", t.minimum), zr = (e, t) => xe(e, "maximum", t.maximum), Or = (e) => (t, n) => {
  qo(t, n.format);
  const [r, o] = e[n.format];
  Be(t, "minimum", r), xe(t, "maximum", o);
}, Sl = {
  greater_than: (e, t) => Be(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => xe(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => Ko(e, t.value),
  number_format: Or(vo),
  bigint_format: Or(Di),
  min_length: Er,
  max_length: zr,
  length_equals: (e, t) => Pr(e, t.length),
  min_size: Er,
  max_size: zr,
  size_equals: (e, t) => Pr(e, t.size),
  string_format: (e, t) => {
    qo(e, t.format), t.pattern && Go(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => Yo(e, t.mime)
};
function ie(e) {
  const t = {}, n = e._zod.def, r = e._zod.traits.has("$ZodCheck") ? [e, ...n.checks ?? []] : n.checks ?? [];
  for (const s of r)
    Sl[s._zod.def.check]?.(t, s._zod.def);
  const o = e._zod.bag;
  o.minimum !== void 0 && Be(t, "minimum", o.minimum), o.exclusiveMinimum !== void 0 && Be(t, "exclusiveMinimum", o.exclusiveMinimum), o.maximum !== void 0 && xe(t, "maximum", o.maximum), o.exclusiveMaximum !== void 0 && xe(t, "exclusiveMaximum", o.exclusiveMaximum), o.multipleOf !== void 0 && Ko(t, o.multipleOf), o.format !== void 0 && (t.format ?? (t.format = o.format), o.format.includes("int") && (t.isInt = !0)), o.mime && Yo(t, o.mime);
  for (const s of o.patterns ?? [])
    Go(t, s);
  return t;
}
const kl = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
}, Pl = /* @__PURE__ */ new Map([
  [Io, La],
  [Un, Fa]
]), Xo = (e) => Pl.get(e) ?? e, El = (e, t, n, r) => {
  const o = n;
  o.type = "string";
  const { minimum: s, maximum: i, format: a, patterns: u, contentEncoding: c, laxFormat: l } = ie(e);
  if (typeof s == "number" && (o.minLength = s), typeof i == "number" && (o.maxLength = i), a && (o.format = kl[a] ?? a, o.format === "" && delete o.format, (a === "time" || l) && delete o.format), c && (o.contentEncoding = c), u && u.size > 0) {
    const f = [...u].map(Xo);
    f.length === 1 ? o.pattern = f[0].source : f.length > 1 && (o.allOf = [
      ...f.map((h) => ({
        ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
        pattern: h.source
      }))
    ]);
  }
}, zl = (e, t, n, r) => {
  const o = n, { minimum: s, maximum: i, multipleOf: a, exclusiveMaximum: u, exclusiveMinimum: c, isInt: l } = ie(e);
  o.type = l ? "integer" : "number";
  const f = typeof c == "number" && c >= (s ?? Number.NEGATIVE_INFINITY), h = typeof u == "number" && u <= (i ?? Number.POSITIVE_INFINITY), g = t.target === "draft-04" || t.target === "openapi-3.0";
  if (f ? g ? (o.minimum = c, o.exclusiveMinimum = !0) : o.exclusiveMinimum = c : typeof s == "number" && (o.minimum = s), h ? g ? (o.maximum = u, o.exclusiveMaximum = !0) : o.exclusiveMaximum = u : typeof i == "number" && (o.maximum = i), a) {
    const m = /* @__PURE__ */ new Set();
    for (const w of a)
      Number.isFinite(w) && w !== 0 ? m.add(Math.abs(w)) : Pe(e, t, o, r, `A multipleOf divisor of ${w} cannot be represented in JSON Schema`);
    const [y, ...v] = m;
    y !== void 0 && (o.multipleOf = y), v.length && (o.allOf = [...o.allOf ?? [], ...v.map((w) => ({ multipleOf: w }))]);
  }
}, Ol = (e, t, n, r) => {
  n.type = "boolean";
}, Cl = (e, t, n, r) => {
  n.not = {};
}, $l = (e, t, n, r) => {
}, Nl = (e, t, n, r) => {
  const o = e._zod.def, s = rn(o.entries);
  if (s.length === 0) {
    n.not = {};
    return;
  }
  s.every((i) => typeof i == "number") && (n.type = "number"), s.every((i) => typeof i == "string") && (n.type = "string"), n.enum = s;
}, Tl = (e, t, n, r) => {
  const o = e._zod.def;
  if (o.values.length === 0) {
    n.not = {};
    return;
  }
  const s = [];
  for (const i of o.values)
    if (i === void 0) {
      if (Pe(e, t, n, r, "Literal `undefined` cannot be represented in JSON Schema"))
        return;
    } else if (typeof i == "bigint") {
      if (Pe(e, t, n, r, "BigInt literals cannot be represented in JSON Schema"))
        return;
      s.push(Number(i));
    } else
      s.push(i);
  if (s.length !== 0) if (s.length === 1) {
    const i = s[0];
    n.type = i === null ? "null" : typeof i, t.target === "draft-04" || t.target === "openapi-3.0" ? n.enum = [i] : n.const = i;
  } else
    s.every((i) => typeof i == "number") && (n.type = "number"), s.every((i) => typeof i == "string") && (n.type = "string"), s.every((i) => typeof i == "boolean") && (n.type = "boolean"), s.every((i) => i === null) && (n.type = "null"), n.enum = s;
}, Il = (e, t, n, r) => {
  Pe(e, t, n, r, "Custom types cannot be represented in JSON Schema");
}, Al = (e, t, n, r) => {
  Pe(e, t, n, r, "Transforms cannot be represented in JSON Schema");
}, Rl = (e, t, n, r) => {
  const o = n, s = e._zod.def, { minimum: i, maximum: a } = ie(e);
  typeof i == "number" && (o.minItems = i), typeof a == "number" && (o.maxItems = a), o.type = "array", o.items = F(s.element, t, {
    ...r,
    path: [...r.path, "items"]
  });
};
function Nt(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? Nt(t.out) : t.type === "catch" ? Nt(t.innerType) : e._zod.optin;
}
const Ul = (e, t, n, r) => {
  const o = n, s = e._zod.def, i = s.shape;
  if (Object.getOwnPropertySymbols(i).length && Pe(e, t, o, r, "Symbol keys cannot be represented in JSON Schema"))
    return;
  o.type = "object", o.properties = {};
  for (const c in i)
    ye(o.properties, c, F(i[c], t, {
      ...r,
      path: [...r.path, "properties", c]
    }));
  const u = [];
  for (const c of Object.keys(i)) {
    const l = s.shape[c];
    (t.io === "input" ? Nt(l) === void 0 : l._zod.optout === void 0) && u.push(c);
  }
  u.length > 0 && (o.required = u), s.catchall?._zod.def.type === "never" ? o.additionalProperties = !1 : s.catchall ? s.catchall && (o.additionalProperties = F(s.catchall, t, {
    ...r,
    path: [...r.path, "additionalProperties"]
  })) : t.io === "output" && (o.additionalProperties = !1);
}, Ml = (e, t, n, r) => {
  const o = e._zod.def, s = o.inclusive === !1, i = o.options.map((a, u) => F(a, t, {
    ...r,
    path: [...r.path, s ? "oneOf" : "anyOf", u]
  }));
  s ? n.oneOf = i : n.anyOf = i;
}, Zl = (e, t, n, r) => {
  const o = e._zod.def, s = F(o.left, t, {
    ...r,
    path: [...r.path, "allOf", 0]
  }), i = F(o.right, t, {
    ...r,
    path: [...r.path, "allOf", 1]
  }), a = (c) => "allOf" in c && Object.keys(c).length === 1, u = [
    ...a(s) ? s.allOf : [s],
    ...a(i) ? i.allOf : [i]
  ];
  n.allOf = u, t.intersections.push(u);
};
function dn(e, t, n) {
  if (t.$ref) {
    if (n.has(t))
      return t;
    n.add(t);
    const m = e.get(t)?.def;
    if (!m)
      return t;
    const y = dn(e, m, n);
    return y === m ? t : y;
  }
  for (const m of ["anyOf", "oneOf"]) {
    const y = t[m];
    if (!Array.isArray(y))
      continue;
    const v = y.map((w) => dn(e, w, n));
    v.some((w, N) => w !== y[N]) && (t = { ...t, [m]: v });
  }
  const r = Array.isArray(t.type) ? t.type : [t.type], o = !r.includes("string") && r.some((m) => m === "number" || m === "integer"), s = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!o && !s?.some((m) => typeof m == "number"))
    return t;
  const { minimum: i, maximum: a, exclusiveMinimum: u, exclusiveMaximum: c, multipleOf: l, format: f, id: h, ...g } = t;
  return g.enum ? g.enum = g.enum.map((m) => typeof m == "number" ? String(m) : m) : typeof g.const == "number" && (g.const = String(g.const)), o && (g.type = "string", s || (g.pattern = (r.includes("number") ? In : Ka).source)), g;
}
const fn = /* @__PURE__ */ new WeakMap();
function Dl(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e.seen.values())
    r.def && !t.has(r.schema) && t.set(r.schema, r);
  const n = /* @__PURE__ */ new Map();
  for (const r of fn.get(e) ?? []) {
    const o = e.seen.get(r), s = (o?.def ?? o?.schema)?.propertyNames;
    if (!s || s === !0 || n.has(s))
      continue;
    const i = dn(t, s, /* @__PURE__ */ new Set());
    i !== s && n.set(s, i);
  }
  if (n.size)
    for (const r of e.seen.values())
      for (const o of [r.schema, r.def]) {
        const s = o && n.get(o.propertyNames);
        s && (o.propertyNames = s);
      }
}
const Ll = (e, t, n, r) => {
  const o = n, s = e._zod.def;
  o.type = "object";
  const i = s.keyType, a = ie(i).patterns;
  if (s.mode === "loose" && a && a.size > 0) {
    const l = F(s.valueType, t, {
      ...r,
      path: [...r.path, "patternProperties", "*"]
    });
    o.patternProperties = {};
    for (const f of a)
      ye(o.patternProperties, Xo(f).source, l);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      o.propertyNames = F(s.keyType, t, {
        ...r,
        path: [...r.path, "propertyNames"]
      });
      let l = fn.get(t);
      l || (l = [], fn.set(t, l), t.deferred.push(() => Dl(t))), l.push(e);
    }
    o.additionalProperties = F(s.valueType, t, {
      ...r,
      path: [...r.path, "additionalProperties"]
    });
  }
  const u = i._zod.values, c = t.io === "input" && Nt(s.valueType) !== void 0;
  if (u && !s.partial && !c) {
    const l = [...u].filter((f) => typeof f == "string" || typeof f == "number");
    l.length > 0 && (o.required = l.map(String));
  }
}, Fl = (e, t, n, r) => {
  const o = e._zod.def, s = F(o.innerType, t, r), i = t.seen.get(e);
  t.target === "openapi-3.0" ? (i.ref = o.innerType, n.nullable = !0) : n.anyOf = [s, { type: "null" }];
}, jl = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType;
}, Mn = /* @__PURE__ */ Symbol();
function Qo(e, t, n, r, o) {
  let s = !1;
  const i = JSON.stringify(e, (a, u) => typeof u != "bigint" ? u : (s = !0, null));
  return s ? (Pe(t, n, r, o, "BigInt defaults cannot be represented in JSON Schema"), Mn) : JSON.parse(i);
}
const Bl = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType;
  const i = Qo(o.defaultValue, e, t, n, r);
  i !== Mn && (n.default = i);
}, xl = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  if (s.ref = o.innerType, t.io !== "input")
    return;
  const i = Qo(o.defaultValue, e, t, n, r);
  i !== Mn && (n._prefault = i);
}, Wl = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType;
  let i;
  try {
    i = o.catchValue(void 0);
  } catch {
    Pe(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  n.default = i;
}, Hl = (e, t, n, r) => {
  const o = e._zod.def, s = o.in._zod.traits.has("$ZodTransform"), i = t.io === "input" ? s ? o.out : o.in : o.out;
  F(i, t, r);
  const a = t.seen.get(e);
  a.ref = i;
}, Vl = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType, n.readOnly = !0;
}, es = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType;
}, Cr = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function gt(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    get() {
      const r = n(this);
      return Object.defineProperty(this, t, { value: r, configurable: !0, writable: !0 }), r;
    },
    set(r) {
      Object.defineProperty(this, t, { value: r, configurable: !0, writable: !0 });
    }
  });
}
const Jl = (e, t) => {
  ia.init(e, t), e.name = "ZodError";
  const n = Object.getPrototypeOf(e);
  Cr.has(n) || (Cr.add(n), gt(n, "format", (r) => (o) => ua(r, o)), gt(n, "flatten", (r) => (o) => ca(r, o)), gt(n, "addIssue", (r) => (o) => {
    r.issues.push(o), r.message = JSON.stringify(r.issues, on, 2);
  }), gt(n, "addIssues", (r) => (o) => {
    r.issues.push(...o), r.message = JSON.stringify(r.issues, on, 2);
  }), Object.defineProperty(n, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, re = /* @__PURE__ */ p("ZodError", Jl, void 0, {
  Parent: Error
}), Kl = /* @__PURE__ */ Cn(re), Gl = /* @__PURE__ */ $n(re), Yl = /* @__PURE__ */ Nn(re), ql = /* @__PURE__ */ Tn(re), Xl = /* @__PURE__ */ ma(re), Ql = /* @__PURE__ */ ga(re), ed = /* @__PURE__ */ va(re), td = /* @__PURE__ */ ya(re), nd = /* @__PURE__ */ _a(re), rd = /* @__PURE__ */ ba(re), od = /* @__PURE__ */ wa(re), sd = /* @__PURE__ */ Sa(re);
function id() {
  ae.localeError || de(Pu());
}
function jt() {
  ae.memoizer || de({ memoizer: wu() });
}
const M = /* @__PURE__ */ p("ZodType", (e, t) => (id(), U.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(q(t, {
      checks: [
        ...t.checks ?? [],
        ...e.map((n) => typeof n == "function" ? { _zod: { check: n, def: { check: "custom" }, onattach: [] } } : n)
      ]
    }), { parent: !0 });
  },
  with(...e) {
    return this.check(...e);
  },
  clone(e, t) {
    return $e(this, e, t);
  },
  brand() {
    return this;
  },
  register(e, t) {
    return e.add(this, t), this;
  },
  refine(e, t) {
    return this.check(of(e, t));
  },
  superRefine(e, t) {
    return this.check(sf(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ We(e));
  },
  optional() {
    return Ir(this);
  },
  exactOptional() {
    return Hd(this);
  },
  nullable() {
    return Ar(this);
  },
  nullish() {
    return Ir(Ar(this));
  },
  nonoptional(e) {
    return qd(this, e);
  },
  array() {
    return V(this);
  },
  or(e) {
    return Zd([this, e]);
  },
  and(e) {
    return jd(this, e);
  },
  transform(e) {
    return Rr(this, Wd(e));
  },
  default(e) {
    return Kd(this, e);
  },
  prefault(e) {
    return Yd(this, e);
  },
  catch(e) {
    return Qd(this, e);
  },
  pipe(e) {
    return Rr(this, e);
  },
  readonly() {
    return nf(this);
  },
  describe(e) {
    const t = this.clone();
    return qe.add(t, { description: e }), t;
  },
  meta(...e) {
    if (e.length === 0)
      return qe.get(this);
    const t = this.clone();
    return qe.add(t, e[0]), t;
  },
  isOptional() {
    return this.safeParse(void 0).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(e, ...t) {
    return t.length === 0 ? e(this) : e(this, ...t);
  },
  // Overrides core's `~standard` to add `jsonSchema`. Must stay a prototype entry: redefining it per instance demotes instances to dictionary mode.
  get "~standard"() {
    return _o(this, "~standard", {
      ...Oo(this),
      jsonSchema: {
        input: $t(this, "input"),
        output: $t(this, "output")
      }
    });
  },
  set "~standard"(e) {
    ke(this, "~standard", e);
  },
  parse: function e(t, n) {
    return Kl(this, t, n, { callee: e });
  },
  parseAsync: async function e(t, n) {
    return await Gl(this, t, n, { callee: e });
  },
  safeParse(e, t) {
    return Yl(this, e, t);
  },
  async safeParseAsync(e, t) {
    return ql(this, e, t);
  },
  // `spa` is an alias: same function object as `safeParseAsync`, as before.
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(e) {
    ke(this, "spa", e);
  },
  validate(e, t) {
    return fa(this, e, t);
  },
  validateAsync(e, t) {
    return pa(this, e, t);
  },
  encode: function e(t, n) {
    return Xl(this, t, n, { callee: e });
  },
  decode: function e(t, n) {
    return Ql(this, t, n, { callee: e });
  },
  encodeAsync: async function e(t, n) {
    return await ed(this, t, n, { callee: e });
  },
  decodeAsync: async function e(t, n) {
    return await td(this, t, n, { callee: e });
  },
  safeEncode(e, t) {
    return nd(this, e, t);
  },
  safeDecode(e, t) {
    return rd(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return od(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return sd(this, e, t);
  },
  toJSONSchema(e) {
    return wl(this, {})(e);
  },
  // Reads through to the registry on every access, so it must not cache.
  get description() {
    return qe.get(this)?.description;
  },
  // No setter: `schema._def = x` throws, as it did when `_def` was a non-writable own property.
  get _def() {
    return this._zod.def;
  }
}), ts = /* @__PURE__ */ p(
  "_ZodString",
  (e, t) => {
    Rn.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => El(e, n, r);
  },
  /* @__PURE__ */ bo({
    format: (e) => ie(e).format ?? null,
    minLength: (e) => ie(e).minimum ?? null,
    maxLength: (e) => ie(e).maximum ?? null
  }, {
    regex(...e) {
      return this.check(/* @__PURE__ */ sl(...e));
    },
    includes(...e) {
      return this.check(/* @__PURE__ */ cl(...e));
    },
    startsWith(...e) {
      return this.check(/* @__PURE__ */ ul(...e));
    },
    endsWith(...e) {
      return this.check(/* @__PURE__ */ ll(...e));
    },
    min(...e) {
      return this.check(/* @__PURE__ */ Ct(...e));
    },
    max(...e) {
      return this.check(/* @__PURE__ */ jo(...e));
    },
    length(...e) {
      return this.check(/* @__PURE__ */ Bo(...e));
    },
    nonempty(...e) {
      return this.check(/* @__PURE__ */ Ct(1, ...e));
    },
    lowercase(e) {
      return this.check(/* @__PURE__ */ il(e));
    },
    uppercase(e) {
      return this.check(/* @__PURE__ */ al(e));
    },
    trim() {
      return this.check(/* @__PURE__ */ fl());
    },
    normalize(...e) {
      return this.check(/* @__PURE__ */ dl(...e));
    },
    toLowerCase() {
      return this.check(/* @__PURE__ */ hl());
    },
    toUpperCase() {
      return this.check(/* @__PURE__ */ pl());
    },
    slugify() {
      return this.check(/* @__PURE__ */ ml());
    }
  })
), ad = /* @__PURE__ */ p("ZodString", (e, t) => {
  Rn.init(e, t), ts.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ Cu(fd, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ Ru(pd, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ Gu($d, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ Uu(md, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ $u(hd, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ Nu(vt, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ Tu(vt, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ Iu(vt, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ Au(vt, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ Mu(gd, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ Zu(vd, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ Du(yd, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ Lu(_d, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ Vu(zd, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ Ju(Od, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ Fu(bd, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ ju(wd, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ Bu(Sd, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ xu(kd, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ Wu(Pd, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ Hu(Ed, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ Ku(Cd, e));
  },
  datetime(e) {
    return this.check(/* @__PURE__ */ Yu(cd, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ qu(ud, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ Xu(ld, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ Qu(dd, e));
  }
});
function $(e) {
  return /* @__PURE__ */ Ou(ad, e);
}
const Z = /* @__PURE__ */ p("ZodStringFormat", (e, t) => {
  R.init(e, t), ts.init(e, t);
}), cd = /* @__PURE__ */ p("ZodISODateTime", (e, t) => {
  $c.init(e, t), Z.init(e, t);
}), ud = /* @__PURE__ */ p("ZodISODate", (e, t) => {
  Nc.init(e, t), Z.init(e, t);
}), ld = /* @__PURE__ */ p("ZodISOTime", (e, t) => {
  Tc.init(e, t), Z.init(e, t);
}), dd = /* @__PURE__ */ p("ZodISODuration", (e, t) => {
  Ic.init(e, t), Z.init(e, t);
}), fd = /* @__PURE__ */ p("ZodEmail", (e, t) => {
  mc.init(e, t), Z.init(e, t);
}), hd = /* @__PURE__ */ p("ZodGUID", (e, t) => {
  hc.init(e, t), Z.init(e, t);
}), vt = /* @__PURE__ */ p("ZodUUID", (e, t) => {
  pc.init(e, t), Z.init(e, t);
}), pd = /* @__PURE__ */ p("ZodURL", (e, t) => {
  wc.init(e, t), Z.init(e, t);
}), md = /* @__PURE__ */ p("ZodEmoji", (e, t) => {
  Sc.init(e, t), Z.init(e, t);
}), gd = /* @__PURE__ */ p("ZodNanoID", (e, t) => {
  kc.init(e, t), Z.init(e, t);
}), vd = /* @__PURE__ */ p("ZodCUID", (e, t) => {
  Pc.init(e, t), Z.init(e, t);
}), yd = /* @__PURE__ */ p("ZodCUID2", (e, t) => {
  Ec.init(e, t), Z.init(e, t);
}), _d = /* @__PURE__ */ p("ZodULID", (e, t) => {
  zc.init(e, t), Z.init(e, t);
}), bd = /* @__PURE__ */ p("ZodXID", (e, t) => {
  Oc.init(e, t), Z.init(e, t);
}), wd = /* @__PURE__ */ p("ZodKSUID", (e, t) => {
  Cc.init(e, t), Z.init(e, t);
}), Sd = /* @__PURE__ */ p("ZodIPv4", (e, t) => {
  Ac.init(e, t), Z.init(e, t);
}), kd = /* @__PURE__ */ p("ZodIPv6", (e, t) => {
  Uc.init(e, t), Z.init(e, t);
}), Pd = /* @__PURE__ */ p("ZodCIDRv4", (e, t) => {
  Mc.init(e, t), Z.init(e, t);
}), Ed = /* @__PURE__ */ p("ZodCIDRv6", (e, t) => {
  Dc.init(e, t), Z.init(e, t);
}), zd = /* @__PURE__ */ p("ZodBase64", (e, t) => {
  Lc.init(e, t), Z.init(e, t);
}), Od = /* @__PURE__ */ p("ZodBase64URL", (e, t) => {
  jc.init(e, t), Z.init(e, t);
}), Cd = /* @__PURE__ */ p("ZodE164", (e, t) => {
  Bc.init(e, t), Z.init(e, t);
}), $d = /* @__PURE__ */ p("ZodJWT", (e, t) => {
  Wc.init(e, t), Z.init(e, t);
}), ns = /* @__PURE__ */ p(
  "ZodNumber",
  (e, t) => {
    Ao.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => zl(e, n, r, o), e.isFinite = !0;
  },
  /* @__PURE__ */ bo({
    minValue: (e) => {
      const { minimum: t, exclusiveMinimum: n } = ie(e);
      return Math.max(t ?? Number.NEGATIVE_INFINITY, n ?? Number.NEGATIVE_INFINITY);
    },
    maxValue: (e) => {
      const { maximum: t, exclusiveMaximum: n } = ie(e);
      return Math.min(t ?? Number.POSITIVE_INFINITY, n ?? Number.POSITIVE_INFINITY);
    },
    isInt: (e) => {
      const { isInt: t, multipleOf: n } = ie(e);
      return !!t || !!n?.some(Number.isSafeInteger);
    },
    format: (e) => ie(e).format ?? null
  }, {
    gt(e, t) {
      return this.check(/* @__PURE__ */ _r(e, t));
    },
    gte(e, t) {
      return this.check(/* @__PURE__ */ qt(e, t));
    },
    min(e, t) {
      return this.check(/* @__PURE__ */ qt(e, t));
    },
    lt(e, t) {
      return this.check(/* @__PURE__ */ yr(e, t));
    },
    lte(e, t) {
      return this.check(/* @__PURE__ */ Yt(e, t));
    },
    max(e, t) {
      return this.check(/* @__PURE__ */ Yt(e, t));
    },
    int(e) {
      return this.check($r(e));
    },
    safe(e) {
      return this.check($r(e));
    },
    positive(e) {
      return this.check(/* @__PURE__ */ _r(0, e));
    },
    nonnegative(e) {
      return this.check(/* @__PURE__ */ qt(0, e));
    },
    negative(e) {
      return this.check(/* @__PURE__ */ yr(0, e));
    },
    nonpositive(e) {
      return this.check(/* @__PURE__ */ Yt(0, e));
    },
    multipleOf(e, t) {
      return this.check(/* @__PURE__ */ br(e, t));
    },
    step(e, t) {
      return this.check(/* @__PURE__ */ br(e, t));
    },
    finite() {
      return this;
    }
  })
);
function ne(e) {
  return /* @__PURE__ */ el(ns, e);
}
const Nd = /* @__PURE__ */ p("ZodNumberFormat", (e, t) => {
  Hc.init(e, t), ns.init(e, t);
});
function $r(e) {
  return /* @__PURE__ */ tl(Nd, e);
}
const Td = /* @__PURE__ */ p("ZodBoolean", (e, t) => {
  Vc.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ol(e, n, r);
});
function ce(e) {
  return /* @__PURE__ */ nl(Td, e);
}
const Id = /* @__PURE__ */ p("ZodUnknown", (e, t) => {
  Jc.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => $l();
});
function Nr() {
  return /* @__PURE__ */ rl(Id);
}
const Ad = /* @__PURE__ */ p("ZodNever", (e, t) => {
  Kc.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => Cl(e, n, r);
});
function Rd(e) {
  return /* @__PURE__ */ ol(Ad, e);
}
const Ud = /* @__PURE__ */ p("ZodArray", (e, t) => {
  jt(), qc.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => Rl(e, n, r, o), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ Ct(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ Ct(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ jo(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ Bo(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function V(e, t) {
  return /* @__PURE__ */ gl(Ud, e, t);
}
const Md = /* @__PURE__ */ p("ZodObject", (e, t) => {
  jt(), eu.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ul(e, n, r, o), Xi(e, "shape", (n) => n._zod.def.shape, !1);
}, {
  keyof() {
    return ut(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(q(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(q(this._zod.def, { catchall: Nr() }));
  },
  loose() {
    return this.clone(q(this._zod.def, { catchall: Nr() }));
  },
  strict() {
    return this.clone(q(this._zod.def, { catchall: Rd() }));
  },
  strip() {
    return this.clone(q(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return ji(this, e);
  },
  safeExtend(e) {
    return Bi(this, e);
  },
  merge(e) {
    return xi(this, e);
  },
  pick(e) {
    return Li(this, e);
  },
  omit(e) {
    return Fi(this, e);
  },
  partial(...e) {
    return er(ss, this, e[0]);
  },
  exactPartial(...e) {
    return er(is, this, e[0], "exactPartial");
  },
  required(...e) {
    return Wi(as, this, e[0]);
  }
});
function O(e, t) {
  const n = {
    type: "object",
    shape: e ?? {},
    ..._(t)
  };
  return new Md(n);
}
const rs = /* @__PURE__ */ p("ZodUnion", (e, t) => {
  Mo.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ml(e, n, r, o), e.options = t.options;
});
function Zd(e, t) {
  return new rs({
    type: "union",
    options: e,
    ..._(t)
  });
}
const Dd = /* @__PURE__ */ p("ZodDiscriminatedUnion", (e, t) => {
  rs.init(e, t), nu.init(e, t);
});
function Ld(e, t, n) {
  return new Dd({
    type: "union",
    options: t,
    discriminator: e,
    ..._(n)
  });
}
const Fd = /* @__PURE__ */ p("ZodIntersection", (e, t) => {
  ru.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => Zl(e, n, r, o);
});
function jd(e, t) {
  return new Fd({
    type: "intersection",
    left: e,
    right: t
  });
}
const Tr = /* @__PURE__ */ p("ZodRecord", (e, t) => {
  jt(), ou.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ll(e, n, r, o), e.keyType = t.keyType, e.valueType = t.valueType;
});
function it(e, t, n) {
  return !t || !t._zod ? new Tr({
    type: "record",
    keyType: $(),
    valueType: e,
    ..._(t)
  }) : new Tr({
    type: "record",
    keyType: e,
    valueType: t,
    ..._(n)
  });
}
const hn = /* @__PURE__ */ p("ZodEnum", (e, t) => {
  su.init(e, t), M.init(e, t), e._zod.processJSONSchema = (r, o, s) => Nl(e, r, o), e.enum = t.entries, e.options = [...e._zod.values];
  const n = new Set(Object.keys(t.entries));
  e.extract = (r, o) => {
    const s = {};
    for (const i of r)
      if (n.has(i))
        s[i] = t.entries[i];
      else
        throw new Error(`Key ${i} not found in enum`);
    return new hn({
      ...t,
      checks: [],
      ..._(o),
      entries: s
    });
  }, e.exclude = (r, o) => {
    const s = { ...t.entries };
    for (const i of r)
      if (n.has(i))
        delete s[i];
      else
        throw new Error(`Key ${i} not found in enum`);
    return new hn({
      ...t,
      checks: [],
      ..._(o),
      entries: s
    });
  };
});
function ut(e, t) {
  const n = Array.isArray(e) ? Object.fromEntries(e.map((r) => [r, r])) : e;
  return new hn({
    type: "enum",
    entries: n,
    ..._(t)
  });
}
const Bd = /* @__PURE__ */ p("ZodLiteral", (e, t) => {
  iu.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => Tl(e, n, r, o), e.values = new Set(t.values), Object.defineProperty(e, "value", {
    get() {
      if (t.values.length > 1)
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return t.values[0];
    }
  });
});
function os(e, t) {
  return new Bd({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ..._(t)
  });
}
const xd = /* @__PURE__ */ p("ZodTransform", (e, t) => {
  jt(), au.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => Al(e, n, r, o), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      throw new wo(e.constructor.name);
    n.addIssue = (s) => {
      if (typeof s == "string")
        n.issues.push(st(s, n.value, t));
      else {
        const i = s;
        i.fatal && (i.continue = !1), i.code ?? (i.code = "custom"), "input" in i || (i.input = n.value), i.inst ?? (i.inst = e), n.issues.push(st(i));
      }
    };
    const o = t.transform(n.value, n);
    return o instanceof Promise ? o.then((s) => (n.value = s, n)) : (n.value = o, n);
  };
});
function Wd(e) {
  return new xd({
    type: "transform",
    transform: e
  });
}
const ss = /* @__PURE__ */ p("ZodOptional", (e, t) => {
  Zo.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => es(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Ir(e) {
  return new ss({
    type: "optional",
    innerType: e
  });
}
const is = /* @__PURE__ */ p("ZodExactOptional", (e, t) => {
  cu.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => es(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Hd(e) {
  return new is({
    type: "optional",
    innerType: e
  });
}
const Vd = /* @__PURE__ */ p("ZodNullable", (e, t) => {
  uu.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => Fl(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Ar(e) {
  return new Vd({
    type: "nullable",
    innerType: e
  });
}
const Jd = /* @__PURE__ */ p("ZodDefault", (e, t) => {
  lu.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => Bl(e, n, r, o), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Kd(e, t) {
  return new Jd({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : mo(t);
    }
  });
}
const Gd = /* @__PURE__ */ p("ZodPrefault", (e, t) => {
  du.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => xl(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Yd(e, t) {
  return new Gd({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : mo(t);
    }
  });
}
const as = /* @__PURE__ */ p("ZodNonOptional", (e, t) => {
  fu.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => jl(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function qd(e, t) {
  return new as({
    type: "nonoptional",
    innerType: e,
    ..._(t)
  });
}
const Xd = /* @__PURE__ */ p("ZodCatch", (e, t) => {
  hu.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => Wl(e, n, r, o), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Qd(e, t) {
  return new Xd({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : ea(t)
  });
}
const ef = /* @__PURE__ */ p("ZodPipe", (e, t) => {
  pu.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => Hl(e, n, r, o), e.in = t.in, e.out = t.out;
});
function Rr(e, t) {
  return new ef({
    type: "pipe",
    in: e,
    out: t
    // ...util.normalizeParams(params),
  });
}
const tf = /* @__PURE__ */ p("ZodReadonly", (e, t) => {
  mu.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => Vl(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function nf(e) {
  return new tf({
    type: "readonly",
    innerType: e
  });
}
const rf = /* @__PURE__ */ p("ZodCustom", (e, t) => {
  gu.init(e, t), M.init(e, t), e._zod.processJSONSchema = (n, r, o) => Il(e, n, r, o);
});
function of(e, t = {}) {
  return /* @__PURE__ */ vl(rf, e, t);
}
function sf(e, t) {
  return /* @__PURE__ */ yl(e, t);
}
const af = ["hour", "day", "week", "month"], cs = ["online", "error", "offline", "sleep", "maintenance"], cf = [
  "total",
  "offline",
  "error",
  "sleep",
  "low",
  "normal",
  "high",
  "maintenance"
], uf = ["ok", "degraded", "error"], lf = ["pool", "network"], df = ut(af), be = ne().int().nonnegative(), he = ne().int().nonnegative(), I = ne().nonnegative(), S = ne().nullable();
O({
  statusCode: ne().int(),
  error: $(),
  message: $()
});
const Zn = O({ id: $(), name: $() }), Dn = O({
  id: $(),
  displayName: $(),
  vendor: $().nullable(),
  nominalHashrateThs: I.nullable(),
  nominalPowerW: I.nullable()
}), Ln = O({
  start: ne().int(),
  end: ne().int(),
  granularity: df,
  timezone: $()
}), ff = O({
  miners: ce(),
  pool: ce(),
  /** The pool's recent payouts carry the subsidy / fee split. */
  poolSplit: ce(),
  /** The pool reports its own fee per payout, so gross revenue is known. */
  poolFee: ce(),
  market: ce(),
  /** At least one power meter other than the site meter. */
  meters: ce(),
  siteMeter: ce(),
  /** At least one month has a cost on Cost Input. */
  costs: ce(),
  /** The pool's or market's last sync error while its device is discovered: wired but failing. Else null. */
  errors: O({ pool: $().nullable(), market: $().nullable() })
}), hf = O({
  code: ut(["ERR_CONFIG_MISSING", "ERR_CONFIG_INVALID"]),
  message: $(),
  /** The site config as the app resolved it; null when its config names none. */
  siteConfig: $().nullable(),
  /** The hardware catalogue, likewise. */
  catalogue: $().nullable()
}), pf = O({
  configured: os(!0),
  site: O({ name: $(), timezone: $() }),
  miningUnits: V(Zn),
  models: V(Dn),
  meters: V(O({ id: $(), label: $(), siteMeter: ce() })),
  sources: ff,
  /** First and last stored miner sample; null before the first sample. */
  history: O({ firstTs: be.nullable(), lastTs: be.nullable() }),
  collector: O({
    kernelConnected: ce(),
    lastSampleAt: be.nullable(),
    status: ut(uf),
    lastError: $().nullable(),
    /** Devices the last sample read offline because their worker's cached list left them out. */
    missingDevices: ne().int().nonnegative(),
    /** Which workers left devices out, while any did. Else null. */
    warning: $().nullable(),
    sampleIntervalSec: ne().positive()
  })
}), mf = O({
  configured: os(!1),
  problem: hf
}), gf = Ld("configured", [
  pf,
  mf
]), Xt = O({
  site: S,
  byUnit: it($(), S),
  byModel: it($(), S)
}), Qt = O({
  hashrateThs: I,
  powerW: I,
  efficiencyWThs: S
}), vf = O({
  online: I,
  error: I,
  offline: I,
  sleep: I,
  maintenance: I
}), us = O({
  /** Seconds the samples cover. */
  coveredSec: I,
  hashrateThs: Xt,
  powerW: Xt,
  energyMWh: I,
  efficiencyWThs: Xt,
  nominal: Qt.extend({
    byUnit: it($(), Qt),
    byModel: it($(), Qt)
  }),
  /** Average miners in the fleet. */
  miners: I,
  status: vf
}), yf = us.extend({ ts: be }), _f = O({
  range: Ln,
  units: V(Zn),
  models: V(Dn),
  /** Buckets with at least one sample, in time order. */
  buckets: V(yf),
  /** The whole period; null when it has no samples. */
  summary: us.nullable()
}), Tt = O({
  total: he,
  offline: he,
  error: he,
  sleep: he,
  low: he,
  normal: he,
  high: he,
  maintenance: he,
  powerW: I
}), bf = Dn.extend(Tt.shape), ls = O({
  /** When the latest sample was taken; null before the first one. */
  ts: be.nullable(),
  intervalS: I.optional(),
  models: V(bf),
  /** Every configured mining unit; the counts are absent for a unit with no miners sampled. */
  units: V(Zn.extend(Tt.partial().shape)),
  site: Tt.nullable()
}), Ur = O({ id: $(), label: $() }), wf = O({
  range: Ln,
  /** The power meters other than the site meter. */
  meters: V(Ur),
  siteMeter: Ur.nullable(),
  buckets: V(
    O({
      ts: be,
      /** MWh per meter id; null when the meter has no sample in the bucket. */
      byMeter: it($(), I.nullable()),
      siteMeterMWh: I.nullable()
    })
  )
}), ds = O({
  // Pool payouts.
  payouts: he,
  /** Net of the pool fee: what the pool paid. */
  btc: I,
  /** The pool's fee on those payouts; null when the pool doesn't report it. */
  poolFeeBtc: I.nullable(),
  /** Net plus the pool fee. */
  grossBtc: I.nullable(),
  /** Block subsidy and transaction fees within `btc` (`split` on the report says where from). */
  subsidyBtc: I.nullable(),
  feesBtc: I.nullable(),
  feePercent: S,
  // Market, from the market-data worker.
  /** Mean daily BTC price. */
  priceUsd: S,
  /** Each payout at its day's price (production-date price). */
  revenueUsd: S,
  grossRevenueUsd: S,
  networkHashrateHs: S,
  networkHashpriceUsdPerPhsDay: S,
  networkHashpriceBtcPerPhsDay: S,
  /** The network's typical transaction fee rate: the mean of its daily median block fee rates. */
  networkFeeRateSatsVb: S,
  // Operations, from the miner samples.
  /** Seconds the miner samples cover. */
  coveredSec: I,
  hashrateThs: S,
  powerW: S,
  energyMWh: I,
  nominalHashrateThs: S,
  nominalPowerW: S,
  nominalEnergyMWh: I,
  /** Share of miner-time online (mining in any power mode). */
  uptimePercent: S,
  /** Hashrate over the fleet's nominal hashrate. */
  capacityFactorPercent: S,
  // Costs, from Cost Input: each month's totals prorated over the time the bucket covers.
  energyCostUsd: S,
  operationsCostUsd: S,
  allInCostUsd: S,
  // Derived. Net figures use `btc` and `revenueUsd`, gross ones `grossBtc` and `grossRevenueUsd`.
  revenueUsdPerMWh: S,
  grossRevenueUsdPerMWh: S,
  revenueSatsPerMWh: S,
  grossRevenueSatsPerMWh: S,
  hashRevenueUsdPerPhsDay: S,
  grossHashRevenueUsdPerPhsDay: S,
  hashRevenueSatsPerPhsDay: S,
  grossHashRevenueSatsPerPhsDay: S,
  energyCostUsdPerMWh: S,
  operationsCostUsdPerMWh: S,
  allInCostUsdPerMWh: S,
  hashCostUsdPerPhsDay: S,
  hashCostSatsPerPhsDay: S,
  /** All-in cost per BTC mined. */
  productionCostUsdPerBtc: S
}), Sf = ds.extend({ ts: be }), kf = O({
  range: Ln,
  /** The latest BTC price (report price); null without market data. */
  latestPriceUsd: S,
  /** Where the subsidy / fee split comes from; null when no payout has one. */
  split: ut(lf).nullable(),
  /** Buckets with miner samples or payouts, in time order. */
  buckets: V(Sf),
  /** The whole period; null when it has no samples and no payouts. */
  summary: ds.nullable()
}), Mr = ne().nonnegative().max(1e12).nullable(), fs = O({
  month: ne().int().min(1).max(12),
  energyUsd: Mr,
  operationsUsd: Mr
}), Pf = 2e3, Ef = 2100, hs = ne().int().min(Pf).max(Ef), ps = O({
  year: hs,
  months: V(fs.extend({ updatedAt: be.nullable() })).length(12)
});
O({
  year: hs,
  months: V(fs).min(1).max(12)
});
const Ne = {
  SITE: "/api/reporting/site",
  OPERATIONS: "/api/reporting/operations",
  MINERS: "/api/reporting/miners",
  CONSUMPTION: "/api/reporting/consumption",
  FINANCIALS: "/api/reporting/financials",
  COSTS: "/api/reporting/costs"
}, at = "reporting", Fn = "Check that the reporting app is running in the stack (`mdk run`), then reload.", He = (e, t, n = {}) => zs({
  url: e,
  parse: (r) => t.parse(r),
  queryKey: [at, e],
  refetchInterval: Vs.ONE_MIN,
  keepPrevious: n.keepPrevious === !0,
  unreachableHint: Fn
}), ms = () => {
  const { apiUrl: e } = ge();
  return He(e(Ne.SITE), gf);
}, jn = Os(ms, {
  name: "Site",
  // Both states in the same centred block.
  loading: /* @__PURE__ */ d("div", { className: "reporting-center", children: /* @__PURE__ */ d(Rt, {}) }),
  error: (e) => /* @__PURE__ */ d("div", { className: "reporting-center", children: /* @__PURE__ */ d(At, { title: "The reporting app is not reachable", error: e }) })
}), zf = ({ children: e }) => {
  const t = jn.useGated();
  return t.configured ? e : /* @__PURE__ */ d("div", { className: "reporting-center", children: /* @__PURE__ */ d(lo, { problem: t.problem }) });
}, Of = ({ children: e }) => /* @__PURE__ */ d(jn.Gate, { children: /* @__PURE__ */ d(zf, { children: e }) }), oe = () => {
  const e = jn.useGated();
  if (!e.configured) throw new Error("useSiteInfo needs a configured site");
  return e;
}, se = (e) => {
  const t = (n) => /* @__PURE__ */ d(Of, { children: /* @__PURE__ */ d(e, { ...n }) });
  return t.displayName = `WithSite(${e.displayName ?? e.name})`, t;
}, Ve = (e) => {
  const { apiUrl: t } = ge();
  return He(
    `${t(Ne.OPERATIONS)}?${Sn(e)}`,
    _f,
    {
      keepPrevious: !0
    }
  );
}, Ze = {
  hashrate: {
    key: "hashrate",
    label: "Hashrate",
    cut: (e) => e.hashrateThs,
    nominal: (e) => e.hashrateThs,
    nominalLine: !0,
    scales: _n
  },
  power: {
    key: "power",
    label: "Power Consumption",
    cut: (e) => e.powerW,
    nominal: (e) => e.powerW,
    nominalLine: !1,
    scales: ct
  },
  efficiency: {
    key: "efficiency",
    label: "Efficiency",
    cut: (e) => e.efficiencyWThs,
    nominal: (e) => e.efficiencyWThs,
    nominalLine: !0,
    // One unit, whatever the size.
    scales: [{ unit: A.EFFICIENCY_W_PER_TH_S, factor: 1 }]
  }
}, Zr = [
  P.blue,
  P.green,
  P.purple,
  P.orange,
  P.red,
  P.yellow,
  P.SKY_BLUE,
  P.VIOLET,
  P.LIGHT_BLUE,
  P.grey
], z = {
  actual: P.METALLIC_BLUE,
  nominal: P.red,
  // Miner statuses, as MDK's chart colours name them (mining, sleeping).
  online: Je.mining,
  error: Je.error,
  offline: Je.offline,
  sleep: Je.sleeping,
  maintenance: Je.maintenance,
  // Power modes.
  low: P.yellow,
  normal: P.green,
  high: P.SKY_BLUE,
  // Money series, the same on every Financials page.
  // As the design draws them: revenue green, cost purple (production cost
  // green beside the orange BTC price), the network's hashprice blue.
  revenue: P.green,
  cost: P.purple,
  productionCost: P.green,
  network: P.blue,
  // Hash Balance's site revenue chart, in its own design: the site's hash
  // revenue red and hashprice purple, where the cost chart beside it draws the
  // same figures as revenue green and network blue.
  hashRevenue: P.red,
  hashprice: P.purple,
  // Hash Balance's Cost / Revenue / Network Hashprice chart, in its design:
  // hash cost blue, the site's hash revenue red, the network's hashprice green.
  hashCost: P.blue,
  networkHashprice: P.green,
  // Energy Balance's charts, in their design: Site Energy Revenue red, and on
  // Site Revenue vs Cost the all-in cost orange beside revenue green.
  energyRevenue: P.red,
  allInCost: P.orange,
  subsidy: P.VIOLET,
  fees: P.SKY_BLUE,
  feePercent: P.red,
  feeRate: P.purple,
  price: P.orange,
  // Cost Summary's operations / energy split.
  energyCost: P.SKY_BLUE,
  operationsCost: P.VIOLET
}, Bn = (e) => Zr[e % Zr.length] ?? P.blue, X = "all", Bt = (e) => e.buckets.map((t) => gi(t.ts, e.range.granularity, e.range.timezone));
function kt(e, t, n = {}) {
  const r = n.model ?? X, o = n.title ?? t.label, s = n.withNominal ?? t.nominalLine, i = e.buckets.map(
    (f) => r === X ? t.cut(f).site : t.cut(f).byModel[r] ?? null
  ), a = e.buckets.map((f) => {
    if (r === X) return t.nominal(f.nominal);
    const h = f.nominal.byModel[r];
    return h === void 0 ? null : t.nominal(h);
  }), u = qr(s ? [...i, ...a] : i, t.scales), c = u.unit, l = [
    {
      label: n.actualLabel ?? o,
      values: u.values.slice(0, i.length),
      color: z.actual,
      type: "line"
    }
  ];
  return s && l.push({
    label: `Nominal ${o}`,
    values: u.values.slice(i.length),
    color: z.nominal,
    type: "line",
    dashed: !0
  }), {
    labels: Bt(e),
    unit: c,
    series: l,
    empty: e.buckets.length === 0
  };
}
function Cf(e, t, n, r = X) {
  const o = n === "model" ? e.models.map((c) => ({ id: c.id, label: c.displayName })) : e.units.filter((c) => r === X || c.id === r).map((c) => ({ id: c.id, label: c.name })), s = e.summary === null ? null : t.cut(e.summary), i = o.map((c) => s === null ? null : (n === "model" ? s.byModel[c.id] : s.byUnit[c.id]) ?? null), { unit: a, values: u } = qr(i, t.scales);
  return {
    labels: o.map((c) => c.label),
    unit: a,
    series: [
      {
        label: t.label,
        values: u,
        color: Bn(0)
      }
    ],
    empty: e.summary === null
  };
}
function $f(e, t, n = X) {
  const r = e.summary;
  if (r === null) return null;
  if (n === X) return { actual: t.cut(r).site, nominal: t.nominal(r.nominal) };
  const o = r.nominal.byModel[n];
  return {
    actual: t.cut(r).byModel[n] ?? null,
    nominal: o === void 0 ? null : t.nominal(o)
  };
}
const Nf = {
  online: "Online",
  error: "Error",
  offline: "Offline",
  sleep: "Sleep",
  maintenance: "Maintenance"
}, gs = (e, t = cs) => ({
  labels: Bt(e),
  // No unit over the axis; the tooltip still counts miners.
  valueUnit: "miners",
  series: t.map((n) => ({
    label: Nf[n],
    values: e.buckets.map((r) => r.status[n]),
    color: z[n],
    stack: "status"
  })),
  empty: e.buckets.length === 0
}), Tf = (e) => ({
  hashrate: kt(e, Ze.hashrate, { title: "Hashrate" }),
  power: kt(e, Ze.power, { title: "Power Consumption" }),
  efficiency: kt(e, Ze.efficiency, { title: "Site Efficiency" }),
  status: gs(e),
  empty: e.buckets.length === 0
}), If = (e) => J(Ve(e), Tf), Af = (e) => B(e, 0), Rf = (e) => e.empty, Uf = () => {
  const e = oe().site.timezone, t = Ee(Ce(), e, { preset: "30d" }), n = If(t.query), r = D(n, Rf), o = n.status === "ready" ? n.data : void 0;
  return /* @__PURE__ */ d(ve, { title: "Dashboard", actions: /* @__PURE__ */ d(Oe, { state: t, timezone: e }), children: /* @__PURE__ */ b("div", { className: "reporting-grid", children: [
    /* @__PURE__ */ d(T, { title: "Hashrate", state: r, expandable: !0, children: o === void 0 ? null : /* @__PURE__ */ d(L, { height: 240, ...o.hashrate }) }),
    /* @__PURE__ */ d(T, { title: "Power Consumption", state: r, expandable: !0, children: o === void 0 ? null : /* @__PURE__ */ d(L, { height: 240, ...o.power }) }),
    /* @__PURE__ */ d(T, { title: "Site Efficiency", state: r, expandable: !0, titleExtra: /* @__PURE__ */ d(io, {}), children: o === void 0 ? null : /* @__PURE__ */ d(L, { height: 240, ...o.efficiency }) }),
    /* @__PURE__ */ d(T, { title: "Miners Status", state: r, expandable: !0, children: o === void 0 ? null : /* @__PURE__ */ d(L, { stacked: !0, formatValue: Af, ...o.status }) })
  ] }) });
}, Dr = (e) => Js[e - 1]?.label ?? String(e), Mf = [
  { key: "energyUsd", header: "Monthly Energy Cost", label: "energy" },
  { key: "operationsUsd", header: "Monthly Operations Cost", label: "operations" }
], pn = (e, t) => Number(ii(e, t).slice(0, 4)), Zf = (e, t, n = Date.now()) => {
  const r = pn(n, t), o = r + 1, s = Math.min(e === null ? r : pn(e, t), r);
  return Array.from({ length: o - s + 1 }, (i, a) => o - a);
}, mn = (e) => e === null ? "" : Ks(e, 2), gn = (e) => e.months.map((t) => ({
  month: t.month,
  energyUsd: mn(t.energyUsd),
  operationsUsd: mn(t.operationsUsd)
})), ue = (e) => {
  const t = e.trim().replace(/,/g, "");
  if (t === "") return null;
  const n = Number(t);
  return Number.isFinite(n) && n >= 0 ? n : void 0;
}, Df = (e) => {
  const t = ue(e);
  return t === void 0 ? e : mn(t);
}, vs = (e) => ue(e.energyUsd) !== void 0 && ue(e.operationsUsd) !== void 0;
function Lf(e, t, n) {
  const r = [];
  for (const o of n) {
    const s = ue(o.energyUsd), i = ue(o.operationsUsd);
    if (s === void 0 || i === void 0) return null;
    const a = t.months.find((u) => u.month === o.month);
    a !== void 0 && a.energyUsd === s && a.operationsUsd === i || r.push({ month: o.month, energyUsd: s, operationsUsd: i });
  }
  return r.length === 0 ? null : { year: e, months: r };
}
const Ff = (e, t) => gn(e).some(
  (n, r) => ue(n.energyUsd) !== ue(t[r]?.energyUsd ?? "") || ue(n.operationsUsd) !== ue(t[r]?.operationsUsd ?? "") || t[r] !== void 0 && !vs(t[r])
), ys = (e, t) => `${e}?year=${t}`, jf = (e) => {
  const { apiUrl: t } = ge();
  return He(ys(t(Ne.COSTS), e), ps);
}, Bf = () => {
  const e = Cs(), { apiUrl: t } = ge(), [n, r] = j(!1), [o, s] = j(null);
  return { save: ee(
    async (a) => {
      const u = t(Ne.COSTS);
      r(!0), s(null);
      try {
        const c = await ai(u, (l) => ps.parse(l), {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(a)
        });
        return e.setQueryData([at, ys(u, a.year)], c), await e.invalidateQueries({ queryKey: [at] }), !0;
      } catch (c) {
        return s(ci(c, u, { unreachableHint: Fn })), !1;
      } finally {
        r(!1);
      }
    },
    [e, t]
  ), saving: n, error: o };
}, xf = () => {
  const { site: e, history: t } = oe(), n = Ae(
    () => Zf(t.firstTs, e.timezone),
    [t.firstTs, e.timezone]
  ), [r, o] = j(() => pn(Date.now(), e.timezone)), s = jf(r);
  return /* @__PURE__ */ b(ve, { title: "Cost Input", children: [
    /* @__PURE__ */ b("div", { className: "reporting-page__header", children: [
      /* @__PURE__ */ d(we, { variant: "body", children: "Monthly Costs" }),
      /* @__PURE__ */ b(Xr, { value: String(r), onValueChange: (i) => o(Number(i)), children: [
        /* @__PURE__ */ d(Qr, { className: "reporting-period__granularity", children: /* @__PURE__ */ d(eo, {}) }),
        /* @__PURE__ */ d(to, { children: n.map((i) => /* @__PURE__ */ d(nn, { value: String(i), children: i }, i)) })
      ] })
    ] }),
    s.status === "loading" ? /* @__PURE__ */ d(Rt, {}) : null,
    s.status === "error" ? /* @__PURE__ */ d(At, { title: "Could not load", error: s.message }) : null,
    s.status === "ready" ? (
      // A new draft for each year and each save.
      /* @__PURE__ */ d(Hf, { year: r, saved: s.data }, `${r}-${Wf(s.data)}`)
    ) : null
  ] });
}, Wf = (e) => e.months.reduce((t, n) => Math.max(t, n.updatedAt ?? 0), 0), Hf = ({ year: e, saved: t }) => {
  const [n, r] = j(() => gn(t)), { save: o, saving: s, error: i } = Bf(), a = Ae(() => Lf(e, t, n), [e, t, n]), u = n.every(vs), c = Ae(() => {
    const f = (h, g, m) => r((y) => y.map((v) => v.month === h ? { ...v, [g]: m } : v));
    return [
      {
        id: "month",
        header: "Month",
        enableSorting: !1,
        cell: ({ row: h }) => Dr(h.original.month)
      },
      ...Mf.map(({ key: h, header: g, label: m }) => ({
        id: h,
        header: g,
        enableSorting: !1,
        cell: ({ row: { original: y } }) => /* @__PURE__ */ d(
          Gs,
          {
            inputMode: "decimal",
            prefix: "$",
            wrapperClassName: "reporting-costs__input",
            "aria-label": `${Dr(y.month)} ${m} cost`,
            "aria-invalid": ue(y[h]) === void 0,
            value: y[h],
            placeholder: "Cost in USD",
            onChange: (v) => f(y.month, h, v.target.value),
            onBlur: () => f(y.month, h, Df(y[h]))
          }
        )
      }))
    ];
  }, []), l = Ff(t, n);
  return /* @__PURE__ */ b(Q, { children: [
    /* @__PURE__ */ d("div", { className: "reporting-costs__scroll", children: /* @__PURE__ */ d(
      bn,
      {
        data: n,
        columns: c,
        getRowId: (f) => String(f.month),
        enablePagination: !1,
        bordered: !0
      }
    ) }),
    /* @__PURE__ */ b("div", { className: "reporting-costs__footer", children: [
      u ? null : /* @__PURE__ */ d(we, { variant: "secondary", size: "xs", color: "error", className: "reporting-error", children: "Enter amounts as non-negative numbers, or leave them blank." }),
      i === null ? null : /* @__PURE__ */ d(we, { variant: "secondary", size: "xs", color: "error", className: "reporting-error", children: i }),
      l ? /* @__PURE__ */ d(tt, { variant: "secondary", disabled: s, onClick: () => r(gn(t)), children: "Discard changes" }) : null,
      /* @__PURE__ */ d(
        tt,
        {
          variant: "primary",
          disabled: a === null || s,
          onClick: () => {
            a !== null && o(a);
          },
          children: s ? "Saving…" : "Save Costs"
        }
      )
    ] })
  ] });
}, xn = () => {
  const e = si();
  return /* @__PURE__ */ d(tt, { variant: "secondary", onClick: () => {
    e(`../${W.COST_INPUT}`);
  }, children: "Set Monthly Cost" });
}, Vf = "var(--mdk-color-primary)", Jf = (e) => {
  const t = [e.detail, e.subtitle].filter((n) => n !== void 0);
  return t.length === 0 ? void 0 : t.map((n) => /* @__PURE__ */ d("div", { children: n }, n));
}, Ue = ({ tiles: e, columns: t, className: n }) => {
  const r = ["reporting-tiles"];
  return t !== void 0 && r.push(`reporting-tiles--${t}`), n !== void 0 && r.push(n), /* @__PURE__ */ d("div", { className: r.join(" "), children: e.map((o) => {
    const s = {
      variant: "flat",
      name: o.name,
      ...o.caption === void 0 ? {} : { caption: o.caption }
    }, i = `${o.name}-${o.caption ?? ""}`;
    return o.missing === void 0 ? /* @__PURE__ */ d(
      Xe,
      {
        ...s,
        value: o.value,
        ...o.tag === void 0 ? {} : { tag: o.tag },
        ...o.accent === !0 ? { color: Vf } : {},
        detail: Jf(o)
      },
      i
    ) : /* @__PURE__ */ d(
      Xe,
      {
        ...s,
        className: "reporting-tile--not-wired",
        detail: /* @__PURE__ */ d(Mt, { source: o.missing, size: "inline" })
      },
      i
    );
  }) });
}, Wn = 10, _s = ["USD", "BTC"], Hn = (e) => e === "USD" ? 2 : 8, Vn = (e, t) => t === null ? e : e.map((n) => n.needs === "costs" ? { ...n, missing: t } : n), H = (e, t, n) => {
  for (const r of e) {
    if (r === "pool" && !t.pool)
      return t.errors.pool === null ? "pool" : "poolUnreachable";
    if (r === "market" && !t.market)
      return t.errors.market === null ? "market" : "marketUnreachable";
    if (r === "costs" && !t.costs) return "costs";
    const o = n !== void 0 && (n.summary?.payouts ?? 0) > 0;
    if (r === "poolSplit" && o && n.split !== "pool") return "poolSplit";
    if (r === "split" && o && n.split === null) return "split";
  }
  return e.includes("costs") && n !== void 0 && n.summary !== null && n.summary.allInCostUsd === null ? n.buckets.some((r) => r.allInCostUsd !== null) ? "costsPartial" : "costs" : null;
}, te = (e, t, n, r) => {
  const o = n.map(({ read: i, ...a }) => ({ ...a, values: e.buckets.map(i) })), s = {
    labels: Bt(e),
    unit: t,
    series: o,
    empty: o.every((i) => i.values.every((a) => a === null || a === 0))
  };
  return r !== void 0 && (s.rightUnit = r), s;
}, It = (e, t, n = 1) => e === null || t === null || t === 0 ? null : e / t * n, Lr = (e) => e === null ? null : e / 1e3;
function Kf(e) {
  const t = e.summary, n = (r, o, s, i = !1) => ({
    name: r,
    needs: "costs",
    accent: i,
    value: le(o, A.USD_PER_MWH),
    subtitle: `${Ge(s)} in the period`
  });
  return {
    tiles: [
      n("All-in Cost", t?.allInCostUsdPerMWh ?? null, t?.allInCostUsd ?? null, !0),
      n("Energy Cost", t?.energyCostUsdPerMWh ?? null, t?.energyCostUsd ?? null),
      n("Operations Cost", t?.operationsCostUsdPerMWh ?? null, t?.operationsCostUsd ?? null)
    ],
    productionCost: te(e, yi, [
      { label: "BTC Price", color: z.price, read: (r) => Lr(r.priceUsd) },
      {
        label: "Production Cost",
        color: z.productionCost,
        read: (r) => Lr(r.productionCostUsdPerBtc)
      }
    ]),
    allInCost: te(e, A.USD_PER_MWH, [
      { label: "All-in Cost", color: z.cost, read: (r) => r.allInCostUsdPerMWh }
    ]),
    split: t === null || t.energyCostUsdPerMWh === null || t.operationsCostUsdPerMWh === null ? null : {
      slices: [
        {
          label: "Operations",
          value: t.operationsCostUsdPerMWh,
          color: z.operationsCost
        },
        { label: "Energy", value: t.energyCostUsdPerMWh, color: z.energyCost }
      ]
    }
  };
}
const Gf = (e) => e === "USD" ? A.USD_PER_MWH : A.BTC_PER_MWH, en = (e, t) => t === "USD" ? { revenue: e.revenueUsdPerMWh, cost: e.allInCostUsdPerMWh } : {
  revenue: e.revenueSatsPerMWh === null ? null : e.revenueSatsPerMWh / Ut,
  cost: It(e.allInCostUsdPerMWh, e.priceUsd)
};
function Yf(e, t, n, r = null) {
  const o = Gf(t), s = e.summary, i = (c, l, f = !1) => ({
    name: c,
    value: le(l ?? null, A.USD_PER_MWH),
    ...f ? { needs: "costs" } : {}
  }), a = (c, l) => ({
    name: c,
    value: le(l == null ? null : l / Ht, A.POWER_MW, 2)
  }), u = [
    {
      label: "Revenue",
      color: z.revenue,
      read: (c) => en(c, t).revenue
    }
  ];
  return n && u.unshift({
    label: "All-In Cost",
    color: z.allInCost,
    read: (c) => en(c, t).cost
  }), {
    revenueTiles: [
      {
        name: "Bitcoin revenue",
        value: Pt(s?.btc ?? null, "BTC"),
        subtitle: "From pool payouts",
        ...r === null ? {} : { missing: r }
      }
    ],
    revenue: te(e, o, [
      {
        label: "Site Energy Revenue",
        color: z.energyRevenue,
        read: (c) => en(c, t).revenue
      }
    ]),
    revenueVsCost: te(e, o, u),
    power: te(e, A.POWER_MW, [
      {
        label: "Power Consumption",
        color: z.actual,
        type: "line",
        read: (c) => It(c.powerW, Ht)
      },
      {
        label: "Nominal Energy Consumption",
        color: z.nominal,
        type: "line",
        dashed: !0,
        read: (c) => It(c.nominalPowerW, Ht)
      }
    ]),
    costTiles: [
      a("Avg Power Consumption", s?.powerW),
      i("Avg Energy Cost", s?.energyCostUsdPerMWh, !0),
      i("Avg All-In Cost", s?.allInCostUsdPerMWh, !0),
      a("Avg Nominal Energy Consumption", s?.nominalPowerW),
      i("Avg Operations Cost", s?.operationsCostUsdPerMWh, !0),
      i("Avg Energy Revenue", s?.revenueUsdPerMWh)
    ]
  };
}
const qf = 1e18, Fr = (e) => e === null ? null : e / Ut, jr = (e, t) => t === "USD" ? {
  revenue: e.hashRevenueUsdPerPhsDay,
  cost: e.hashCostUsdPerPhsDay,
  network: e.networkHashpriceUsdPerPhsDay
} : {
  revenue: Fr(e.hashRevenueSatsPerPhsDay),
  cost: Fr(e.hashCostSatsPerPhsDay),
  network: e.networkHashpriceBtcPerPhsDay
}, Xf = (e) => e === "USD" ? A.USD_PER_PH_S_DAY : A.BTC_PER_PH_S_DAY;
function Qf(e, t, n) {
  const r = Xf(t), o = Hn(t), s = e.summary === null ? null : jr(e.summary, t), i = (c, l) => ({
    name: c,
    value: le(l ?? null, r, o)
  }), a = (c) => (l) => jr(l, t)[c], u = [
    { label: "Hash Revenue", color: z.hashRevenue, read: a("revenue") },
    { label: "Network Hashprice", color: z.networkHashprice, read: a("network") }
  ];
  return n && u.unshift({ label: "Hash Cost", color: z.hashCost, read: a("cost") }), {
    revenueTiles: [
      i("Avg Hash Revenue", s?.revenue),
      i("Avg Network Hashprice", s?.network)
    ],
    costTiles: [
      // The tab's headline figure, in MDK's primary colour, as in the design.
      { ...i("Avg Hash Cost", s?.cost), needs: "costs", accent: !0 },
      i("Avg Hash Revenue", s?.revenue),
      i("Avg Network Hashprice", s?.network)
    ],
    siteRevenue: te(e, r, [
      { label: "Site Hash Revenue", color: z.hashRevenue, read: a("revenue") }
    ]),
    networkHashrate: te(e, A.HASHRATE_EH_S, [
      {
        label: "Network Hashrate",
        color: z.price,
        type: "line",
        read: (c) => c.networkHashrateHs === null ? null : c.networkHashrateHs / qf
      }
    ]),
    networkHashprice: te(e, r, [
      { label: "Network Hashprice", color: z.hashprice, read: a("network") }
    ]),
    costRevenueNetwork: te(e, r, u)
  };
}
const bs = [
  { value: "BTC", label: qn.BTC },
  { value: "sats", label: qn.sats },
  { value: "receipt", label: "USD at Receipt" },
  { value: "report", label: "USD at Report" }
], eh = (e) => bs.some((t) => t.value === e), th = (e) => eh(e) && !no(e), yt = (e, t, n, r, o, s, i) => ({
  name: e,
  caption: t,
  ...i === null ? {} : { missing: i },
  value: le(n, o, s),
  tag: "Net",
  subtitle: r === null ? "Gross: pool fee not reported" : `Gross ${le(r, o, s)}`
});
function nh(e, t, n) {
  const r = e.summary, o = H(["pool"], t), s = H(["pool", "market"], t), i = r?.btc ?? null, a = i === null || e.latestPriceUsd === null ? null : i * e.latestPriceUsd, u = (h, g) => h == null ? le(null, "") : g(h), c = [
    {
      name: "Total Bitcoin",
      value: Pt(i, n),
      accent: !0,
      // The same amount in the other unit, as the design shows it.
      ...i === null ? {} : { detail: Pt(i, n === "BTC" ? "sats" : "BTC") },
      subtitle: "From pool payouts",
      ...o === null ? {} : { missing: o }
    },
    {
      name: "Revenue at Receipt Price",
      value: Ge(r?.revenueUsd ?? null),
      subtitle: `Effective ${Ge(It(r?.revenueUsd ?? null, i))}/BTC`,
      ...s === null ? {} : { missing: s }
    },
    {
      name: "Revenue at Report Price",
      value: Ge(a),
      subtitle: `Current ${Ge(e.latestPriceUsd)}/BTC`,
      ...s === null ? {} : { missing: s }
    }
  ], l = [
    yt(
      "Avg Mining Revenue per MWh",
      "At Prod. Date Price",
      r?.revenueUsdPerMWh ?? null,
      r?.grossRevenueUsdPerMWh ?? null,
      A.USD_PER_MWH,
      2,
      s
    ),
    yt(
      "Avg Hash Revenue",
      "At Prod. Date Price",
      r?.hashRevenueUsdPerPhsDay ?? null,
      r?.grossHashRevenueUsdPerPhsDay ?? null,
      A.USD_PER_PH_S_DAY,
      2,
      s
    ),
    yt(
      "Avg Mining Revenue per MWh",
      "In Bitcoin Terms",
      r?.revenueSatsPerMWh ?? null,
      r?.grossRevenueSatsPerMWh ?? null,
      A.SATS_PER_MWH,
      0,
      o
    ),
    yt(
      "Avg Hash Revenue",
      "In Bitcoin Terms",
      r?.hashRevenueSatsPerPhsDay ?? null,
      r?.grossHashRevenueSatsPerPhsDay ?? null,
      A.SATS_PER_PH_S_DAY,
      0,
      o
    ),
    {
      name: "Avg Power Consumption",
      value: u(r?.powerW, (h) => nt(De(h, ct)))
    },
    {
      name: "Avg Hashrate",
      value: u(r?.hashrateThs, (h) => nt(De(h, _n)))
    },
    { name: "Mining Uptime", value: le(r?.uptimePercent ?? null, A.PERCENT, 1) },
    {
      name: "Hashrate Capacity Factor",
      value: le(r?.capacityFactorPercent ?? null, A.PERCENT, 1)
    }
  ], f = r === null || r.subsidyBtc === null || r.feesBtc === null ? null : {
    unit: n,
    slices: [
      { label: "Subsidy", value: r.subsidyBtc, color: z.subsidy },
      { label: "Fees", value: r.feesBtc, color: z.fees }
    ]
  };
  return { totals: c, metrics: l, split: f, empty: r === null || r.payouts === 0 };
}
const rh = {
  BTC: { unit: bt.BTC_LABEL, read: (e) => e.btc },
  sats: { unit: A.SATS, read: (e) => e.btc * Ut },
  receipt: { unit: bt.USD_LABEL, read: (e) => e.revenueUsd },
  report: {
    unit: bt.USD_LABEL,
    read: (e, t) => t === null ? null : e.btc * t
  }
}, oh = (e) => e.split === null || e.split.slices.every((t) => t.value === 0);
function sh(e, t, n) {
  const { unit: r, read: o } = rh[t];
  return te(e, r, [
    { label: n, color: z.revenue, read: (s) => o(s, e.latestPriceUsd) }
  ]);
}
const ih = (e, t = "BTC") => {
  const n = (r) => r === null || t === "BTC" ? r : r * Ut;
  return te(
    e,
    t === "BTC" ? bt.BTC_LABEL : A.SATS,
    [
      {
        label: "Subsidy",
        color: z.subsidy,
        stack: "split",
        read: (r) => n(r.subsidyBtc)
      },
      { label: "Fees", color: z.fees, stack: "split", read: (r) => n(r.feesBtc) },
      {
        label: "Fee %",
        color: z.feePercent,
        type: "line",
        axis: "right",
        read: (r) => r.feePercent
      }
    ],
    A.PERCENT
  );
}, ah = (e) => te(e, A.SATS_PER_VBYTE, [
  { label: "Average Fee Rate", color: z.feeRate, read: (t) => t.networkFeeRateSatsVb }
]), lt = (e) => {
  const { apiUrl: t } = ge();
  return He(
    `${t(Ne.FINANCIALS)}?${Sn(e)}`,
    kf,
    {
      keepPrevious: !0
    }
  );
}, ch = (e, t, n) => {
  const { site: r, sources: o } = oe();
  return J(
    lt(e),
    ee(
      (s) => ({
        ...nh(s, o, t),
        chart: sh(s, n, r.name)
      }),
      [o, t, n, r.name]
    )
  );
}, uh = (e, t) => J(
  lt(e),
  ee(
    (n) => ({
      chart: ih(n, t),
      feeRate: ah(n),
      report: n
    }),
    [t]
  )
), lh = (e) => J(
  lt(e),
  ee((t) => ({ ...Kf(t), report: t }), [])
), dh = (e, t, n) => J(
  lt(e),
  ee(
    (r) => ({ ...Qf(r, t, n), report: r }),
    [t, n]
  )
), fh = (e, t, n) => {
  const { sources: r } = oe();
  return J(
    lt(e),
    ee(
      (o) => ({
        ...Yf(o, t, n, H(["pool"], r)),
        report: o
      }),
      [t, n, r]
    )
  );
}, hh = 0.46, ph = (e) => e.productionCost.empty, mh = (e) => e.allInCost.empty, gh = (e) => e.split === null || e.split.slices.every((t) => t.value === 0), vh = () => {
  const { site: e, sources: t } = oe(), n = Ee(Ce(), e.timezone, { preset: "12m" }), r = lh(n.query), o = r.status === "ready" ? r.data : void 0, s = H(["costs"], t, o?.report), i = s === "costsPartial" ? null : s;
  return /* @__PURE__ */ b(
    ve,
    {
      title: "Cost Summary",
      headerAction: /* @__PURE__ */ d(xn, {}),
      actions: /* @__PURE__ */ d(Oe, { state: n, timezone: e.timezone }),
      children: [
        /* @__PURE__ */ d(
          T,
          {
            title: "Production Cost / Price",
            state: D(r, ph, i),
            children: o === void 0 ? null : /* @__PURE__ */ d(
              L,
              {
                height: 400,
                showDataLabels: !0,
                categoryPercentage: hh,
                ...o.productionCost
              }
            )
          }
        ),
        /* @__PURE__ */ b("div", { className: "reporting-costs-row", children: [
          /* @__PURE__ */ d(
            T,
            {
              title: "Operations / Energy Cost",
              state: D(r, gh, s),
              notWiredSize: "short",
              children: o?.split == null ? null : /* @__PURE__ */ d(
                wn,
                {
                  data: o.split.slices,
                  unit: A.USD_PER_MWH,
                  height: 200,
                  borderWidth: 6,
                  minSliceAngle: Wn,
                  legendPosition: "bottom",
                  formatValue: Jr
                }
              )
            }
          ),
          o === void 0 ? /* @__PURE__ */ d("div", {}) : /* @__PURE__ */ d(Ue, { columns: 1, tiles: Vn(o.tiles, s) }),
          /* @__PURE__ */ d(T, { title: "Avg All-in Cost", state: D(r, mh, i), children: o === void 0 ? null : /* @__PURE__ */ d(L, { ...o.allInCost }) })
        ] })
      ]
    }
  );
}, yh = [
  { value: "revenue", label: "Energy Revenue" },
  { value: "cost", label: "Energy Cost" }
], _h = 0.5, bh = 0, tn = (e) => (t) => e(t).empty, wh = () => {
  const { site: e, sources: t } = oe(), n = Ee(Ce(), e.timezone, { preset: "12m" }), [r, o] = j("revenue"), [s, i] = j("USD"), a = H(["costs"], t), u = fh(n.query, s, a === null), c = u.status === "ready" ? u.data : void 0, l = H(["pool", "market"], t), f = H(["costs"], t, c?.report), h = Hn(s), g = (N) => B(N, h), m = s === "USD" ? bh : h, y = (N) => B(N, m), v = /* @__PURE__ */ d(Le, { options: _s, value: s, onChange: i }), w = /* @__PURE__ */ d(
    T,
    {
      title: "Power",
      state: D(
        u,
        tn((N) => N.power)
      ),
      children: c === void 0 ? null : /* @__PURE__ */ d(L, { ...c.power })
    }
  );
  return /* @__PURE__ */ b(
    ve,
    {
      title: "Energy Balance",
      headerAction: /* @__PURE__ */ d(xn, {}),
      actions: /* @__PURE__ */ d(Oe, { state: n, timezone: e.timezone }),
      children: [
        /* @__PURE__ */ d(
          Le,
          {
            fullWidth: !0,
            options: yh,
            value: r,
            onChange: o,
            itemAriaLabel: (N) => `Show ${N}`
          }
        ),
        r === "revenue" ? /* @__PURE__ */ b(Q, { children: [
          /* @__PURE__ */ d(
            T,
            {
              title: "Site Energy Revenue",
              state: D(
                u,
                tn((N) => N.revenue),
                l
              ),
              headerAction: v,
              children: c === void 0 ? null : /* @__PURE__ */ d(L, { showDataLabels: !0, formatValue: g, ...c.revenue })
            }
          ),
          c === void 0 ? null : /* @__PURE__ */ d(Ue, { columns: 1, tiles: c.revenueTiles }),
          w
        ] }) : /* @__PURE__ */ b(Q, { children: [
          c === void 0 ? null : /* @__PURE__ */ d(Ue, { columns: 3, tiles: Vn(c.costTiles, f) }),
          /* @__PURE__ */ d(
            T,
            {
              title: "Site Revenue vs Cost",
              state: D(
                u,
                tn((N) => N.revenueVsCost),
                l
              ),
              headerAction: v,
              children: c === void 0 ? null : /* @__PURE__ */ d(
                L,
                {
                  showDataLabels: !0,
                  categoryPercentage: _h,
                  formatValue: y,
                  ...c.revenueVsCost
                }
              )
            }
          ),
          f === null ? null : /* @__PURE__ */ d(Mt, { source: f, size: "inline" }),
          w
        ] })
      ]
    }
  );
}, Sh = [
  { value: "revenue", label: "Hash Revenue" },
  { value: "cost", label: "Hash Cost" }
], kh = 0.65, _t = (e) => (t) => e(t).empty, Ph = () => {
  const { site: e, sources: t } = oe(), n = Ee(Ce(), e.timezone, { preset: "12m" }), [r, o] = j("revenue"), [s, i] = j("USD"), a = H(["costs"], t), u = dh(n.query, s, a === null), c = u.status === "ready" ? u.data : void 0, l = H(["pool", "market"], t), f = H(["market"], t), h = H(["costs"], t, c?.report), g = Hn(s), m = (v) => B(v, g), y = /* @__PURE__ */ d(Le, { options: _s, value: s, onChange: i });
  return /* @__PURE__ */ b(
    ve,
    {
      title: "Hash Balance",
      headerAction: /* @__PURE__ */ d(xn, {}),
      actions: /* @__PURE__ */ d(Oe, { state: n, timezone: e.timezone }),
      children: [
        /* @__PURE__ */ d(
          Le,
          {
            fullWidth: !0,
            options: Sh,
            value: r,
            onChange: o,
            itemAriaLabel: (v) => `Show ${v}`
          }
        ),
        r === "revenue" ? /* @__PURE__ */ b(Q, { children: [
          /* @__PURE__ */ d(
            T,
            {
              title: "Site Hash Revenue",
              state: D(
                u,
                _t((v) => v.siteRevenue),
                l
              ),
              headerAction: y,
              children: c === void 0 ? null : /* @__PURE__ */ d(L, { showDataLabels: !0, formatValue: m, ...c.siteRevenue })
            }
          ),
          /* @__PURE__ */ b("div", { className: "reporting-hash-grid", children: [
            c === void 0 ? /* @__PURE__ */ d("div", {}) : /* @__PURE__ */ d(Ue, { columns: 2, tiles: c.revenueTiles, className: "reporting-hash-grid__tiles" }),
            /* @__PURE__ */ d(
              T,
              {
                title: "Network Hashrate",
                className: "reporting-hash-grid__hashrate",
                state: D(
                  u,
                  _t((v) => v.networkHashrate),
                  f
                ),
                children: c === void 0 ? null : /* @__PURE__ */ d(L, { height: 200, ...c.networkHashrate })
              }
            ),
            /* @__PURE__ */ d(
              T,
              {
                title: "Bitcoin Network Hashprice",
                className: "reporting-hash-grid__hashprice",
                state: D(
                  u,
                  _t((v) => v.networkHashprice),
                  f
                ),
                children: c === void 0 ? null : /* @__PURE__ */ d(L, { height: 340, formatValue: m, ...c.networkHashprice })
              }
            )
          ] })
        ] }) : /* @__PURE__ */ b(Q, { children: [
          c === void 0 ? null : /* @__PURE__ */ d(Ue, { columns: 3, tiles: Vn(c.costTiles, h) }),
          /* @__PURE__ */ d(
            T,
            {
              title: "Cost / Revenue / Network Hashprice",
              state: D(
                u,
                _t((v) => v.costRevenueNetwork),
                l
              ),
              headerAction: y,
              children: c === void 0 ? null : /* @__PURE__ */ d(
                L,
                {
                  categoryPercentage: kh,
                  formatValue: m,
                  ...c.costRevenueNetwork
                }
              )
            }
          ),
          h === null ? null : /* @__PURE__ */ d(Mt, { source: h, size: "inline" })
        ] })
      ]
    }
  );
}, Eh = (e) => e.chart.empty, zh = () => {
  const { site: e, sources: t } = oe(), n = Ee(Ce(), e.timezone, { preset: "12m" }), [r, o] = j("BTC"), [s, i] = j(null), a = s ?? r, u = (m) => {
    o(m), i(null);
  }, c = (m) => {
    no(m) ? u(m) : th(m) && i(m);
  }, l = ch(n.query, r, a), f = l.status === "ready" ? l.data : void 0, h = H(["pool"], t), g = h ?? (f !== void 0 && !f.empty && f.split === null ? "split" : null);
  return /* @__PURE__ */ b(
    ve,
    {
      title: "Revenue Summary",
      actions: /* @__PURE__ */ d(Oe, { state: n, timezone: e.timezone, children: /* @__PURE__ */ d(ro, { label: "Bitcoin Unit", value: r, onChange: u }) }),
      children: [
        f === void 0 ? null : /* @__PURE__ */ d(Ue, { columns: 3, tiles: f.totals }),
        /* @__PURE__ */ d(
          T,
          {
            title: "Mining Revenue",
            state: D(l, Eh, h),
            headerAction: /* @__PURE__ */ d(
              Le,
              {
                options: bs,
                value: a,
                onChange: c
              }
            ),
            children: f === void 0 ? null : /* @__PURE__ */ d(L, { showDataLabels: !0, formatValue: Oh(a), ...f.chart })
          }
        ),
        /* @__PURE__ */ b("div", { className: "reporting-split", children: [
          /* @__PURE__ */ d(T, { title: "Subsidy / Fees", state: D(l, oh, g), children: f?.split == null ? null : (
            // Fees can be 0.5% of revenue: drawn at a minimum angle, with a
            // 1px gap rather than the devkit's 4px, as the border is drawn over each slice.
            /* @__PURE__ */ d(
              wn,
              {
                data: f.split.slices,
                borderWidth: 1,
                minSliceAngle: Wn,
                legendPosition: "bottom",
                formatValue: (m) => Pt(m, f.split?.unit ?? r)
              }
            )
          ) }),
          f === void 0 ? null : /* @__PURE__ */ d(Ue, { columns: 2, tiles: f.metrics })
        ] })
      ]
    }
  );
}, Oh = (e) => (t) => B(t, e === Ys.BTC ? 2 : 0), Ch = (e) => B(e, 2), $h = (e) => e.chart.empty, Nh = (e) => e.feeRate.empty, Th = () => {
  const { site: e, sources: t } = oe(), n = Ee(Ce(), e.timezone, { preset: "12m" }), [r, o] = j("BTC"), s = uh(n.query, r), i = s.status === "ready" ? s.data : void 0, a = H(["pool", "poolSplit"], t, i?.report);
  return /* @__PURE__ */ b(
    ve,
    {
      title: "Subsidy / Fee",
      actions: /* @__PURE__ */ d(Oe, { state: n, timezone: e.timezone, children: /* @__PURE__ */ d(ro, { label: "Bitcoin Unit", value: r, onChange: o }) }),
      children: [
        /* @__PURE__ */ d(T, { title: "Subsidy / Fees", state: D(s, $h, a), children: i === void 0 ? null : /* @__PURE__ */ d(L, { stacked: !0, ...i.chart }) }),
        /* @__PURE__ */ d(
          T,
          {
            title: "Average Fees in sats/vB",
            state: D(s, Nh, H(["market"], t)),
            children: i === void 0 ? null : /* @__PURE__ */ d(L, { showDataLabels: !0, formatValue: Ch, ...i.feeRate })
          }
        )
      ]
    }
  );
}, Ih = (e, t, n, r = X) => J(
  Ve(e),
  ee(
    (o) => ({ chart: Cf(o, t, n, r) }),
    [t, n, r]
  )
), Ah = (e, t, n = X) => J(
  Ve(e),
  ee(
    (r) => {
      const o = r.models.find((i) => i.id === n)?.displayName, s = o === void 0 ? `Site ${t.label}` : `${o} ${t.label}`;
      return {
        // "Actual …" beside "Nominal …" in the legend, as in the design.
        chart: kt(r, t, {
          model: n,
          title: s,
          actualLabel: t.nominalLine ? `Actual ${s}` : s
        }),
        summary: $f(r, t, n)
      };
    },
    [t, n]
  )
), Rh = (e) => J(
  Ve(e),
  ee((t) => ({ models: t.models, units: t.units }), [])
), Br = ({
  label: e,
  value: t,
  onChange: n,
  options: r
}) => /* @__PURE__ */ d(Qs, { label: e, children: /* @__PURE__ */ b(Xr, { value: t, onValueChange: n, children: [
  /* @__PURE__ */ d(Qr, { className: "reporting-filter", children: /* @__PURE__ */ d(eo, {}) }),
  /* @__PURE__ */ b(to, { children: [
    /* @__PURE__ */ d(nn, { value: X, children: "All" }),
    r.map((o) => /* @__PURE__ */ d(nn, { value: o.value, children: o.label }, o.value))
  ] })
] }) }), ws = (e) => e.chart.empty, Jn = ({
  title: e,
  metric: t,
  titleExtra: n,
  siteViewExtra: r,
  extraTabs: o = [],
  showAverage: s = !0
}) => {
  const i = oe().site.timezone, a = Ce(), u = Ee(a, i, { preset: "30d" }), [c, l] = a, f = c.get("view") ?? "site", h = ee(
    (k) => l(
      (C) => {
        const G = new URLSearchParams(C);
        return G.set("view", k), G;
      },
      { replace: !0 }
    ),
    [l]
  ), [g, m] = j(X), [y, v] = j(X), w = Rh(u.query), N = w.status === "ready" ? w.data.models : [], Te = w.status === "ready" ? w.data.units : [], fe = o.find((k) => k.id === f);
  return /* @__PURE__ */ d(ve, { title: e, children: /* @__PURE__ */ b(qs, { value: f, onValueChange: h, children: [
    /* @__PURE__ */ b(Xs, { children: [
      /* @__PURE__ */ d(dt, { value: "site", children: "Site View" }),
      /* @__PURE__ */ d(dt, { value: "type", children: "Miner Type View" }),
      /* @__PURE__ */ d(dt, { value: "unit", children: "Mining Unit View" }),
      o.map((k) => /* @__PURE__ */ d(dt, { value: k.id, children: k.label }, k.id))
    ] }),
    /* @__PURE__ */ d(ao, { children: /* @__PURE__ */ b(
      Oe,
      {
        state: u,
        timezone: i,
        showGranularity: f !== "type" && f !== "unit",
        children: [
          f === "site" ? /* @__PURE__ */ d(
            Br,
            {
              label: "Miner Type",
              value: g,
              onChange: m,
              options: N.map((k) => ({ value: k.id, label: k.displayName }))
            }
          ) : null,
          f === "unit" ? /* @__PURE__ */ d(
            Br,
            {
              label: "Mining Unit",
              value: y,
              onChange: v,
              options: Te.map((k) => ({ value: k.id, label: k.name }))
            }
          ) : null
        ]
      }
    ) }),
    /* @__PURE__ */ b(ft, { value: "site", children: [
      /* @__PURE__ */ d(
        Mh,
        {
          metric: t,
          query: u.query,
          model: g,
          titleExtra: n,
          showAverage: s
        }
      ),
      r?.(u)
    ] }),
    /* @__PURE__ */ d(ft, { value: "type", children: /* @__PURE__ */ d(xr, { metric: t, query: u.query, by: "model", only: X }) }),
    /* @__PURE__ */ d(ft, { value: "unit", children: /* @__PURE__ */ d(xr, { metric: t, query: u.query, by: "unit", only: y }) }),
    fe === void 0 ? null : /* @__PURE__ */ d(ft, { value: fe.id, children: fe.render(u) })
  ] }) });
}, Uh = (e, t) => {
  const n = t?.actual ?? null;
  if (n === null) return;
  const { value: r, unit: o } = De(n, e.scales);
  return { label: `Average ${e.label}`, value: B(r, 2), unit: o };
}, Mh = ({
  metric: e,
  query: t,
  model: n,
  titleExtra: r,
  showAverage: o
}) => {
  const s = Ah(t, e, n);
  return /* @__PURE__ */ d(
    T,
    {
      title: `Site ${e.label}`,
      titleExtra: r,
      state: D(s, ws),
      highlightedValue: o && s.status === "ready" ? Uh(e, s.data.summary) : void 0,
      children: s.status === "ready" ? /* @__PURE__ */ d(L, { ...s.data.chart }) : null
    }
  );
}, Zh = (e) => B(e, 2), xr = ({
  metric: e,
  query: t,
  by: n,
  only: r
}) => {
  const o = Ih(t, e, n, r), s = `${e.label} by ${n === "model" ? "Miner Type" : "Mining Unit"}`;
  return /* @__PURE__ */ d(T, { title: s, state: D(o, ws), children: o.status === "ready" ? /* @__PURE__ */ b(Q, { children: [
    /* @__PURE__ */ d(we, { variant: "secondary", color: "muted", children: "Average over the selected period." }),
    /* @__PURE__ */ d(L, { showDataLabels: !0, formatValue: Zh, ...o.data.chart })
  ] }) : null });
}, Dh = () => /* @__PURE__ */ d(Jn, { title: "Efficiency", metric: Ze.efficiency, titleExtra: /* @__PURE__ */ d(io, {}) });
function Lh(e) {
  const t = Bt(e), n = e.meters.map((r, o) => ({
    label: r.label,
    values: e.buckets.map((s) => s.byMeter[r.id] ?? null),
    color: Bn(o),
    stack: "meters"
  }));
  return e.siteMeter !== null && n.push({
    label: e.siteMeter.label,
    values: e.buckets.map((r) => r.siteMeterMWh),
    color: z.nominal,
    stack: "site"
  }), {
    report: e,
    rows: e.buckets.map((r, o) => ({
      ts: r.ts,
      period: t[o] ?? "",
      site: r.siteMeterMWh,
      byMeter: r.byMeter
    })),
    chart: { labels: t, unit: pi, series: n, empty: e.buckets.length === 0 }
  };
}
function Fh(e) {
  const { report: t, rows: n } = e, r = [
    { header: "Period", value: (o) => new Date(o.ts).toISOString() },
    ...t.siteMeter === null ? [] : [
      {
        header: `${t.siteMeter.label} (MWh)`,
        value: (o) => o.site ?? void 0
      }
    ],
    ...t.meters.map((o) => ({
      header: `${o.label} (MWh)`,
      value: (s) => s.byMeter[o.id] ?? void 0
    }))
  ];
  return ui(r, n);
}
const jh = (e) => {
  const { apiUrl: t } = ge(), n = He(
    `${t(Ne.CONSUMPTION)}?${Sn(e)}`,
    wf,
    {
      keepPrevious: !0
    }
  );
  return J(n, Lh);
}, Bh = (e, t) => {
  const { granularity: n, start: r } = t;
  return ee(() => {
    if (e === void 0) return;
    const o = new Date(r).toISOString().slice(0, 10);
    li(Fh(e), `consumption-${n}-${o}.csv`, "text/csv");
  }, [e, n, r]);
}, Wr = (e, t, n) => ({
  id: e,
  header: t,
  accessorFn: (r) => n(r) ?? null,
  cell: ({ row: r }) => B(n(r.original), 3)
}), xh = (e) => {
  if (e === void 0) return [];
  const { siteMeter: t, meters: n } = e.report, r = [
    { accessorKey: "period", header: "Period" }
  ];
  t !== null && r.push(Wr("site", `${t.label} total`, (o) => o.site));
  for (const o of n) r.push(Wr(o.id, o.label, (s) => s.byMeter[o.id]));
  return r;
}, Wh = (e) => e.chart.empty, Hh = ({ period: e }) => {
  const t = jh(e.query), n = t.status === "ready" ? t.data : void 0, [r, o] = j({ pageIndex: 0, pageSize: 20 }), s = Ae(() => xh(n), [n]), i = Bh(n, e.query), a = D(t, Wh);
  return /* @__PURE__ */ b(Q, { children: [
    /* @__PURE__ */ d(we, { variant: "secondary", color: "muted", children: "Energy per power meter, in MWh." }),
    /* @__PURE__ */ d(
      T,
      {
        title: "Energy per Meter",
        state: a,
        headerAction: /* @__PURE__ */ d(
          ei,
          {
            formats: ["csv"],
            label: "Export CSV",
            disabled: n === void 0 || n.chart.empty,
            onExport: i
          }
        ),
        children: n === void 0 ? null : /* @__PURE__ */ d(L, { ...n.chart })
      }
    ),
    /* @__PURE__ */ d(T, { title: "Consumption by Period", state: a, children: n === void 0 ? null : /* @__PURE__ */ d(
      bn,
      {
        data: n.rows,
        columns: s,
        getRowId: (u) => String(u.ts),
        pagination: r,
        onPaginationChange: o
      }
    ) })
  ] });
}, Vh = ["all", "offline", "maintenance"], vn = {
  all: {
    label: "All Miners",
    total: "Total Miner Count",
    none: "No miners in the latest snapshot.",
    count: "total"
  },
  offline: {
    label: "Miners Offline",
    total: "Miners Offline",
    none: "No miners offline right now.",
    count: "offline",
    statuses: ["offline"]
  },
  maintenance: {
    label: "Miners in Maintenance",
    total: "Miners in Maintenance",
    none: "No miners in maintenance right now.",
    count: "maintenance",
    statuses: ["maintenance"]
  }
}, Jh = (e, t) => {
  const n = e.models.map((r, o) => ({
    label: r.displayName,
    value: r[t],
    color: Bn(o)
  })).filter((r) => r.value > 0);
  return {
    slices: n,
    total: n.reduce((r, o) => r + o.value, 0),
    empty: e.models.length === 0,
    ts: e.ts
  };
}, Kh = {
  offline: "Offline",
  error: "Error",
  sleep: "Sleep",
  low: "Low",
  normal: "Normal",
  high: "High",
  maintenance: "Maintenance"
}, Gh = (e) => e !== "total", Ss = cf.filter(
  Gh
).map((e) => ({ key: e, label: Kh[e] })), Yh = (e) => ({
  units: e.units.map((t) => {
    const n = Tt.safeParse(t);
    return { id: t.id, name: t.name, counts: n.success ? n.data : null };
  }),
  ts: e.ts
}), Kn = () => {
  const { apiUrl: e } = ge();
  return He(e(Ne.MINERS), ls);
}, qh = (e) => J(
  Kn(),
  ee((t) => Jh(t, vn[e].count), [e])
), Xh = () => J(Kn(), Yh), Qh = (e, t) => J(
  Ve(e),
  ee((n) => gs(n, t), [t])
), ep = () => {
  const { apiUrl: e } = ge(), t = e(Ne.MINERS);
  return $s({
    url: `${t}?refresh=true`,
    parse: (n) => ls.parse(n),
    queryKey: [at, t],
    invalidate: [at],
    unreachableHint: Fn
  });
}, tp = (e) => e === null ? "No data yet, please click in Refresh to load it." : `Last data updated at ${e}, please click in Refresh to update the data.`, ks = ({
  ts: e,
  timezone: t,
  title: n = "Data Update Feed",
  message: r = tp
}) => {
  const { refresh: o, refreshing: s, error: i } = ep(), a = r(typeof e == "number" ? vi(e, t) : null);
  return /* @__PURE__ */ d(
    ti,
    {
      className: "reporting-snapshot",
      type: "accent",
      role: "status",
      showIcon: !0,
      icon: /* @__PURE__ */ d(ni, {}),
      iconSize: 26,
      title: n,
      description: /* @__PURE__ */ b(Q, { children: [
        a,
        i === null ? null : /* @__PURE__ */ b(we, { variant: "secondary", size: "xs", color: "error", children: [
          "Refresh failed: ",
          i
        ] })
      ] }),
      action: /* @__PURE__ */ d(tt, { variant: "secondary", onClick: o, loading: s, children: "Refresh" })
    }
  );
}, np = (e, t) => ({
  id: e,
  header: t,
  size: 104,
  accessorFn: (n) => n[e],
  // A count on a fill of its status or power mode's colour, as wide as its column, as in the design.
  cell: ({ row: n }) => /* @__PURE__ */ d(oo, { className: "reporting-count", color: z[e], title: t, children: B(n.original[e], 0) })
}), rp = [
  {
    accessorKey: "displayName",
    header: "Miner Type",
    size: 260,
    cell: ({ row: e }) => /* @__PURE__ */ b("div", { className: "reporting-model", children: [
      /* @__PURE__ */ d("span", { children: e.original.displayName }),
      /* @__PURE__ */ b("span", { className: "reporting-model__meta", children: [
        B(e.original.total, 0),
        " miners ·",
        " ",
        nt(De(e.original.powerW, ct))
      ] })
    ] })
  },
  ...Ss.map((e) => np(e.key, e.label))
], op = (e) => e.models.length === 0, sp = (e) => e === null ? "No snapshot yet. Refresh to load it." : `Miner power modes as of ${e}. Refresh to load the latest snapshot.`, ip = ({ timezone: e }) => {
  const t = Kn();
  return /* @__PURE__ */ d(
    T,
    {
      title: "Power Mode by Miner Type",
      className: "reporting-power-modes",
      state: D(t, op),
      emptyMessage: "No miners in the latest snapshot.",
      children: t.status === "ready" ? /* @__PURE__ */ b(Q, { children: [
        /* @__PURE__ */ d(
          ks,
          {
            ts: t.data.ts,
            timezone: e,
            title: "Snapshot data",
            message: sp
          }
        ),
        /* @__PURE__ */ d(
          bn,
          {
            data: t.data.models,
            columns: rp,
            getRowId: (n) => n.id
          }
        )
      ] }) : null
    }
  );
}, ap = ({ counts: e }) => /* @__PURE__ */ d("div", { className: "reporting-unit-power__counts", children: Ss.map(({ key: t, label: n }) => {
  const r = B(e[t], 0);
  return /* @__PURE__ */ d(
    oo,
    {
      className: "reporting-unit-power__count",
      color: z[t],
      title: `${n}: ${r}`,
      role: "img",
      "aria-label": `${n}: ${r}`,
      children: r
    },
    t
  );
}) }), cp = (e) => `${`${B(e.total, 0)} ${e.total === 1 ? "Miner" : "Miners"}`} • ${nt(De(e.powerW, ct))}`, up = ({ unit: e }) => /* @__PURE__ */ b("div", { className: "reporting-unit-power__unit", children: [
  /* @__PURE__ */ b("div", { className: "reporting-unit-power__head", children: [
    /* @__PURE__ */ d("span", { className: "reporting-unit-power__name", children: e.name }),
    /* @__PURE__ */ d("span", { className: "reporting-unit-power__meta", children: e.counts === null ? "No miners sampled" : cp(e.counts) })
  ] }),
  e.counts === null ? null : /* @__PURE__ */ d(ap, { counts: e.counts })
] }), lp = (e) => e.units.length === 0, dp = () => {
  const e = Xh();
  return /* @__PURE__ */ d(
    T,
    {
      title: "Mining Unit Power Summary",
      state: D(e, lp),
      emptyMessage: "No mining units configured.",
      children: e.status === "ready" ? /* @__PURE__ */ d("div", { className: "reporting-unit-power", children: e.data.units.map((t) => /* @__PURE__ */ d(up, { unit: t }, t.id)) }) : null
    }
  );
}, fp = {
  id: "consumption",
  label: "Consumption",
  render: (e) => /* @__PURE__ */ d(Hh, { period: e })
}, hp = () => {
  const e = oe(), t = e.site.timezone, n = e.sources.meters ? [fp] : [];
  return /* @__PURE__ */ d(
    Jn,
    {
      title: "Energy",
      metric: Ze.power,
      showAverage: !1,
      siteViewExtra: () => /* @__PURE__ */ b(Q, { children: [
        /* @__PURE__ */ d(ip, { timezone: t }),
        /* @__PURE__ */ d(dp, {})
      ] }),
      extraTabs: n
    }
  );
}, pp = () => /* @__PURE__ */ d(Jn, { title: "Hashrate", metric: Ze.hashrate, showAverage: !1 }), yn = (e) => B(e, 0), mp = (e) => e.empty, gp = (e) => e === null ? "No snapshot yet. Refresh to load it." : `Miner counts as of ${e}. Refresh to load the latest snapshot.`, vp = () => {
  const e = oe().site.timezone, t = Ee(Ce(), e, { preset: "30d" }), [n, r] = j("all"), o = vn[n], s = qh(n), i = o.statuses ?? cs, a = Qh(t.query, i), u = s.status === "ready" ? s.data.ts : void 0;
  return /* @__PURE__ */ b(ve, { title: "Miners", actions: /* @__PURE__ */ d(Oe, { state: t, timezone: e }), children: [
    /* @__PURE__ */ d(ks, { ts: u, timezone: e, title: "Snapshot data", message: gp }),
    /* @__PURE__ */ b("div", { className: "reporting-panel", children: [
      /* @__PURE__ */ d("div", { className: "reporting-panel__tabs", role: "group", "aria-label": "Miners shown", children: /* @__PURE__ */ d(
        Le,
        {
          className: "reporting-miners-tabs",
          options: Vh.map((c) => ({
            value: c,
            label: vn[c].label
          })),
          value: n,
          onChange: r,
          itemAriaLabel: (c) => `Show ${c}`
        }
      ) }),
      /* @__PURE__ */ d(_p, { view: s, total: o.total, none: o.none }, n)
    ] }),
    /* @__PURE__ */ d(T, { title: "Miner Status", state: D(a, mp), children: a.status === "ready" ? /* @__PURE__ */ d(L, { stacked: !0, formatValue: yn, ...a.data }) : null })
  ] });
}, yp = "Every miner type is hidden. Pick one in the legend to show it.", _p = ({
  view: e,
  total: t,
  none: n
}) => {
  if (e.status === "loading") return /* @__PURE__ */ d(Rt, {});
  if (e.status === "error") return /* @__PURE__ */ d(At, { title: "Could not load", error: e.message });
  const r = e.data;
  return r.empty ? /* @__PURE__ */ d(rt, { message: "No miners in the latest snapshot." }) : r.total === 0 ? /* @__PURE__ */ d(rt, { message: n }) : /* @__PURE__ */ b("div", { className: "reporting-types", children: [
    /* @__PURE__ */ b("div", { className: "reporting-types__total", children: [
      /* @__PURE__ */ d(we, { variant: "caption", color: "muted", children: t }),
      /* @__PURE__ */ d("span", { className: "reporting-types__count", children: yn(r.total) })
    ] }),
    /* @__PURE__ */ d(
      wn,
      {
        data: r.slices,
        borderWidth: 1,
        minSliceAngle: Wn,
        legendPosition: "left",
        formatValue: yn,
        allHiddenMessage: yp
      }
    )
  ] });
}, Hr = (e, t) => typeof e == "number" ? nt(De(e, t)) : ze, bp = (e) => {
  const t = e.summary, n = t?.efficiencyWThs.site;
  return {
    hashrate: Hr(t?.hashrateThs.site, _n),
    power: Hr(t?.powerW.site, ct),
    // A dash alone when missing, as hashrate and power show it
    efficiency: typeof n == "number" ? `${B(n)} ${A.EFFICIENCY_W_PER_TH_S}` : ze
  };
}, Vr = { preset: "24h", granularity: di("24h") }, wp = () => {
  const e = Ns(), t = Ae(
    // A rolling preset never reads the timezone (only custom days and YTD do), and this
    // panel sits on Home, outside the site gate that knows the site's.
    () => ({ ...fi(Vr, "UTC", e), granularity: Vr.granularity }),
    [e]
  );
  return J(Ve(t), bp);
}, Sp = () => {
  const { name: e } = ge(), t = ms(), n = wp();
  return t.status === "ready" && !t.data.configured ? /* @__PURE__ */ d(lo, { problem: t.data.problem, size: "inline" }) : n.status === "loading" ? /* @__PURE__ */ d(Rt, {}) : n.status === "error" ? /* @__PURE__ */ d(At, { title: "Could not load the site's figures", error: n.message }) : /* @__PURE__ */ b("div", { className: "reporting-home", children: [
    /* @__PURE__ */ b("div", { className: "reporting-tiles", children: [
      /* @__PURE__ */ d(Xe, { variant: "secondary", name: "Hashrate, 24h avg", value: n.data.hashrate }),
      /* @__PURE__ */ d(Xe, { variant: "secondary", name: "Power, 24h avg", value: n.data.power }),
      /* @__PURE__ */ d(
        Xe,
        {
          variant: "secondary",
          name: "Efficiency, 24h avg",
          value: n.data.efficiency
        }
      )
    ] }),
    /* @__PURE__ */ d(so, { className: "reporting-home__link", to: hi(e), children: "Open the reports" })
  ] });
}, Y = {
  OPERATIONS: "Operations",
  FINANCIALS: "Financials"
}, kp = [
  { label: Y.OPERATIONS, icon: ri },
  { label: Y.FINANCIALS, icon: oi }
], Pp = [
  {
    path: W.DASHBOARD,
    label: "Dashboard",
    section: Y.OPERATIONS,
    component: se(Uf)
  },
  {
    path: W.HASHRATE,
    label: "Hashrate",
    section: Y.OPERATIONS,
    component: se(pp)
  },
  {
    path: W.ENERGY,
    label: "Energy",
    section: Y.OPERATIONS,
    component: se(hp)
  },
  {
    path: W.EFFICIENCY,
    label: "Efficiency",
    section: Y.OPERATIONS,
    component: se(Dh)
  },
  {
    path: W.MINERS,
    label: "Miners",
    section: Y.OPERATIONS,
    component: se(vp)
  },
  {
    path: W.REVENUE_SUMMARY,
    label: "Revenue Summary",
    section: Y.FINANCIALS,
    component: se(zh)
  },
  {
    path: W.COST_SUMMARY,
    label: "Cost Summary",
    section: Y.FINANCIALS,
    component: se(vh)
  },
  {
    path: W.SUBSIDY_FEE,
    label: "Subsidy / Fee",
    section: Y.FINANCIALS,
    component: se(Th)
  },
  {
    path: W.HASH_BALANCE,
    label: "Hash Balance",
    section: Y.FINANCIALS,
    component: se(Ph)
  },
  {
    path: W.ENERGY_BALANCE,
    label: "Energy Balance",
    section: Y.FINANCIALS,
    component: se(wh)
  },
  {
    path: W.COST_INPUT,
    label: "Cost Input",
    section: Y.FINANCIALS,
    component: se(xf)
  }
], Tp = Ts({
  // Must equal `id` in mdk-app.yaml: the dashboard refuses a mismatch.
  id: "io.tether.reporting-tool-lite",
  displayName: "Reporting Tool Lite",
  routes: Pp,
  sections: kp,
  panels: [
    {
      id: "site-24h",
      slot: Is.HOME,
      title: "Reporting Tool Lite — last 24 hours",
      component: Sp
    }
  ]
});
export {
  Tp as default
};
