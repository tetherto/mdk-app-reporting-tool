import { useQueryView as bs, useMdkApp as ye, createQueryGate as ws, useMappedView as q, usePeriod as Pe, useQueryClient as Ss, useRefreshAction as ks, useNow as Ps, defineMdkApp as zs, MDK_APP_PANEL_SLOT as Es } from "@tetherto/mdk-react-adapter";
import { SimpleTooltip as Os, InfoCircleIcon as Cs, Typography as me, UNITS as $, formatBitcoin as $s, FALLBACK as ze, formatNumber as Vr, formatChartDate as Jr, DATE_TIME_FORMAT as Ts, formatValueUnit as Kr, buildBarChartOptions as Ns, BarChart as As, buildBarChartData as Is, EmptyState as Rs, ChartContainer as Us, PlugIcon as Ms, RightArrowIcon as Zs, ExternalLinkIcon as Ds, Button as De, CollapseIcon as Fs, ExpandIcon as js, TIME as Ls, ErrorCard as Tt, Loader as Nt, HASHRATE_TH_S_SCALES as _n, POWER_W_SCALES as At, CHART_COLORS as k, MINER_STATUS_CHART_COLORS as Je, scaleSeriesToUnit as Yr, PeriodControl as Ee, MONTHS as Bs, formatFixed as xs, Select as Gr, SelectTrigger as qr, SelectValue as Xr, SelectContent as Qr, SelectItem as tn, Input as Ws, DataTable as bn, SingleStatCard as Xe, W_TO_MW as Wt, BTC_SATS as It, BITCOIN_UNIT_LABELS as Gn, CURRENCY as mt, isBitcoinUnit as eo, scaleToUnit as tt, DoughnutChart as wn, SegmentedControl as Fe, BitcoinUnitToggle as to, BITCOIN_UNITS as Hs, Tabs as Vs, TabsList as Js, TabsTrigger as it, TabsContent as at, ControlGroup as Ks, ExportButton as Ys, CoreAlert as Gs, LiveIcon as qs, Tag as Xs, OperationsNavIcon as Qs, FinancialsNavIcon as ei } from "@tetherto/mdk-react-devkit";
import { jsx as d, jsxs as b, Fragment as ge } from "react/jsx-runtime";
import { Link as no, useSearchParams as Oe, useNavigate as ti } from "react-router";
import { useMemo as Ie, useState as L, useCallback as X } from "react";
import { periodSearchParams as Sn, zonedDayOf as ni, mdkFetchParsed as ri, describeRequestError as oi, toCsvColumns as si, downloadText as ii, presetGranularity as ai, periodRange as ci, buildAppPagePath as ui } from "@tetherto/mdk-ui-foundation";
const x = {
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
}, ro = () => /* @__PURE__ */ d(
  Os,
  {
    side: "left",
    content: "Power drawn by mining miners per unit of hashrate. Nominal is the hardware catalogue's rating for the fleet: nominal power over nominal hashrate.",
    children: /* @__PURE__ */ d("span", { className: "reporting-info", role: "img", "aria-label": "About site efficiency", children: /* @__PURE__ */ d(Cs, { size: 14 }) })
  }
), _e = ({ title: e, actions: t, headerAction: n, children: r }) => /* @__PURE__ */ b("section", { className: "reporting-page", children: [
  /* @__PURE__ */ b("header", { className: "reporting-page__header", children: [
    /* @__PURE__ */ d(me, { variant: "heading3", children: e }),
    n
  ] }),
  t === void 0 ? null : /* @__PURE__ */ d(oo, { children: t }),
  r
] }), oo = ({ children: e }) => /* @__PURE__ */ d("div", { className: "reporting-page__toolbar", children: e }), li = $.ENERGY_MWH, kn = (e) => ({
  maximumFractionDigits: e,
  minimumFractionDigits: 0
}), Q = (e, t = 2) => Vr(e, kn(t), ze), _t = (e, t = 2) => Kr(e.value, e.unit, kn(t), ze), di = {
  hour: "yyyy-MM-dd HH:mm",
  day: "yyyy-MM-dd",
  week: "yyyy-MM-dd",
  month: "yyyy-MM"
}, fi = (e, t, n) => Jr(e, !0, di[t], ze, n), so = (e, t) => Jr(e, !0, Ts, ze, t), hi = "$k/BTC", bt = (e, t) => $s(e, t, ze), le = (e, t, n = 2) => Kr(e, t, kn(n), ze), Ye = (e, t = 0) => le(e, "$", t), qn = (e) => Q(e), pi = 24, io = (e) => e.axis === "right" ? { yAxisID: "y1" } : {}, mi = (e) => ({
  label: e.label,
  values: e.values,
  color: e.color,
  stack: e.stack,
  ...io(e)
}), gi = (e) => ({
  label: e.label,
  values: e.values,
  color: e.color,
  dashed: e.dashed === !0,
  tension: 0,
  pointRadius: 0,
  spanGaps: !1,
  ...io(e)
}), vi = (e, t) => Is({
  labels: e,
  series: t.filter((n) => n.type !== "line").map(mi),
  lines: t.filter((n) => n.type === "line").map(gi)
}), Z = ({
  labels: e,
  series: t,
  unit: n,
  valueUnit: r = n,
  rightUnit: o,
  stacked: s,
  height: i = 280,
  formatValue: a = qn,
  showDataLabels: u
}) => {
  const c = t.some((h) => h.axis === "right"), l = Ie(() => vi(e, t), [e, t]), f = Ie(
    () => Ns({
      yTicksFormatter: a,
      yRightTicksFormatter: c ? qn : null,
      categoryTicksPadding: pi,
      yUnit: n,
      yRightUnit: c ? o : void 0,
      yUnitPlacement: "top",
      tooltip: { showTitle: !0 },
      tooltipUnits: { y: r, y1: o }
    }),
    [c, a, n, r, o]
  );
  return /* @__PURE__ */ d("div", { className: "reporting-time-chart", children: /* @__PURE__ */ d(
    As,
    {
      data: l,
      options: f,
      height: i,
      isStacked: s,
      showDataLabels: u === !0 ? "auto" : !1,
      formatDataLabel: a,
      legendPosition: "bottom"
    }
  ) });
}, wt = ({ icon: e, message: t, action: n, size: r = "block" }) => /* @__PURE__ */ d(
  Rs,
  {
    className: r === "inline" ? "reporting-notice reporting-notice--inline" : "reporting-notice",
    image: e ?? "simple",
    size: r === "inline" ? "sm" : "md",
    layout: r,
    description: t,
    action: n
  }
), yi = "https://github.com/tetherto/mdk-app-reporting-tool#", ao = {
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
    page: x.REVENUE_SUMMARY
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
    page: x.COST_INPUT
  },
  costsPartial: {
    text: "Costs aren't entered for every month of this period, so its totals can't be worked out.",
    short: "Costs missing for some months",
    link: "Open Cost Input",
    page: x.COST_INPUT
  }
};
function D(e, t, n = null) {
  return e.status === "loading" ? { kind: "loading" } : e.status === "error" ? { kind: "error", message: e.message } : n !== null ? { kind: "not-wired", source: n } : t(e.data) ? { kind: "empty" } : { kind: "data" };
}
const _i = ({ source: e }) => {
  const t = ao[e];
  return "page" in t ? /* @__PURE__ */ b(no, { className: "reporting-notice__link", to: `../${t.page}`, children: [
    t.link,
    /* @__PURE__ */ d(Zs, {})
  ] }) : /* @__PURE__ */ b(
    "a",
    {
      className: "reporting-notice__link",
      href: yi + t.anchor,
      target: "_blank",
      rel: "noreferrer",
      children: [
        t.link,
        /* @__PURE__ */ d(Ds, { size: 12 })
      ]
    }
  );
}, Rt = ({ source: e, size: t = "block" }) => {
  const { text: n, short: r } = ao[e], o = t === "inline";
  return /* @__PURE__ */ d(
    wt,
    {
      icon: /* @__PURE__ */ d(Ms, { size: o ? 14 : 32 }),
      message: t === "block" ? n : o ? r : `${r}.`,
      action: /* @__PURE__ */ d(_i, { source: e }),
      size: o ? "inline" : "block"
    }
  );
}, bi = "No data in this period. Pick another range above.", N = ({
  title: e,
  state: t,
  titleExtra: n,
  headerAction: r,
  expandable: o = !1,
  notWiredSize: s = "block",
  highlightedValue: i,
  emptyMessage: a = bi,
  className: u,
  children: c
}) => {
  const [l, f] = L(!1), h = ["reporting-widget"];
  l && h.push("reporting-widget--expanded"), u !== void 0 && h.push(u);
  let g;
  return (r !== void 0 || o) && (g = /* @__PURE__ */ b("div", { className: "reporting-widget__actions", children: [
    r,
    o ? /* @__PURE__ */ d(
      De,
      {
        variant: "ghost",
        "aria-label": l ? `Collapse ${e}` : `Expand ${e}`,
        title: l ? "Collapse" : "Expand",
        icon: l ? /* @__PURE__ */ d(Fs, {}) : /* @__PURE__ */ d(js, {}),
        onClick: () => f((m) => !m)
      }
    ) : null
  ] })), /* @__PURE__ */ d(
    Us,
    {
      className: h.join(" "),
      title: e,
      titleExtra: n,
      headerAction: g,
      loading: t.kind === "loading",
      error: t.kind === "error" ? t.message : void 0,
      empty: t.kind === "empty",
      highlightedValue: i,
      emptyMessage: /* @__PURE__ */ d(wt, { message: a }),
      children: /* @__PURE__ */ d(wi, { state: t, notWiredSize: s, children: c })
    }
  );
}, wi = ({ state: e, notWiredSize: t, children: n }) => e.kind === "not-wired" ? /* @__PURE__ */ d(Rt, { source: e.source, size: t }) : /* @__PURE__ */ d(ge, { children: n });
function nn(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, o]) => t.indexOf(+r) === -1).map(([r, o]) => o);
}
function Xn(e, t = "|") {
  return e.map((n) => po(n)).join(t);
}
function rn(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
class Si {
  constructor(t) {
    this._getter = t, this._value = void 0;
  }
  get value() {
    const t = this._getter;
    return t !== void 0 && (this._value = t(), this._getter = void 0), this._value;
  }
}
function Pn(e) {
  return new Si(e);
}
function ki(e) {
  return e == null;
}
function zn(e) {
  const t = e.startsWith("^") ? 1 : 0, n = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function Pi(e, t) {
  const n = e / t, r = Math.round(n), o = 4 * Number.EPSILON * Math.max(Math.abs(n), 1);
  return Math.abs(n - r) < o ? 0 : n - r;
}
function Ce(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function co(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function ve(e) {
  return co(e._zod.def) ?? e._zod.def.shape;
}
function uo(e, t, n) {
  Object.defineProperty(e, t, {
    get() {
      const r = n();
      return Ce(this, t, r), r;
    },
    enumerable: !0,
    configurable: !0
  });
}
function lo(e, t, n) {
  t in e ? Ce(e, t, n) : e[t] = n;
}
function Re(e, t, n, r) {
  const o = ve(t);
  for (const s of n) {
    const i = Object.getOwnPropertyDescriptor(o, s);
    i.enumerable && (i.get ? uo(e, s, () => {
      const a = t._zod.def.shape[s];
      return r ? r(a, s) : a;
    }) : lo(e, s, r ? r(i.value, s) : i.value));
  }
}
function zi(e, t) {
  for (const n of Reflect.ownKeys(t)) {
    const r = Object.getOwnPropertyDescriptor(t, n);
    r.enumerable && (r.get ? uo(e, n, () => t[n]) : lo(e, n, r.value));
  }
}
function Y(...e) {
  const t = {};
  for (const n of e) {
    const r = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, r);
  }
  return Object.defineProperties({}, t);
}
function Ei(e) {
  return JSON.stringify(e);
}
function Oi(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
const fo = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function St(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
const Ci = /* @__PURE__ */ Pn(() => {
  if (ie.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare"))
    return !1;
  try {
    const e = Function;
    return new e(""), !0;
  } catch {
    return !1;
  }
});
function je(e) {
  if (St(e) === !1)
    return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function")
    return !0;
  const n = t.prototype;
  return !(St(n) === !1 || Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") === !1);
}
function ho(e) {
  return je(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
const $i = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function Ut(e) {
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
function po(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function Ti(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
const mo = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, Ni = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function Ai(e, t) {
  const n = e._zod.def, r = n.checks;
  if (r && r.length > 0)
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  const s = {};
  return Re(s, e, Mt(e, t)), $e(e, Y(n, { shape: s, checks: [] }));
}
function Mt(e, t) {
  const n = ve(e), r = [];
  for (const o of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(n, o)?.enumerable)
      throw new Error(`Unrecognized key: "${String(o)}"`);
    t[o] && r.push(o);
  }
  return r;
}
function Ii(e, t) {
  const n = e._zod.def, r = n.checks;
  if (r && r.length > 0)
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  const s = new Set(Mt(e, t)), i = {};
  return Re(i, e, Reflect.ownKeys(ve(e)).filter((a) => !s.has(a))), $e(e, Y(n, { shape: i, checks: [] }));
}
function Ri(e, t) {
  if (!je(t))
    throw new Error("Invalid input to extend: expected a plain object");
  const n = e._zod.def.checks;
  if (n && n.length > 0) {
    const o = ve(e);
    for (const s of Reflect.ownKeys(t))
      if (Object.getOwnPropertyDescriptor(o, s) !== void 0)
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return $e(e, Y(e._zod.def, { shape: go(e, t) }));
}
function go(e, t) {
  const n = {};
  return Re(n, e, Reflect.ownKeys(ve(e))), zi(n, t), n;
}
function Ui(e, t) {
  if (!je(t))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  return $e(e, Y(e._zod.def, { shape: go(e, t) }));
}
function Mi(e, t) {
  if (!t?._zod?.def)
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length)
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const n = {};
  Re(n, e, Reflect.ownKeys(ve(e))), Re(n, t, Reflect.ownKeys(ve(t)));
  const r = Y(e._zod.def, {
    shape: n,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  });
  return $e(e, r);
}
function Qn(e, t, n, r = "partial") {
  const s = t._zod.def.checks;
  if (s && s.length > 0)
    throw new Error(`.${r}() cannot be used on object schemas containing refinements`);
  const a = n ? new Set(Mt(t, n)) : void 0, u = {};
  return Re(u, t, Reflect.ownKeys(ve(t)), e && ((c, l) => a && !a.has(l) ? c : new e({ type: "optional", innerType: c }))), $e(t, Y(t._zod.def, { shape: u, checks: [] }));
}
function Zi(e, t, n) {
  const r = n ? new Set(Mt(t, n)) : void 0, o = {};
  return Re(o, t, Reflect.ownKeys(ve(t)), (s, i) => (
    // overwrite with non-optional
    r && !r.has(i) ? s : new e({ type: "nonoptional", innerType: s })
  )), $e(t, Y(t._zod.def, { shape: o }));
}
function pe(e, t = 0) {
  if (e.aborted === !0)
    return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue !== !0)
      return !0;
  return !1;
}
function Di(e, t = 0) {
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
function er(e) {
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
function on(e, t, n) {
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
const Fi = /[\uD800-\uDBFF]/;
function En(e) {
  const t = e.length;
  if (!Fi.test(e))
    return t;
  let n = t;
  for (let r = 0; r < t - 1; r++)
    (e.charCodeAt(r) & 64512) === 55296 && (e.charCodeAt(r + 1) & 64512) === 56320 && (n--, r++);
  return n;
}
function On(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function ji(e) {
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
function nt(...e) {
  const [t, n, r] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: n,
    inst: r
  } : { ...t };
}
function Li(e, t) {
  for (const n in t) {
    const r = Object.getOwnPropertyDescriptor(t, n);
    r.get ? Object.defineProperty(e, n, { ...r, enumerable: !1 }) : Bi(e, n, r.value);
  }
}
function ke(e, t, n, r = !0) {
  return Object.defineProperty(e, t, { configurable: !0, writable: !0, enumerable: r, value: n }), n;
}
function vo(e, t, n) {
  return ke(e, t, n, !1);
}
function yo(e, t) {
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
function Bi(e, t, n) {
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
function xi(e, t) {
  const n = Object.getPrototypeOf(e);
  return t in n ? void 0 : n;
}
let Ht, be = !1;
const Wi = {
  configurable: !0,
  get() {
    be = !0;
  }
};
function P(e, t, n) {
  const r = Object.getPrototypeOf(e._zod);
  if (t in r && Ht !== e._zod) {
    Ht = void 0;
    return;
  }
  Ht = e._zod, Object.defineProperty(r, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, Wi);
      const o = be;
      be = !1;
      try {
        const s = n(this);
        return be ? delete this[t] : Object.defineProperty(this, t, { configurable: !0, writable: !0, value: s }), be = be || o, s;
      } catch (s) {
        throw delete this[t], be = be || o, s;
      }
    },
    set(o) {
      Object.defineProperty(this, t, { configurable: !0, writable: !0, value: o });
    }
  });
}
function Hi(e, t, n, r) {
  const o = xi(e, t);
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
const Vi = "~constantCatch";
function Ji(e) {
  const t = () => e;
  return t[Vi] = !0, t;
}
var tr;
const Vt = { value: void 0, enumerable: !1 };
let nr = "captureStackTrace" in Error ? Error : null;
function Ki(e) {
  const t = nr;
  if (t) {
    const n = t.stackTraceLimit;
    if (typeof n == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return nr = null, new e();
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
      Vt.value = new s(g);
      try {
        Object.defineProperty(h, "_zod", Vt);
      } finally {
        Vt.value = void 0;
      }
    }
    if (h._zod.traits.add(e), t(h, g), a) {
      const y = Object.getPrototypeOf(h), v = h._zod.constr.prototype;
      let S = y;
      for (; S && S !== v; )
        S = Object.getPrototypeOf(S);
      const W = S ?? y;
      a.has(W) || (a.add(W), Li(W, i));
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
    const g = r?.Parent ? Ki(l) : this;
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
class Ae extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
class _o extends Error {
  constructor(t) {
    super(`Encountered unidirectional transform during encode: ${t}`), this.name = "ZodEncodeError";
  }
}
(tr = globalThis).__zod_globalConfig ?? (tr.__zod_globalConfig = {});
const ie = globalThis.__zod_globalConfig;
function de(e) {
  return e && Object.assign(ie, e), ie;
}
function Yi() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, rn, 2)), e.message;
}
function Gi(e) {
  this._zod.message = e;
}
const qi = {
  get: Yi,
  set: Gi,
  enumerable: !0,
  configurable: !0
}, Jt = { value: void 0, enumerable: !1 }, rr = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), Xi = (e, t) => {
  e.name = "$ZodError", Jt.value = t, Object.defineProperty(e, "issues", Jt), Jt.value = void 0, Object.defineProperty(e, "message", qi);
  const n = Object.getPrototypeOf(e);
  rr.has(n) || (rr.add(n), Object.defineProperty(n, "toString", {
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
}, Qi = p("$ZodError", Xi);
function ea(e, t, n) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, { value: n(), writable: !0, enumerable: !0, configurable: !0 }) : e[t] = n()), e[t];
}
function ta(e, t = (n) => n.message) {
  const n = {}, r = [];
  for (const o of e.issues)
    o.path.length > 0 ? ea(n, o.path[0], () => []).push(t(o)) : r.push(t(o));
  return { formErrors: r, fieldErrors: n };
}
function na(e, t = (n) => n.message) {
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
function Zt(e, t) {
  return { callee: t?.callee ?? e, Err: t?.Err };
}
const Cn = (e) => {
  const t = (n, r, o, s) => {
    const i = o ? { ...o, async: !1 } : { async: !1 }, a = n._zod.run({ value: r, issues: [] }, i);
    if (a instanceof Promise)
      throw new Ae();
    if (a.issues.length) {
      const u = new (s?.Err ?? e)(a.issues.map((c) => Se(c, i, de())));
      throw fo(u, s?.callee ?? t), u;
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
      throw fo(u, s?.callee ?? t), u;
    }
    return a.value;
  };
  return t;
}, Tn = (e) => (t, n, r) => {
  const o = r ? { ...r, async: !1 } : { async: !1 }, s = t._zod.run({ value: n, issues: [] }, o);
  if (s instanceof Promise)
    throw new Ae();
  return s.issues.length ? bo(e, s.issues, o) : { success: !0, data: s.value };
};
function bo(e, t, n) {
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
const Nn = (e) => async (t, n, r) => {
  const o = r ? { ...r, async: !0 } : { async: !0 };
  let s = t._zod.run({ value: n, issues: [] }, o);
  return s instanceof Promise && (s = await s), s.issues.length ? bo(e, s.issues, o) : { success: !0, data: s.value };
}, ra = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), oa = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), sa = ((e, t, n) => {
  const r = e._zod.bag.validator;
  if (r !== void 0) {
    if (r(t) !== ra)
      return !0;
    if (r.definite === !0 && n === void 0)
      return !1;
  }
  return ia(e, t, n);
});
function ia(e, t, n) {
  const r = n ? { ...n, async: !1, abortEarly: !0 } : { async: !1, abortEarly: !0 }, o = e._zod.bag.fallbackRun;
  let s;
  if (o ? (r[oa] = !0, s = o({ value: t, issues: [] }, r)) : s = e._zod.run({ value: t, issues: [] }, r), s instanceof Promise)
    throw new Ae();
  return s.issues.length === 0;
}
const aa = async (e, t, n) => {
  const r = n ? { ...n, async: !0, abortEarly: !0 } : { async: !0, abortEarly: !0 };
  let o = e._zod.run({ value: t, issues: [] }, r);
  return o instanceof Promise && (o = await o), o.issues.length === 0;
}, ca = (e) => {
  const t = Cn(e), n = (r, o, s, i) => {
    const a = s ? { ...s, direction: "backward" } : { direction: "backward" };
    return t(r, o, a, Zt(n, i));
  };
  return n;
}, ua = (e) => {
  const t = Cn(e), n = (r, o, s, i) => t(r, o, s, Zt(n, i));
  return n;
}, la = (e) => {
  const t = $n(e), n = async (r, o, s, i) => {
    const a = s ? { ...s, direction: "backward" } : { direction: "backward" };
    return await t(r, o, a, Zt(n, i));
  };
  return n;
}, da = (e) => {
  const t = $n(e), n = async (r, o, s, i) => await t(r, o, s, Zt(n, i));
  return n;
}, fa = (e) => (t, n, r) => {
  const o = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return Tn(e)(t, n, o);
}, ha = (e) => (t, n, r) => Tn(e)(t, n, r), pa = (e) => async (t, n, r) => {
  const o = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return Nn(e)(t, n, o);
}, ma = (e) => async (t, n, r) => Nn(e)(t, n, r), ga = /^[cC][0-9a-z]{6,}$/, va = /^[0-9a-z]+$/, ya = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, _a = /^[0-9a-vA-V]{20}$/, ba = /^[A-Za-z0-9]{27}$/, wa = /^[a-zA-Z0-9_-]{21}$/;
function Sa(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
const ka = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Pa = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, or = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, za = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Ea = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function Oa() {
  return new RegExp(Ea, "u");
}
const Ca = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, $a = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Ta = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Na = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Aa = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Ia = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, Ra = /^https?$/, Ua = /^\+[1-9]\d{6,14}$/, wo = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Ma(e) {
  return new RegExp(`^${e}$`);
}
const Za = /* @__PURE__ */ Ma(wo);
function sn(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Da(e) {
  return new RegExp(`^${sn(e)}$`);
}
function Fa(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const n = `${sn({ precision: e.precision, seconds: !0 })}(?:${t.join("|")})`, r = e.local ? `${n}|${sn({ precision: e.precision })}` : n;
  return new RegExp(`^${wo}T(?:${r})$`);
}
const ja = /^[\s\S]{0,}$/, La = /^-?\d+$/, An = /^-?\d+(?:\.\d+)?$/, Ba = /^(?:true|false)$/i, xa = /^[^A-Z]*$/, Wa = /^[^a-z]*$/, J = /* @__PURE__ */ p("$ZodCheck", (e, t) => {
  var n;
  e._zod ?? (e._zod = {}), e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), In = (e) => {
  const t = e.value;
  return !ki(t) && t.length !== void 0;
}, kt = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, So = /* @__PURE__ */ p("$ZodCheckLessThan", (e, t) => {
  J.init(e, t);
  const n = kt[typeof t.value];
  e._zod.check = (r) => {
    (t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
      origin: kt[typeof r.value] ?? n,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: r.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), ko = /* @__PURE__ */ p("$ZodCheckGreaterThan", (e, t) => {
  J.init(e, t);
  const n = kt[typeof t.value];
  e._zod.check = (r) => {
    (t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
      origin: kt[typeof r.value] ?? n,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: r.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Ha = /* @__PURE__ */ p("$ZodCheckMultipleOf", (e, t) => {
  J.init(e, t), e._zod.check = (n) => {
    if (typeof n.value != typeof t.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof n.value == "bigint" ? (
      // `value % 0n` throws, and nothing is a multiple of zero — the number branch already fails this way via NaN
      t.value !== BigInt(0) && n.value % t.value === BigInt(0)
    ) : Pi(n.value, t.value) === 0) || n.issues.push({
      origin: typeof n.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Va = /* @__PURE__ */ p("$ZodCheckNumberFormat", (e, t) => {
  J.init(e, t), t.format = t.format || "float64";
  const n = t.format?.includes("int"), r = n ? "int" : "number", [o, s] = mo[t.format];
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
}), Ja = /* @__PURE__ */ p("$ZodCheckMaxLength", (e, t) => {
  var n;
  J.init(e, t), (n = e._zod.def).when ?? (n.when = In), e._zod.check = (r) => {
    const o = r.value, s = o.length;
    if ((typeof o == "string" && s > t.maximum ? En(o) : s) <= t.maximum)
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
}), Ka = /* @__PURE__ */ p("$ZodCheckMinLength", (e, t) => {
  var n;
  J.init(e, t), (n = e._zod.def).when ?? (n.when = In), e._zod.check = (r) => {
    const o = r.value, s = o.length;
    if ((typeof o == "string" && s >= t.minimum && s < t.minimum * 2 ? En(o) : s) >= t.minimum)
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
}), Ya = /* @__PURE__ */ p("$ZodCheckLengthEquals", (e, t) => {
  var n;
  J.init(e, t), (n = e._zod.def).when ?? (n.when = In), e._zod.check = (r) => {
    const o = r.value, s = o.length, i = typeof o == "string" && s >= t.length && s <= t.length * 2 ? En(o) : s;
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
}), Dt = /* @__PURE__ */ p("$ZodCheckStringFormat", (e, t) => {
  var n, r;
  J.init(e, t), t.pattern ? (n = e._zod).check ?? (n.check = (o) => {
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
}), Ga = /* @__PURE__ */ p("$ZodCheckRegex", (e, t) => {
  Dt.init(e, t), e._zod.check = (n) => {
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
}), qa = /* @__PURE__ */ p("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = xa), Dt.init(e, t);
}), Xa = /* @__PURE__ */ p("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = Wa), Dt.init(e, t);
}), Qa = /* @__PURE__ */ p("$ZodCheckIncludes", (e, t) => {
  J.init(e, t);
  const n = Ut(t.includes), r = new RegExp(typeof t.position == "number" ? `^.{${t.position},}${n}` : n);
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
}), ec = /* @__PURE__ */ p("$ZodCheckStartsWith", (e, t) => {
  J.init(e, t);
  const n = new RegExp(`^${Ut(t.prefix)}.*`);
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
}), tc = /* @__PURE__ */ p("$ZodCheckEndsWith", (e, t) => {
  J.init(e, t);
  const n = new RegExp(`.*${Ut(t.suffix)}$`);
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
}), nc = /* @__PURE__ */ p("$ZodCheckOverwrite", (e, t) => {
  J.init(e, t), e._zod.check = (n) => {
    n.value = t.tx(n.value);
  };
});
class rc {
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
const oc = {
  major: 4,
  minor: 6,
  patch: 7
}, R = /* @__PURE__ */ p("$ZodType", (e, t) => {
  var n;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = oc;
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
          if (Di(a) || !h._zod.def.when(a))
            continue;
        } else if (l)
          continue;
        const g = a.issues.length, m = h._zod.check(a);
        if (m instanceof Promise && c?.async === !1)
          throw new Ae();
        if (f || m instanceof Promise)
          f = (f ?? Promise.resolve()).then(async () => {
            await m, a.issues.length !== g && (on(a.issues, g, e), l || (l = pe(a, g)));
          });
        else {
          if (a.issues.length === g)
            continue;
          on(a.issues, g, e), l || (l = pe(a, g));
        }
      }
      return f ? f.then(() => a) : a;
    }, i = (a, u, c) => {
      if (pe(a))
        return a.aborted = !0, a;
      const l = s(u, o, c);
      if (l instanceof Promise) {
        if (c.async === !1)
          throw new Ae();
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
          throw new Ae();
        return c.then((l) => s(l, o, u));
      }
      return s(c, o, u);
    };
  }
}, {
  // Wrappers extend this by installing a richer factory over it; reading it eagerly would defeat the laziness.
  get "~standard"() {
    return vo(this, "~standard", zo(this));
  },
  set "~standard"(e) {
    ke(this, "~standard", e);
  }
}), Po = (e, t) => e.issues.length ? { issues: e.issues.map((n) => Se(n, t, de())) } : { value: e.value };
async function sc(e, t) {
  const n = { async: !0 };
  return Po(await e._zod.run({ value: t, issues: [] }, n), n);
}
function zo(e) {
  return {
    validate: (t) => {
      const n = { async: !1 };
      try {
        const r = e._zod.run({ value: t, issues: [] }, n);
        if (!(r instanceof Promise))
          return Po(r, n);
      } catch {
      }
      return sc(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
const Rn = /* @__PURE__ */ p("$ZodString", (e, t) => {
  R.init(e, t), e._zod.pattern = t.pattern ?? ja, e._zod.parse = (n, r) => {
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
}), A = /* @__PURE__ */ p("$ZodStringFormat", (e, t) => {
  Dt.init(e, t), Rn.init(e, t);
}), ic = /* @__PURE__ */ p("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = Pa), A.init(e, t);
}), ac = /* @__PURE__ */ p("$ZodUUID", (e, t) => {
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
    t.pattern ?? (t.pattern = or(r));
  } else
    t.pattern ?? (t.pattern = or());
  A.init(e, t);
}), cc = /* @__PURE__ */ p("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = za), A.init(e, t);
}), Eo = 1, Pt = 2;
function Oo(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function uc(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? Oo(e) || Pt : lc(e, t);
}
function lc(e, t) {
  if (!t.normalize && t.protocol?.source === Ra.source && !/^https?:\/\//i.test(e))
    return Eo;
  try {
    if (typeof URL < "u") {
      const n = URL;
      if (typeof n.parse == "function")
        return n.parse(e) ?? Pt;
    }
    return new URL(e);
  } catch {
    return Pt;
  }
}
const dc = /[\t\n\r]/g;
function sr(e) {
  return e.replace(dc, "");
}
function fc(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function hc(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
const pc = /* @__PURE__ */ p("$ZodURL", (e, t) => {
  A.init(e, t), e._zod.check = (n) => {
    try {
      const r = n.value.trim(), o = uc(r, t);
      if (o === Eo) {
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
      if (o === Pt) {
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
        n.value = sr(r);
        return;
      }
      t.hostname && !fc(o, t.hostname) && n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: n.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !hc(o, t.protocol) && n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: n.value,
        inst: e,
        continue: !t.abort
      }), n.value = t.normalize ? o.href : sr(r);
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
}), mc = /* @__PURE__ */ p("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = Oa()), A.init(e, t);
}), gc = /* @__PURE__ */ p("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1))
    throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? wa : Sa(t.length)), A.init(e, t);
}), vc = /* @__PURE__ */ p("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = ga), A.init(e, t);
}), yc = /* @__PURE__ */ p("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = va), A.init(e, t);
}), _c = /* @__PURE__ */ p("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = ya), A.init(e, t);
}), bc = /* @__PURE__ */ p("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = _a), A.init(e, t);
}), wc = /* @__PURE__ */ p("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = ba), A.init(e, t);
}), Sc = /* @__PURE__ */ p("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Fa(t)), A.init(e, t);
}), kc = /* @__PURE__ */ p("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Za), A.init(e, t);
}), Pc = /* @__PURE__ */ p("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = Da(t)), A.init(e, t);
}), zc = /* @__PURE__ */ p("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = ka), A.init(e, t);
}), Ec = /* @__PURE__ */ p("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Ca), A.init(e, t);
}), Oc = /^[0-9a-fA-F:.]+$/;
function Co(e) {
  return Oc.test(e) ? Oo(`http://[${e}]`) : !1;
}
const Cc = /* @__PURE__ */ p("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = $a), A.init(e, t), e._zod.check = (n) => {
    Co(n.value) || n.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), $c = /* @__PURE__ */ p("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = Ta), A.init(e, t);
});
function Tc(e) {
  const t = e.split("/");
  if (t.length !== 2)
    return !1;
  const [n, r] = t;
  if (!r)
    return !1;
  const o = Number(r);
  return `${o}` !== r || o < 0 || o > 128 ? !1 : Co(n);
}
const Nc = /* @__PURE__ */ p("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = Na), A.init(e, t), e._zod.check = (n) => {
    Tc(n.value) || n.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function $o(e) {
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
const To = /^[0-9a-zA-Z+/]*={0,2}$/, Ac = /* @__PURE__ */ p("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = To), A.init(e, t), e._zod.check = (n) => {
    $o(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Un = /^[A-Za-z0-9_-]*$/;
function Ic(e) {
  if (!Un.test(e))
    return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/"), n = t.padEnd(Math.ceil(t.length / 4) * 4, "=");
  return $o(n);
}
const Rc = /* @__PURE__ */ p("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = Un), A.init(e, t), e._zod.check = (n) => {
    Ic(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Uc = /* @__PURE__ */ p("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = Ua), A.init(e, t);
});
function Mc(e, t = null) {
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
const Zc = /* @__PURE__ */ p("$ZodJWT", (e, t) => {
  A.init(e, t), e._zod.check = (n) => {
    Mc(n.value, t.alg) || n.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), No = /* @__PURE__ */ p("$ZodNumber", (e, t) => {
  R.init(e, t), e._zod.pattern = An, e._zod.parse = (n, r) => {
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
}), Dc = /* @__PURE__ */ p("$ZodNumberFormat", (e, t) => {
  Va.init(e, t), No.init(e, t);
}), Fc = /* @__PURE__ */ p("$ZodBoolean", (e, t) => {
  R.init(e, t), e._zod.pattern = Ba, e._zod.parse = (n, r) => {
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
}), jc = /* @__PURE__ */ p("$ZodUnknown", (e, t) => {
  R.init(e, t), e._zod.parse = (n) => n;
}), Lc = /* @__PURE__ */ p("$ZodNever", (e, t) => {
  R.init(e, t), e._zod.parse = (n, r) => (n.issues.push({
    expected: "never",
    code: "invalid_type",
    input: n.value,
    inst: e
  }), n);
});
function Bc(e, t) {
  const n = er(e._zod.def.checks);
  if (!n.length)
    return;
  const r = Math.min(...n.map((s) => s[0])), o = e._zod.parse;
  e._zod.parse = (s, i) => {
    const a = t(s.value);
    if (a > r && !i?.skipChecks && i?.direction !== "backward") {
      for (const [u, c] of er(e._zod.def.checks))
        if (a > u && c._zod.def.when(s)) {
          const l = s.issues.length;
          return c._zod.check(s), s.issues[l].continue = !1, on(s.issues, l, e), s;
        }
    }
    return o(s, i);
  };
}
const xc = (e) => Array.isArray(e) ? e.length : -1;
function ir(e, t, n) {
  e.issues.length && t.issues.push(...Me(n, e.issues)), t.value[n] = e.value;
}
const Wc = /* @__PURE__ */ p("$ZodArray", (e, t) => {
  R.init(e, t);
  const n = ie.memoizer;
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
        i.push(l.then((f) => ir(f, r, u)));
      else if (ir(l, r, u), a && l.issues.length !== 0 && pe(l))
        break;
    }
    return i.length ? Promise.all(i).then(() => r) : r;
  }, Bc(e, xc);
});
function zt(e, t, n, r, o, s) {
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
const Hc = [];
function Ao(e) {
  const t = Object.keys(e.shape), n = Object.getOwnPropertySymbols(e.shape), r = n.length ? n : Hc, o = r.length ? [...t, ...r] : t;
  for (const i of o)
    if (!e.shape?.[i]?._zod?.traits?.has("$ZodType"))
      throw new Error(`Invalid element at key "${String(i)}": expected a Zod schema`);
  const s = Ti(e.shape);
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
function Io(e, t, n, r, o, s, i) {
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
    y instanceof Promise ? e.push(y.then((v) => zt(v, n, m, t, f, h))) : zt(y, n, m, t, f, h);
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
const Vc = /* @__PURE__ */ p("$ZodObject", (e, t) => {
  R.init(e, t);
  const n = Object.getOwnPropertyDescriptor(t, "shape"), r = n?.get ? n.get.raw : t.shape ?? {};
  if (r) {
    const c = () => {
      const l = { ...r };
      return Object.defineProperty(t, "shape", { value: l }), c.raw = l, l;
    };
    c.raw = r, Object.defineProperty(t, "shape", { get: c });
  }
  const o = Pn(() => Ao(t));
  P(e, "propValues", (c) => {
    const l = c.def.shape, f = {};
    for (const h in l) {
      const g = l[h]._zod;
      if (g.values) {
        Object.prototype.hasOwnProperty.call(f, h) || Ce(f, h, /* @__PURE__ */ new Set());
        for (const m of g.values)
          f[h].add(m);
        g.optin !== void 0 && f[h].add(void 0);
      }
    }
    return f;
  });
  const s = St, i = t.catchall;
  let a;
  const u = ie.memoizer;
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
      const S = g[v], W = S._zod.optin, fe = S._zod.optout, j = S._zod.run({ value: f[v], issues: [] }, l);
      j instanceof Promise ? h.push(j.then((M) => zt(M, c, v, f, W, fe))) : zt(j, c, v, f, W, fe);
    }
    return i ? Io(h, f, c, l, o.value, e, m === !0) : h.length ? Promise.all(h).then(() => c) : c;
  };
}), Jc = /* @__PURE__ */ p("$ZodObjectJIT", (e, t) => {
  Vc.init(e, t);
  const n = e._zod.parse, r = Pn(() => Ao(t)), o = ie.memoizer, s = (g) => {
    const m = r.value, y = m.symbolKeys, v = new rc(["payload", "ctx"], { shape: g, inst: e, memo: o, syms: y }), S = (M) => `shape[${M}]._zod.run({ value: input[${M}], issues: [] }, ctx)`, W = (M, z) => `
          let ${M}_ab = false;
          for (let i = 0; i < ${M}.issues.length; i++) {
            const iss = ${M}.issues[i];
            iss.path = iss.path ? [${z}, ...iss.path] : [${z}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${M}_ab = true;
          }
          if (${M}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    v.write("const input = payload.value;");
    const fe = /* @__PURE__ */ Object.create(null);
    let j = 0;
    for (const M of m.allKeys)
      fe[M] = `key_${j++}`;
    v.write(o ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const M of m.allKeys) {
      if (M === "__proto__")
        continue;
      const z = fe[M], ae = typeof M == "symbol" ? `syms[${y.indexOf(M)}]` : Ei(M), Bt = `${ae} in input`, Kn = g[M], xt = Kn?._zod?.optin, Yn = xt !== void 0, ys = Kn?._zod?.optout === "optional";
      if (v.write(`const ${z} = ${S(ae)};`), Yn && ys) {
        const _s = xt === "optional" ? `${z}_present` : `${z}.value !== undefined || ${z}_present`;
        v.write(`
        const ${z}_present = ${Bt};
        if (!${z}.issues.length || ${z}_present) {
          if (${z}.issues.length) {${W(z, ae)}
          }

          if (${_s}) {
            newResult[${ae}] = ${z}.value;
          }
        }

      `);
      } else Yn ? (v.write(`
        if (${z}.issues.length) {${W(z, ae)}
        }
      `), xt === "defaulted" ? v.write(`newResult[${ae}] = ${z}.value;`) : v.write(`
        if (${z}.value !== undefined || ${Bt}) {
          newResult[${ae}] = ${z}.value;
        }
      `)) : v.write(`
        const ${z}_present = ${Bt};
        if (${z}.issues.length) {${W(z, ae)}
        }
        if (!${z}_present && !${z}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${ae}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${z}_present) {
          newResult[${ae}] = ${z}.value;
        }

      `);
    }
    return v.write("payload.value = newResult;"), v.write("return payload;"), v.compile();
  };
  let i;
  const a = St, u = !ie.jitless, l = u && Ci.value, f = t.catchall;
  let h;
  e._zod.parse = (g, m) => {
    h ?? (h = r.value);
    const y = g.value;
    return a(y) ? u && l && m?.async === !1 && m.jitless !== !0 ? (i || (i = s(t.shape)), g = i(g, m), f ? Io([], y, g, m, h, e, m?.abortEarly === !0) : g) : n(g, m) : (g.issues.push({
      expected: "object",
      code: "invalid_type",
      input: y,
      inst: e
    }), g);
  };
});
function ar(e, t, n, r) {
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
const Kc = /* @__PURE__ */ p("$ZodUnion", (e, t) => {
  R.init(e, t), P(e, "optin", (r) => r.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : r.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0), P(e, "optout", (r) => r.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0), P(e, "values", (r) => {
    if (r.def.options.every((o) => o._zod.values))
      return new Set(r.def.options.flatMap((o) => Array.from(o._zod.values)));
  }), P(e, "pattern", (r) => {
    if (r.def.options.every((o) => o._zod.pattern)) {
      const o = r.def.options.map((s) => s._zod.pattern);
      return new RegExp(`^(${o.map((s) => zn(s.source)).join("|")})$`);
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
    return s ? Promise.all(i).then((a) => ar(a, r, e, o)) : ar(i, r, e, o);
  };
}), Yc = /* @__PURE__ */ p("$ZodIntersection", (e, t) => {
  R.init(e, t), e._zod.parse = (n, r) => {
    const o = n.value, s = t.left._zod.run({ value: o, issues: [] }, r), i = t.right._zod.run({ value: o, issues: [] }, r);
    return s instanceof Promise || i instanceof Promise ? Promise.all([s, i]).then(([u, c]) => cr(n, u, c)) : cr(n, s, i);
  };
});
function an(e, t) {
  if (e === t)
    return { valid: !0, data: e };
  if (e instanceof Date && t instanceof Date && +e == +t)
    return { valid: !0, data: e };
  if (je(e) && je(t)) {
    const n = Object.keys(t), r = Object.keys(e).filter((s) => n.indexOf(s) !== -1), o = { ...e, ...t };
    Object.prototype.hasOwnProperty.call(o, "__proto__") && delete o.__proto__;
    for (const s of r) {
      if (s === "__proto__")
        continue;
      const i = an(e[s], t[s]);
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
      const o = e[r], s = t[r], i = an(o, s);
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
function cr(e, t, n) {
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
  const u = an(t.value, n.value);
  if (!u.valid) {
    if (pe(e))
      return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(u.mergeErrorPath)}`);
  }
  return e.value = u.data, e;
}
const Gc = /* @__PURE__ */ p("$ZodRecord", (e, t) => {
  R.init(e, t);
  const n = ie.memoizer;
  n?.attach(e), e._zod.parse = (r, o) => {
    const s = r.value;
    if (!je(s))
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
        if (typeof c == "string" && An.test(c) && l.issues.length) {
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
}), qc = /* @__PURE__ */ p("$ZodEnum", (e, t) => {
  R.init(e, t);
  const n = nn(t.entries), r = new Set(n);
  e._zod.values = r, P(e, "pattern", (o) => {
    const s = nn(o.def.entries).filter((i) => $i.has(typeof i));
    return new RegExp(s.length ? `^(${s.map((i) => Ut(i.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (o, s) => {
    const i = o.value;
    return r.has(i) || o.issues.push({
      code: "invalid_value",
      values: n,
      input: i,
      inst: e
    }), o;
  };
}), Xc = /* @__PURE__ */ p("$ZodTransform", (e, t) => {
  R.init(e, t), e._zod.optin = "optional", ie.memoizer?.guard(e), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      throw new _o(e.constructor.name);
    const o = t.transform(n.value, n);
    if (r.async)
      return (o instanceof Promise ? o : Promise.resolve(o)).then((i) => (n.value = i, n));
    if (o instanceof Promise)
      throw new Ae();
    return n.value = o, n;
  };
});
function ur(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
const Ro = /* @__PURE__ */ p("$ZodOptional", (e, t) => {
  R.init(e, t), P(e, "optin", (n) => n.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", P(e, "values", (n) => {
    const r = n.def.innerType._zod.values;
    return r ? /* @__PURE__ */ new Set([...r, void 0]) : void 0;
  }), P(e, "pattern", (n) => {
    const r = n.def.innerType._zod.pattern;
    return r ? new RegExp(`^(${zn(r.source)})?$`) : void 0;
  }), e._zod.parse = (n, r) => {
    if (n.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted")
        return n;
      const o = t.innerType._zod.run({ value: n.value, issues: [] }, r);
      return o instanceof Promise ? o.then((s) => ur(n, s)) : ur(n, o);
    }
    return t.innerType._zod.run(n, r);
  };
}), Qc = /* @__PURE__ */ p("$ZodExactOptional", (e, t) => {
  Ro.init(e, t), P(e, "values", (n) => n.def.innerType._zod.values), P(e, "pattern", (n) => n.def.innerType._zod.pattern), e._zod.parse = (n, r) => t.innerType._zod.run(n, r);
}), eu = /* @__PURE__ */ p("$ZodNullable", (e, t) => {
  R.init(e, t), P(e, "optin", (n) => n.def.innerType._zod.optin), P(e, "optout", (n) => n.def.innerType._zod.optout), P(e, "pattern", (n) => {
    const r = n.def.innerType._zod.pattern;
    return r ? new RegExp(`^(${zn(r.source)}|null)$`) : void 0;
  }), P(e, "values", (n) => n.def.innerType._zod.values ? /* @__PURE__ */ new Set([...n.def.innerType._zod.values, null]) : void 0), e._zod.parse = (n, r) => n.value === null ? n : t.innerType._zod.run(n, r);
}), tu = /* @__PURE__ */ p("$ZodDefault", (e, t) => {
  R.init(e, t), e._zod.optin = "defaulted", P(e, "values", (n) => n.def.innerType._zod.values), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    if (n.value === void 0)
      return n.value = t.defaultValue, n;
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then((s) => lr(s, t)) : lr(o, t);
  };
});
function lr(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
const nu = /* @__PURE__ */ p("$ZodPrefault", (e, t) => {
  R.init(e, t), e._zod.optin = "defaulted", P(e, "values", (n) => n.def.innerType._zod.values), e._zod.parse = (n, r) => (r.direction === "backward" || n.value === void 0 && (n.value = t.defaultValue), t.innerType._zod.run(n, r));
}), ru = /* @__PURE__ */ p("$ZodNonOptional", (e, t) => {
  R.init(e, t), P(e, "values", (n) => {
    const r = n.def.innerType._zod.values;
    return r ? new Set([...r].filter((o) => o !== void 0)) : void 0;
  }), e._zod.parse = (n, r) => {
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then((s) => dr(s, e)) : dr(o, e);
  };
});
function dr(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function fr(e, t, n, r) {
  return t.issues.length ? (e.value = n.catchValue({
    ...t,
    value: e.value,
    error: {
      issues: t.issues.map((o) => Se(o, r, de()))
    },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
const ou = /* @__PURE__ */ p("$ZodCatch", (e, t) => {
  R.init(e, t), P(e, "optin", (n) => n.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), P(e, "optout", (n) => n.def.innerType._zod.optout), P(e, "values", (n) => n.def.innerType._zod.values), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    const o = t.innerType._zod.run({ value: n.value, issues: [] }, r);
    return o instanceof Promise ? o.then((s) => fr(n, s, t, r)) : fr(n, o, t, r);
  };
}), su = /* @__PURE__ */ p("$ZodPipe", (e, t) => {
  R.init(e, t), P(e, "values", (n) => n.def.in._zod.values), P(e, "optin", (n) => n.def.in._zod.optin), P(e, "optout", (n) => n.def.out._zod.optout), P(e, "propValues", (n) => n.def.in._zod.propValues), e._zod.parse = (n, r) => {
    if (r.direction === "backward") {
      const s = t.out._zod.run(n, r);
      return s instanceof Promise ? s.then((i) => ct(i, t.in, r)) : ct(s, t.in, r);
    }
    const o = t.in._zod.run(n, r);
    return o instanceof Promise ? o.then((s) => ct(s, t.out, r)) : ct(o, t.out, r);
  };
});
function ct(e, t, n) {
  return e.issues.some((r) => r.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({ value: e.value, issues: e.issues }, n);
}
const iu = /* @__PURE__ */ p("$ZodReadonly", (e, t) => {
  R.init(e, t), P(e, "propValues", (n) => n.def.innerType._zod.propValues), P(e, "values", (n) => n.def.innerType._zod.values), P(e, "optin", (n) => n.def.innerType?._zod?.optin), P(e, "optout", (n) => n.def.innerType?._zod?.optout), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then(hr) : hr(o);
  };
});
function hr(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
const au = /* @__PURE__ */ p("$ZodCustom", (e, t) => {
  J.init(e, t), R.init(e, t), e._zod.parse = (n, r) => n, e._zod.check = (n) => {
    const r = n.value, o = t.fn(r);
    if (o instanceof Promise)
      return o.then((s) => pr(s, n, r, e));
    pr(o, n, r, e);
  };
});
function pr(e, t, n, r) {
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
    r._zod.def.params && (o.params = r._zod.def.params), t.issues.push(nt(o));
  }
}
class cu extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}
const cn = "~memo", mr = [];
function Uo(e) {
  return e !== null && typeof e == "object";
}
function Kt(e) {
  return e.map((t) => t.path ? { ...t, path: t.path.slice() } : { ...t });
}
const Mo = /* @__PURE__ */ new WeakMap(), Ge = 0, gt = 1, Qe = 2;
function vt(e, t, n) {
  const r = Mo.get(e);
  if (r !== void 0)
    return r ? Qe : Ge;
  if (t.has(e))
    return Qe;
  t.add(e);
  let o = Ge;
  const s = (l) => {
    if (o !== Qe && l?._zod) {
      const f = vt(l, t);
      f > o && (o = f);
    }
  }, i = (l, f) => {
    let h = Ge;
    for (const g of Reflect.ownKeys(l)) {
      const m = Object.getOwnPropertyDescriptor(l, g);
      if (!m.enumerable)
        continue;
      const y = m.get ? gt : m.value?._zod ? vt(m.value, t) : Ge;
      y > h && (h = y);
    }
    return h;
  }, a = (l) => {
    l > o && (o = l);
  }, u = e._zod.def;
  switch (u.type) {
    case "object": {
      const l = co(u);
      a(l ? i(l) : gt), s(u.catchall);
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
      a(l ? vt(l, t) : gt);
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
  return t.delete(e), uu(e, o);
}
function uu(e, t) {
  return t !== gt && Mo.set(e, t === Qe), t;
}
function lu(e, t) {
  let n = e.buckets.get(t);
  return n || (n = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, n)), n;
}
let ut;
const lt = [], du = {
  alloc(e, t, n) {
    const r = ut;
    if (!r)
      return n;
    ut = void 0;
    const o = { value: n, issues: null };
    return r.set(t.value, o), lt.push(o), n;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const n = e._zod.parse, r = (o, s) => {
        if (s.direction !== "backward" && hu(s, o.value))
          throw new cu();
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
          const S = vt(e, /* @__PURE__ */ new Set());
          if (S === Ge)
            return e._zod.parse = i, e._zod.run === a && (e._zod.run = i), i(u, c);
          S === Qe || r ? n = !0 : r = !0;
        }
        const l = u.value;
        if (!Uo(l))
          return i(u, c);
        let f = c[cn];
        f || (f = { buckets: /* @__PURE__ */ new WeakMap(), backEdges: void 0 }, c[cn] = f);
        let h;
        o === c ? h = s : (h = lu(f, e), o = c, s = h);
        const g = h.get(l);
        if (g)
          return u.value = g.value, g.issues ? g.issues.length && u.issues.push(...Kt(g.issues)) : (u.memo = !0, f.backEdges ?? (f.backEdges = /* @__PURE__ */ new WeakSet()), f.backEdges.add(g.value)), u;
        ut = h;
        const m = lt.length, y = i(u, c);
        ut = void 0;
        const v = lt.length > m ? lt.pop() : void 0;
        return y instanceof Promise ? y.then((S) => (v && (v.issues = S.issues.length ? Kt(S.issues) : mr), S)) : (v && (v.issues = y.issues.length ? Kt(y.issues) : mr), y);
      };
      e._zod.parse = a, e._zod.run === i && (e._zod.run = a);
    });
  }
};
function fu() {
  return du;
}
function hu(e, t) {
  const n = e[cn]?.backEdges;
  return n !== void 0 && Uo(t) && n.has(t);
}
const pu = () => {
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
        const i = o(s.expected), a = ji(s.input), u = o(a, s.input);
        return `Invalid input: expected ${i}, received ${u}`;
      }
      case "invalid_value":
        return s.values.length === 1 ? `Invalid input: expected ${po(s.values[0])}` : `Invalid option: expected one of ${Xn(s.values, "|")}`;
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
        return `Unrecognized key${s.keys.length > 1 ? "s" : ""}: ${Xn(s.keys, ", ")}`;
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
function mu() {
  return {
    localeError: pu()
  };
}
var gr;
class gu {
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
function vu() {
  return new gu();
}
(gr = globalThis).__zod_globalRegistry ?? (gr.__zod_globalRegistry = vu());
const qe = globalThis.__zod_globalRegistry;
function Zo(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function yu(e, t) {
  return new e(Zo({ type: "string", ..._(t) }));
}
// @__NO_SIDE_EFFECTS__
function _u(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function bu(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function wu(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Su(e, t) {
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
function ku(e, t) {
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
function Pu(e, t) {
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
function zu(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Eu(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ou(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Cu(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $u(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Tu(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Nu(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Au(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Iu(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ru(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Uu(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Mu(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Zu(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Du(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Fu(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ju(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Lu(e, t) {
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
function Bu(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function xu(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Wu(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Hu(e, t) {
  return new e(Zo({ type: "number", checks: [], ..._(t) }));
}
// @__NO_SIDE_EFFECTS__
function Vu(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ju(e, t) {
  return new e({
    type: "boolean",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ku(e) {
  return new e({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function Yu(e, t) {
  return new e({
    type: "never",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function vr(e, t) {
  return new So({
    check: "less_than",
    ..._(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Yt(e, t) {
  return new So({
    check: "less_than",
    ..._(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function yr(e, t) {
  return new ko({
    check: "greater_than",
    ..._(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Gt(e, t) {
  return new ko({
    check: "greater_than",
    ..._(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function _r(e, t) {
  return new Ha({
    check: "multiple_of",
    ..._(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function Do(e, t) {
  return new Ja({
    check: "max_length",
    ..._(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Et(e, t) {
  return new Ka({
    check: "min_length",
    ..._(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Fo(e, t) {
  return new Ya({
    check: "length_equals",
    ..._(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function Gu(e, t) {
  return new Ga({
    check: "string_format",
    format: "regex",
    ..._(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function qu(e) {
  return new qa({
    check: "string_format",
    format: "lowercase",
    ..._(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Xu(e) {
  return new Xa({
    check: "string_format",
    format: "uppercase",
    ..._(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Qu(e, t) {
  return new Qa({
    check: "string_format",
    format: "includes",
    ..._(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function el(e, t) {
  return new ec({
    check: "string_format",
    format: "starts_with",
    ..._(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function tl(e, t) {
  return new tc({
    check: "string_format",
    format: "ends_with",
    ..._(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function xe(e) {
  return new nc({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function nl(e) {
  return /* @__PURE__ */ xe((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function rl() {
  return /* @__PURE__ */ xe((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function ol() {
  return /* @__PURE__ */ xe((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function sl() {
  return /* @__PURE__ */ xe((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function il() {
  return /* @__PURE__ */ xe((e) => Oi(e));
}
// @__NO_SIDE_EFFECTS__
function al(e, t, n) {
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
function cl(e, t, n) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ..._(n)
  });
}
// @__NO_SIDE_EFFECTS__
function ul(e, t) {
  const n = /* @__PURE__ */ ll((r) => (r.addIssue = (o) => {
    if (typeof o == "string")
      r.issues.push(nt(o, r.value, n._zod.def));
    else {
      const s = o;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = r.value), s.inst ?? (s.inst = n), s.continue ?? (s.continue = !n._zod.def.abort), r.issues.push(nt(s));
    }
  }, e(r.value, r)), t);
  return n;
}
// @__NO_SIDE_EFFECTS__
function ll(e, t) {
  const n = new J({
    check: "custom",
    ..._(t)
  });
  return n._zod.check = e, n;
}
function et(e, ...t) {
  for (const n of t)
    for (const r of Reflect.ownKeys(n))
      Object.prototype.propertyIsEnumerable.call(n, r) && Ce(e, r, n[r]);
  return e;
}
function jo(e) {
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
function We(e, t, n, r, o) {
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
  return u && et(i.schema, u), t.io === "input" && B(e) && (delete i.schema.examples, delete i.schema.default), t.io === "input" && "_prefault" in i.schema && ((r = i.schema).default ?? (r.default = i.schema._prefault)), delete i.schema._prefault, t.seen.get(e).schema;
}
function br(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function Lo(e, t) {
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
      return i[1].defId = g, { defId: g, ref: `${h("__shared")}#/${a}/${br(g)}` };
    }
    const u = "#", c = `${u}/${a}/`;
    if (i[1] === n && !i[1].schema.id)
      return { ref: u };
    const l = i[1].schema.id ?? `__schema${e.counter++}`;
    return { defId: l, ref: c + br(l) };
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
function Bo(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0)
    return;
  const n = [];
  for (const r of t) {
    if (!r || typeof r != "object")
      return;
    Bo(r);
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
const xo = /* @__PURE__ */ new Set(["type", "properties", "required", "additionalProperties"]), wr = ["oneOf", "anyOf"];
function Sr(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function un(e) {
  const t = [];
  for (const s of e) {
    if (typeof s != "object" || s.type !== "object")
      return null;
    for (const i in s)
      if (!xo.has(i))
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
        const l = c.properties?.[i] ?? Sr(c);
        l != null && (a.some((f) => JSON.stringify(f) === JSON.stringify(l)) || a.push(l));
      }
      const u = a.length === 1 ? a[0] : un(a) ?? { allOf: a };
      Ce(n, i, u);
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
      const a = Sr(i);
      a && !s.some((u) => JSON.stringify(u) === JSON.stringify(a)) && s.push(a);
    }
    s.length === 1 ? o.additionalProperties = s[0] : s.length > 1 && (o.additionalProperties = { allOf: s });
  }
  return o;
}
function dl(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2)
    return;
  for (const o of xo)
    if (o in e)
      return;
  const n = t.filter((o) => wr.some((s) => Array.isArray(o[s])));
  let r = null;
  if (!n.length)
    r = un(t);
  else {
    const o = n[0], s = wr.find((u) => Array.isArray(o[u]));
    if (Object.keys(o).length !== 1)
      return;
    const i = t.filter((u) => u !== o), a = o[s].map((u) => un([...i, u]));
    if (a.some((u) => !u))
      return;
    r = { [s]: a };
  }
  r && (delete e.allOf, et(e, r));
}
function Wo(e, t) {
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
        Bo(a[1].def ?? a[1].schema);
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
          dl(c);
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
      u.def && u.defId && (u.def.id === u.defId && delete u.def.id, Ce(i, u.defId, u.def));
    }
  e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(i).length > 0 && (e.target === "draft-2020-12" ? o.$defs = i : o.definitions = i);
  try {
    const a = JSON.parse(JSON.stringify(o));
    return Object.defineProperty(a, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: Ot(t, "input", e.processors),
          output: Ot(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), a;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function B(e, t) {
  const n = t ?? { seen: /* @__PURE__ */ new Set() };
  if (n.seen.has(e))
    return !1;
  n.seen.add(e);
  const r = e._zod.def;
  if (r.type === "transform")
    return !0;
  if (r.type === "array")
    return B(r.element, n);
  if (r.type === "set")
    return B(r.valueType, n);
  if (r.type === "lazy")
    return B(r.getter(), n);
  if (r.type === "promise" || r.type === "optional" || r.type === "nonoptional" || r.type === "nullable" || r.type === "readonly" || r.type === "default" || r.type === "prefault" || r.type === "catch")
    return B(r.innerType, n);
  if (r.type === "intersection")
    return B(r.left, n) || B(r.right, n);
  if (r.type === "record" || r.type === "map")
    return B(r.keyType, n) || B(r.valueType, n);
  if (r.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : B(r.in, n) || B(r.out, n);
  if (r.type === "object") {
    for (const o in r.shape)
      if (B(r.shape[o], n))
        return !0;
    return !1;
  }
  if (r.type === "union") {
    for (const o of r.options)
      if (B(o, n))
        return !0;
    return !1;
  }
  if (r.type === "tuple") {
    for (const o of r.items)
      if (B(o, n))
        return !0;
    return !!(r.rest && B(r.rest, n));
  }
  return !1;
}
const fl = (e, t = {}) => (n) => {
  const r = jo({ ...n, processors: t });
  return F(e, r), Lo(r, e), Wo(r, e);
}, Ot = (e, t, n = {}) => (r) => {
  const { libraryOptions: o, target: s } = r ?? {}, i = jo({ ...o ?? {}, target: s, io: t, processors: n });
  return F(e, i), Lo(i, e), Wo(i, e);
}, Le = (e, t, n) => {
  (e[t] === void 0 || n > e[t]) && (e[t] = n);
}, Be = (e, t, n) => {
  (e[t] === void 0 || n < e[t]) && (e[t] = n);
}, kr = (e, t) => {
  Le(e, "minimum", t), Be(e, "maximum", t);
}, Ho = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, Vo = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, Jo = (e, t) => {
  e.mime = e.mime ? e.mime.filter((n) => t.includes(n)) : [...t];
}, Ko = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, Pr = (e, t) => Le(e, "minimum", t.minimum), zr = (e, t) => Be(e, "maximum", t.maximum), Er = (e) => (t, n) => {
  Ko(t, n.format);
  const [r, o] = e[n.format];
  Le(t, "minimum", r), Be(t, "maximum", o);
}, hl = {
  greater_than: (e, t) => Le(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => Be(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => Ho(e, t.value),
  number_format: Er(mo),
  bigint_format: Er(Ni),
  min_length: Pr,
  max_length: zr,
  length_equals: (e, t) => kr(e, t.length),
  min_size: Pr,
  max_size: zr,
  size_equals: (e, t) => kr(e, t.size),
  string_format: (e, t) => {
    Ko(e, t.format), t.pattern && Vo(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => Jo(e, t.mime)
};
function se(e) {
  const t = {}, n = e._zod.def, r = e._zod.traits.has("$ZodCheck") ? [e, ...n.checks ?? []] : n.checks ?? [];
  for (const s of r)
    hl[s._zod.def.check]?.(t, s._zod.def);
  const o = e._zod.bag;
  o.minimum !== void 0 && Le(t, "minimum", o.minimum), o.exclusiveMinimum !== void 0 && Le(t, "exclusiveMinimum", o.exclusiveMinimum), o.maximum !== void 0 && Be(t, "maximum", o.maximum), o.exclusiveMaximum !== void 0 && Be(t, "exclusiveMaximum", o.exclusiveMaximum), o.multipleOf !== void 0 && Ho(t, o.multipleOf), o.format !== void 0 && (t.format ?? (t.format = o.format), o.format.includes("int") && (t.isInt = !0)), o.mime && Jo(t, o.mime);
  for (const s of o.patterns ?? [])
    Vo(t, s);
  return t;
}
const pl = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
}, ml = /* @__PURE__ */ new Map([
  [To, Aa],
  [Un, Ia]
]), Yo = (e) => ml.get(e) ?? e, gl = (e, t, n, r) => {
  const o = n;
  o.type = "string";
  const { minimum: s, maximum: i, format: a, patterns: u, contentEncoding: c, laxFormat: l } = se(e);
  if (typeof s == "number" && (o.minLength = s), typeof i == "number" && (o.maxLength = i), a && (o.format = pl[a] ?? a, o.format === "" && delete o.format, (a === "time" || l) && delete o.format), c && (o.contentEncoding = c), u && u.size > 0) {
    const f = [...u].map(Yo);
    f.length === 1 ? o.pattern = f[0].source : f.length > 1 && (o.allOf = [
      ...f.map((h) => ({
        ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
        pattern: h.source
      }))
    ]);
  }
}, vl = (e, t, n, r) => {
  const o = n, { minimum: s, maximum: i, multipleOf: a, exclusiveMaximum: u, exclusiveMinimum: c, isInt: l } = se(e);
  o.type = l ? "integer" : "number";
  const f = typeof c == "number" && c >= (s ?? Number.NEGATIVE_INFINITY), h = typeof u == "number" && u <= (i ?? Number.POSITIVE_INFINITY), g = t.target === "draft-04" || t.target === "openapi-3.0";
  if (f ? g ? (o.minimum = c, o.exclusiveMinimum = !0) : o.exclusiveMinimum = c : typeof s == "number" && (o.minimum = s), h ? g ? (o.maximum = u, o.exclusiveMaximum = !0) : o.exclusiveMaximum = u : typeof i == "number" && (o.maximum = i), a) {
    const m = /* @__PURE__ */ new Set();
    for (const S of a)
      Number.isFinite(S) && S !== 0 ? m.add(Math.abs(S)) : We(e, t, o, r, `A multipleOf divisor of ${S} cannot be represented in JSON Schema`);
    const [y, ...v] = m;
    y !== void 0 && (o.multipleOf = y), v.length && (o.allOf = [...o.allOf ?? [], ...v.map((S) => ({ multipleOf: S }))]);
  }
}, yl = (e, t, n, r) => {
  n.type = "boolean";
}, _l = (e, t, n, r) => {
  n.not = {};
}, bl = (e, t, n, r) => {
}, wl = (e, t, n, r) => {
  const o = e._zod.def, s = nn(o.entries);
  if (s.length === 0) {
    n.not = {};
    return;
  }
  s.every((i) => typeof i == "number") && (n.type = "number"), s.every((i) => typeof i == "string") && (n.type = "string"), n.enum = s;
}, Sl = (e, t, n, r) => {
  We(e, t, n, r, "Custom types cannot be represented in JSON Schema");
}, kl = (e, t, n, r) => {
  We(e, t, n, r, "Transforms cannot be represented in JSON Schema");
}, Pl = (e, t, n, r) => {
  const o = n, s = e._zod.def, { minimum: i, maximum: a } = se(e);
  typeof i == "number" && (o.minItems = i), typeof a == "number" && (o.maxItems = a), o.type = "array", o.items = F(s.element, t, {
    ...r,
    path: [...r.path, "items"]
  });
};
function Ct(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? Ct(t.out) : t.type === "catch" ? Ct(t.innerType) : e._zod.optin;
}
const zl = (e, t, n, r) => {
  const o = n, s = e._zod.def, i = s.shape;
  if (Object.getOwnPropertySymbols(i).length && We(e, t, o, r, "Symbol keys cannot be represented in JSON Schema"))
    return;
  o.type = "object", o.properties = {};
  for (const c in i)
    Ce(o.properties, c, F(i[c], t, {
      ...r,
      path: [...r.path, "properties", c]
    }));
  const u = [];
  for (const c of Object.keys(i)) {
    const l = s.shape[c];
    (t.io === "input" ? Ct(l) === void 0 : l._zod.optout === void 0) && u.push(c);
  }
  u.length > 0 && (o.required = u), s.catchall?._zod.def.type === "never" ? o.additionalProperties = !1 : s.catchall ? s.catchall && (o.additionalProperties = F(s.catchall, t, {
    ...r,
    path: [...r.path, "additionalProperties"]
  })) : t.io === "output" && (o.additionalProperties = !1);
}, El = (e, t, n, r) => {
  const o = e._zod.def, s = o.inclusive === !1, i = o.options.map((a, u) => F(a, t, {
    ...r,
    path: [...r.path, s ? "oneOf" : "anyOf", u]
  }));
  s ? n.oneOf = i : n.anyOf = i;
}, Ol = (e, t, n, r) => {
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
function ln(e, t, n) {
  if (t.$ref) {
    if (n.has(t))
      return t;
    n.add(t);
    const m = e.get(t)?.def;
    if (!m)
      return t;
    const y = ln(e, m, n);
    return y === m ? t : y;
  }
  for (const m of ["anyOf", "oneOf"]) {
    const y = t[m];
    if (!Array.isArray(y))
      continue;
    const v = y.map((S) => ln(e, S, n));
    v.some((S, W) => S !== y[W]) && (t = { ...t, [m]: v });
  }
  const r = Array.isArray(t.type) ? t.type : [t.type], o = !r.includes("string") && r.some((m) => m === "number" || m === "integer"), s = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!o && !s?.some((m) => typeof m == "number"))
    return t;
  const { minimum: i, maximum: a, exclusiveMinimum: u, exclusiveMaximum: c, multipleOf: l, format: f, id: h, ...g } = t;
  return g.enum ? g.enum = g.enum.map((m) => typeof m == "number" ? String(m) : m) : typeof g.const == "number" && (g.const = String(g.const)), o && (g.type = "string", s || (g.pattern = (r.includes("number") ? An : La).source)), g;
}
const dn = /* @__PURE__ */ new WeakMap();
function Cl(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e.seen.values())
    r.def && !t.has(r.schema) && t.set(r.schema, r);
  const n = /* @__PURE__ */ new Map();
  for (const r of dn.get(e) ?? []) {
    const o = e.seen.get(r), s = (o?.def ?? o?.schema)?.propertyNames;
    if (!s || s === !0 || n.has(s))
      continue;
    const i = ln(t, s, /* @__PURE__ */ new Set());
    i !== s && n.set(s, i);
  }
  if (n.size)
    for (const r of e.seen.values())
      for (const o of [r.schema, r.def]) {
        const s = o && n.get(o.propertyNames);
        s && (o.propertyNames = s);
      }
}
const $l = (e, t, n, r) => {
  const o = n, s = e._zod.def;
  o.type = "object";
  const i = s.keyType, a = se(i).patterns;
  if (s.mode === "loose" && a && a.size > 0) {
    const l = F(s.valueType, t, {
      ...r,
      path: [...r.path, "patternProperties", "*"]
    });
    o.patternProperties = {};
    for (const f of a)
      Ce(o.patternProperties, Yo(f).source, l);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      o.propertyNames = F(s.keyType, t, {
        ...r,
        path: [...r.path, "propertyNames"]
      });
      let l = dn.get(t);
      l || (l = [], dn.set(t, l), t.deferred.push(() => Cl(t))), l.push(e);
    }
    o.additionalProperties = F(s.valueType, t, {
      ...r,
      path: [...r.path, "additionalProperties"]
    });
  }
  const u = i._zod.values, c = t.io === "input" && Ct(s.valueType) !== void 0;
  if (u && !s.partial && !c) {
    const l = [...u].filter((f) => typeof f == "string" || typeof f == "number");
    l.length > 0 && (o.required = l.map(String));
  }
}, Tl = (e, t, n, r) => {
  const o = e._zod.def, s = F(o.innerType, t, r), i = t.seen.get(e);
  t.target === "openapi-3.0" ? (i.ref = o.innerType, n.nullable = !0) : n.anyOf = [s, { type: "null" }];
}, Nl = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType;
}, Mn = /* @__PURE__ */ Symbol();
function Go(e, t, n, r, o) {
  let s = !1;
  const i = JSON.stringify(e, (a, u) => typeof u != "bigint" ? u : (s = !0, null));
  return s ? (We(t, n, r, o, "BigInt defaults cannot be represented in JSON Schema"), Mn) : JSON.parse(i);
}
const Al = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType;
  const i = Go(o.defaultValue, e, t, n, r);
  i !== Mn && (n.default = i);
}, Il = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  if (s.ref = o.innerType, t.io !== "input")
    return;
  const i = Go(o.defaultValue, e, t, n, r);
  i !== Mn && (n._prefault = i);
}, Rl = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType;
  let i;
  try {
    i = o.catchValue(void 0);
  } catch {
    We(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  n.default = i;
}, Ul = (e, t, n, r) => {
  const o = e._zod.def, s = o.in._zod.traits.has("$ZodTransform"), i = t.io === "input" ? s ? o.out : o.in : o.out;
  F(i, t, r);
  const a = t.seen.get(e);
  a.ref = i;
}, Ml = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType, n.readOnly = !0;
}, qo = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType;
}, Or = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function dt(e, t, n) {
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
const Zl = (e, t) => {
  Qi.init(e, t), e.name = "ZodError";
  const n = Object.getPrototypeOf(e);
  Or.has(n) || (Or.add(n), dt(n, "format", (r) => (o) => na(r, o)), dt(n, "flatten", (r) => (o) => ta(r, o)), dt(n, "addIssue", (r) => (o) => {
    r.issues.push(o), r.message = JSON.stringify(r.issues, rn, 2);
  }), dt(n, "addIssues", (r) => (o) => {
    r.issues.push(...o), r.message = JSON.stringify(r.issues, rn, 2);
  }), Object.defineProperty(n, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, ne = /* @__PURE__ */ p("ZodError", Zl, void 0, {
  Parent: Error
}), Dl = /* @__PURE__ */ Cn(ne), Fl = /* @__PURE__ */ $n(ne), jl = /* @__PURE__ */ Tn(ne), Ll = /* @__PURE__ */ Nn(ne), Bl = /* @__PURE__ */ ca(ne), xl = /* @__PURE__ */ ua(ne), Wl = /* @__PURE__ */ la(ne), Hl = /* @__PURE__ */ da(ne), Vl = /* @__PURE__ */ fa(ne), Jl = /* @__PURE__ */ ha(ne), Kl = /* @__PURE__ */ pa(ne), Yl = /* @__PURE__ */ ma(ne);
function Gl() {
  ie.localeError || de(mu());
}
function Ft() {
  ie.memoizer || de({ memoizer: fu() });
}
const U = /* @__PURE__ */ p("ZodType", (e, t) => (Gl(), R.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(Y(t, {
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
    return this.check(Vd(e, t));
  },
  superRefine(e, t) {
    return this.check(Jd(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ xe(e));
  },
  optional() {
    return Nr(this);
  },
  exactOptional() {
    return Id(this);
  },
  nullable() {
    return Ar(this);
  },
  nullish() {
    return Nr(Ar(this));
  },
  nonoptional(e) {
    return Fd(this, e);
  },
  array() {
    return V(this);
  },
  or(e) {
    return Cd([this, e]);
  },
  and(e) {
    return Td(this, e);
  },
  transform(e) {
    return Ir(this, Ad(e));
  },
  default(e) {
    return Md(this, e);
  },
  prefault(e) {
    return Dd(this, e);
  },
  catch(e) {
    return Ld(this, e);
  },
  pipe(e) {
    return Ir(this, e);
  },
  readonly() {
    return Wd(this);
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
    return vo(this, "~standard", {
      ...zo(this),
      jsonSchema: {
        input: Ot(this, "input"),
        output: Ot(this, "output")
      }
    });
  },
  set "~standard"(e) {
    ke(this, "~standard", e);
  },
  parse: function e(t, n) {
    return Dl(this, t, n, { callee: e });
  },
  parseAsync: async function e(t, n) {
    return await Fl(this, t, n, { callee: e });
  },
  safeParse(e, t) {
    return jl(this, e, t);
  },
  async safeParseAsync(e, t) {
    return Ll(this, e, t);
  },
  // `spa` is an alias: same function object as `safeParseAsync`, as before.
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(e) {
    ke(this, "spa", e);
  },
  validate(e, t) {
    return sa(this, e, t);
  },
  validateAsync(e, t) {
    return aa(this, e, t);
  },
  encode: function e(t, n) {
    return Bl(this, t, n, { callee: e });
  },
  decode: function e(t, n) {
    return xl(this, t, n, { callee: e });
  },
  encodeAsync: async function e(t, n) {
    return await Wl(this, t, n, { callee: e });
  },
  decodeAsync: async function e(t, n) {
    return await Hl(this, t, n, { callee: e });
  },
  safeEncode(e, t) {
    return Vl(this, e, t);
  },
  safeDecode(e, t) {
    return Jl(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return Kl(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return Yl(this, e, t);
  },
  toJSONSchema(e) {
    return fl(this, {})(e);
  },
  // Reads through to the registry on every access, so it must not cache.
  get description() {
    return qe.get(this)?.description;
  },
  // No setter: `schema._def = x` throws, as it did when `_def` was a non-writable own property.
  get _def() {
    return this._zod.def;
  }
}), Xo = /* @__PURE__ */ p(
  "_ZodString",
  (e, t) => {
    Rn.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => gl(e, n, r);
  },
  /* @__PURE__ */ yo({
    format: (e) => se(e).format ?? null,
    minLength: (e) => se(e).minimum ?? null,
    maxLength: (e) => se(e).maximum ?? null
  }, {
    regex(...e) {
      return this.check(/* @__PURE__ */ Gu(...e));
    },
    includes(...e) {
      return this.check(/* @__PURE__ */ Qu(...e));
    },
    startsWith(...e) {
      return this.check(/* @__PURE__ */ el(...e));
    },
    endsWith(...e) {
      return this.check(/* @__PURE__ */ tl(...e));
    },
    min(...e) {
      return this.check(/* @__PURE__ */ Et(...e));
    },
    max(...e) {
      return this.check(/* @__PURE__ */ Do(...e));
    },
    length(...e) {
      return this.check(/* @__PURE__ */ Fo(...e));
    },
    nonempty(...e) {
      return this.check(/* @__PURE__ */ Et(1, ...e));
    },
    lowercase(e) {
      return this.check(/* @__PURE__ */ qu(e));
    },
    uppercase(e) {
      return this.check(/* @__PURE__ */ Xu(e));
    },
    trim() {
      return this.check(/* @__PURE__ */ rl());
    },
    normalize(...e) {
      return this.check(/* @__PURE__ */ nl(...e));
    },
    toLowerCase() {
      return this.check(/* @__PURE__ */ ol());
    },
    toUpperCase() {
      return this.check(/* @__PURE__ */ sl());
    },
    slugify() {
      return this.check(/* @__PURE__ */ il());
    }
  })
), ql = /* @__PURE__ */ p("ZodString", (e, t) => {
  Rn.init(e, t), Xo.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ _u(nd, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ zu(od, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ ju(_d, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ Eu(sd, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ bu(rd, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ wu(ft, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ Su(ft, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ ku(ft, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ Pu(ft, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ Ou(id, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ Cu(ad, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ $u(cd, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ Tu(ud, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ Zu(gd, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ Du(vd, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ Nu(ld, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ Au(dd, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ Iu(fd, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ Ru(hd, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ Uu(pd, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ Mu(md, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ Fu(yd, e));
  },
  datetime(e) {
    return this.check(/* @__PURE__ */ Lu(Xl, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ Bu(Ql, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ xu(ed, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ Wu(td, e));
  }
});
function T(e) {
  return /* @__PURE__ */ yu(ql, e);
}
const I = /* @__PURE__ */ p("ZodStringFormat", (e, t) => {
  A.init(e, t), Xo.init(e, t);
}), Xl = /* @__PURE__ */ p("ZodISODateTime", (e, t) => {
  Sc.init(e, t), I.init(e, t);
}), Ql = /* @__PURE__ */ p("ZodISODate", (e, t) => {
  kc.init(e, t), I.init(e, t);
}), ed = /* @__PURE__ */ p("ZodISOTime", (e, t) => {
  Pc.init(e, t), I.init(e, t);
}), td = /* @__PURE__ */ p("ZodISODuration", (e, t) => {
  zc.init(e, t), I.init(e, t);
}), nd = /* @__PURE__ */ p("ZodEmail", (e, t) => {
  cc.init(e, t), I.init(e, t);
}), rd = /* @__PURE__ */ p("ZodGUID", (e, t) => {
  ic.init(e, t), I.init(e, t);
}), ft = /* @__PURE__ */ p("ZodUUID", (e, t) => {
  ac.init(e, t), I.init(e, t);
}), od = /* @__PURE__ */ p("ZodURL", (e, t) => {
  pc.init(e, t), I.init(e, t);
}), sd = /* @__PURE__ */ p("ZodEmoji", (e, t) => {
  mc.init(e, t), I.init(e, t);
}), id = /* @__PURE__ */ p("ZodNanoID", (e, t) => {
  gc.init(e, t), I.init(e, t);
}), ad = /* @__PURE__ */ p("ZodCUID", (e, t) => {
  vc.init(e, t), I.init(e, t);
}), cd = /* @__PURE__ */ p("ZodCUID2", (e, t) => {
  yc.init(e, t), I.init(e, t);
}), ud = /* @__PURE__ */ p("ZodULID", (e, t) => {
  _c.init(e, t), I.init(e, t);
}), ld = /* @__PURE__ */ p("ZodXID", (e, t) => {
  bc.init(e, t), I.init(e, t);
}), dd = /* @__PURE__ */ p("ZodKSUID", (e, t) => {
  wc.init(e, t), I.init(e, t);
}), fd = /* @__PURE__ */ p("ZodIPv4", (e, t) => {
  Ec.init(e, t), I.init(e, t);
}), hd = /* @__PURE__ */ p("ZodIPv6", (e, t) => {
  Cc.init(e, t), I.init(e, t);
}), pd = /* @__PURE__ */ p("ZodCIDRv4", (e, t) => {
  $c.init(e, t), I.init(e, t);
}), md = /* @__PURE__ */ p("ZodCIDRv6", (e, t) => {
  Nc.init(e, t), I.init(e, t);
}), gd = /* @__PURE__ */ p("ZodBase64", (e, t) => {
  Ac.init(e, t), I.init(e, t);
}), vd = /* @__PURE__ */ p("ZodBase64URL", (e, t) => {
  Rc.init(e, t), I.init(e, t);
}), yd = /* @__PURE__ */ p("ZodE164", (e, t) => {
  Uc.init(e, t), I.init(e, t);
}), _d = /* @__PURE__ */ p("ZodJWT", (e, t) => {
  Zc.init(e, t), I.init(e, t);
}), Qo = /* @__PURE__ */ p(
  "ZodNumber",
  (e, t) => {
    No.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => vl(e, n, r, o), e.isFinite = !0;
  },
  /* @__PURE__ */ yo({
    minValue: (e) => {
      const { minimum: t, exclusiveMinimum: n } = se(e);
      return Math.max(t ?? Number.NEGATIVE_INFINITY, n ?? Number.NEGATIVE_INFINITY);
    },
    maxValue: (e) => {
      const { maximum: t, exclusiveMaximum: n } = se(e);
      return Math.min(t ?? Number.POSITIVE_INFINITY, n ?? Number.POSITIVE_INFINITY);
    },
    isInt: (e) => {
      const { isInt: t, multipleOf: n } = se(e);
      return !!t || !!n?.some(Number.isSafeInteger);
    },
    format: (e) => se(e).format ?? null
  }, {
    gt(e, t) {
      return this.check(/* @__PURE__ */ yr(e, t));
    },
    gte(e, t) {
      return this.check(/* @__PURE__ */ Gt(e, t));
    },
    min(e, t) {
      return this.check(/* @__PURE__ */ Gt(e, t));
    },
    lt(e, t) {
      return this.check(/* @__PURE__ */ vr(e, t));
    },
    lte(e, t) {
      return this.check(/* @__PURE__ */ Yt(e, t));
    },
    max(e, t) {
      return this.check(/* @__PURE__ */ Yt(e, t));
    },
    int(e) {
      return this.check(Cr(e));
    },
    safe(e) {
      return this.check(Cr(e));
    },
    positive(e) {
      return this.check(/* @__PURE__ */ yr(0, e));
    },
    nonnegative(e) {
      return this.check(/* @__PURE__ */ Gt(0, e));
    },
    negative(e) {
      return this.check(/* @__PURE__ */ vr(0, e));
    },
    nonpositive(e) {
      return this.check(/* @__PURE__ */ Yt(0, e));
    },
    multipleOf(e, t) {
      return this.check(/* @__PURE__ */ _r(e, t));
    },
    step(e, t) {
      return this.check(/* @__PURE__ */ _r(e, t));
    },
    finite() {
      return this;
    }
  })
);
function te(e) {
  return /* @__PURE__ */ Hu(Qo, e);
}
const bd = /* @__PURE__ */ p("ZodNumberFormat", (e, t) => {
  Dc.init(e, t), Qo.init(e, t);
});
function Cr(e) {
  return /* @__PURE__ */ Vu(bd, e);
}
const wd = /* @__PURE__ */ p("ZodBoolean", (e, t) => {
  Fc.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => yl(e, n, r);
});
function ce(e) {
  return /* @__PURE__ */ Ju(wd, e);
}
const Sd = /* @__PURE__ */ p("ZodUnknown", (e, t) => {
  jc.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => bl();
});
function $r() {
  return /* @__PURE__ */ Ku(Sd);
}
const kd = /* @__PURE__ */ p("ZodNever", (e, t) => {
  Lc.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => _l(e, n, r);
});
function Pd(e) {
  return /* @__PURE__ */ Yu(kd, e);
}
const zd = /* @__PURE__ */ p("ZodArray", (e, t) => {
  Ft(), Wc.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => Pl(e, n, r, o), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ Et(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ Et(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ Do(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ Fo(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function V(e, t) {
  return /* @__PURE__ */ al(zd, e, t);
}
const Ed = /* @__PURE__ */ p("ZodObject", (e, t) => {
  Ft(), Jc.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => zl(e, n, r, o), Hi(e, "shape", (n) => n._zod.def.shape, !1);
}, {
  keyof() {
    return jt(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(Y(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(Y(this._zod.def, { catchall: $r() }));
  },
  loose() {
    return this.clone(Y(this._zod.def, { catchall: $r() }));
  },
  strict() {
    return this.clone(Y(this._zod.def, { catchall: Pd() }));
  },
  strip() {
    return this.clone(Y(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return Ri(this, e);
  },
  safeExtend(e) {
    return Ui(this, e);
  },
  merge(e) {
    return Mi(this, e);
  },
  pick(e) {
    return Ai(this, e);
  },
  omit(e) {
    return Ii(this, e);
  },
  partial(...e) {
    return Qn(es, this, e[0]);
  },
  exactPartial(...e) {
    return Qn(ts, this, e[0], "exactPartial");
  },
  required(...e) {
    return Zi(ns, this, e[0]);
  }
});
function O(e, t) {
  const n = {
    type: "object",
    shape: e ?? {},
    ..._(t)
  };
  return new Ed(n);
}
const Od = /* @__PURE__ */ p("ZodUnion", (e, t) => {
  Kc.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => El(e, n, r, o), e.options = t.options;
});
function Cd(e, t) {
  return new Od({
    type: "union",
    options: e,
    ..._(t)
  });
}
const $d = /* @__PURE__ */ p("ZodIntersection", (e, t) => {
  Yc.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ol(e, n, r, o);
});
function Td(e, t) {
  return new $d({
    type: "intersection",
    left: e,
    right: t
  });
}
const Tr = /* @__PURE__ */ p("ZodRecord", (e, t) => {
  Ft(), Gc.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => $l(e, n, r, o), e.keyType = t.keyType, e.valueType = t.valueType;
});
function rt(e, t, n) {
  return !t || !t._zod ? new Tr({
    type: "record",
    keyType: T(),
    valueType: e,
    ..._(t)
  }) : new Tr({
    type: "record",
    keyType: e,
    valueType: t,
    ..._(n)
  });
}
const fn = /* @__PURE__ */ p("ZodEnum", (e, t) => {
  qc.init(e, t), U.init(e, t), e._zod.processJSONSchema = (r, o, s) => wl(e, r, o), e.enum = t.entries, e.options = [...e._zod.values];
  const n = new Set(Object.keys(t.entries));
  e.extract = (r, o) => {
    const s = {};
    for (const i of r)
      if (n.has(i))
        s[i] = t.entries[i];
      else
        throw new Error(`Key ${i} not found in enum`);
    return new fn({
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
    return new fn({
      ...t,
      checks: [],
      ..._(o),
      entries: s
    });
  };
});
function jt(e, t) {
  const n = Array.isArray(e) ? Object.fromEntries(e.map((r) => [r, r])) : e;
  return new fn({
    type: "enum",
    entries: n,
    ..._(t)
  });
}
const Nd = /* @__PURE__ */ p("ZodTransform", (e, t) => {
  Ft(), Xc.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => kl(e, n, r, o), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      throw new _o(e.constructor.name);
    n.addIssue = (s) => {
      if (typeof s == "string")
        n.issues.push(nt(s, n.value, t));
      else {
        const i = s;
        i.fatal && (i.continue = !1), i.code ?? (i.code = "custom"), "input" in i || (i.input = n.value), i.inst ?? (i.inst = e), n.issues.push(nt(i));
      }
    };
    const o = t.transform(n.value, n);
    return o instanceof Promise ? o.then((s) => (n.value = s, n)) : (n.value = o, n);
  };
});
function Ad(e) {
  return new Nd({
    type: "transform",
    transform: e
  });
}
const es = /* @__PURE__ */ p("ZodOptional", (e, t) => {
  Ro.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => qo(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Nr(e) {
  return new es({
    type: "optional",
    innerType: e
  });
}
const ts = /* @__PURE__ */ p("ZodExactOptional", (e, t) => {
  Qc.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => qo(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Id(e) {
  return new ts({
    type: "optional",
    innerType: e
  });
}
const Rd = /* @__PURE__ */ p("ZodNullable", (e, t) => {
  eu.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => Tl(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Ar(e) {
  return new Rd({
    type: "nullable",
    innerType: e
  });
}
const Ud = /* @__PURE__ */ p("ZodDefault", (e, t) => {
  tu.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => Al(e, n, r, o), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Md(e, t) {
  return new Ud({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : ho(t);
    }
  });
}
const Zd = /* @__PURE__ */ p("ZodPrefault", (e, t) => {
  nu.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => Il(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Dd(e, t) {
  return new Zd({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : ho(t);
    }
  });
}
const ns = /* @__PURE__ */ p("ZodNonOptional", (e, t) => {
  ru.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => Nl(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Fd(e, t) {
  return new ns({
    type: "nonoptional",
    innerType: e,
    ..._(t)
  });
}
const jd = /* @__PURE__ */ p("ZodCatch", (e, t) => {
  ou.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => Rl(e, n, r, o), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Ld(e, t) {
  return new jd({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : Ji(t)
  });
}
const Bd = /* @__PURE__ */ p("ZodPipe", (e, t) => {
  su.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ul(e, n, r, o), e.in = t.in, e.out = t.out;
});
function Ir(e, t) {
  return new Bd({
    type: "pipe",
    in: e,
    out: t
    // ...util.normalizeParams(params),
  });
}
const xd = /* @__PURE__ */ p("ZodReadonly", (e, t) => {
  iu.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ml(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Wd(e) {
  return new xd({
    type: "readonly",
    innerType: e
  });
}
const Hd = /* @__PURE__ */ p("ZodCustom", (e, t) => {
  au.init(e, t), U.init(e, t), e._zod.processJSONSchema = (n, r, o) => Sl(e, n, r, o);
});
function Vd(e, t = {}) {
  return /* @__PURE__ */ cl(Hd, e, t);
}
function Jd(e, t) {
  return /* @__PURE__ */ ul(e, t);
}
const Kd = ["hour", "day", "week", "month"], rs = ["online", "error", "offline", "sleep", "maintenance"], Yd = ["ok", "degraded", "error"], Gd = ["pool", "network"], qd = jt(Kd), we = te().int().nonnegative(), he = te().int().nonnegative(), C = te().nonnegative(), w = te().nullable();
O({
  statusCode: te().int(),
  error: T(),
  message: T()
});
const Zn = O({ id: T(), name: T() }), Dn = O({
  id: T(),
  displayName: T(),
  vendor: T().nullable(),
  nominalHashrateThs: C.nullable(),
  nominalPowerW: C.nullable()
}), Fn = O({
  start: te().int(),
  end: te().int(),
  granularity: qd,
  timezone: T()
}), Xd = O({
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
  errors: O({ pool: T().nullable(), market: T().nullable() })
}), Qd = O({
  site: O({ name: T(), timezone: T() }),
  miningUnits: V(Zn),
  models: V(Dn),
  meters: V(O({ id: T(), label: T(), siteMeter: ce() })),
  sources: Xd,
  /** First and last stored miner sample; null before the first sample. */
  history: O({ firstTs: we.nullable(), lastTs: we.nullable() }),
  collector: O({
    kernelConnected: ce(),
    lastSampleAt: we.nullable(),
    status: jt(Yd),
    lastError: T().nullable(),
    /** Devices the last sample read offline because their worker's cached list left them out. */
    missingDevices: te().int().nonnegative(),
    /** Which workers left devices out, while any did. Else null. */
    warning: T().nullable(),
    sampleIntervalSec: te().positive()
  })
}), qt = O({
  site: w,
  byUnit: rt(T(), w),
  byModel: rt(T(), w)
}), Xt = O({
  hashrateThs: C,
  powerW: C,
  efficiencyWThs: w
}), ef = O({
  online: C,
  error: C,
  offline: C,
  sleep: C,
  maintenance: C
}), os = O({
  /** Seconds the samples cover. */
  coveredSec: C,
  hashrateThs: qt,
  powerW: qt,
  energyMWh: C,
  efficiencyWThs: qt,
  nominal: Xt.extend({
    byUnit: rt(T(), Xt),
    byModel: rt(T(), Xt)
  }),
  /** Average miners in the fleet. */
  miners: C,
  status: ef
}), tf = os.extend({ ts: we }), nf = O({
  range: Fn,
  units: V(Zn),
  models: V(Dn),
  /** Buckets with at least one sample, in time order. */
  buckets: V(tf),
  /** The whole period; null when it has no samples. */
  summary: os.nullable()
}), hn = O({
  total: he,
  offline: he,
  error: he,
  sleep: he,
  low: he,
  normal: he,
  high: he,
  maintenance: he,
  powerW: C
}), rf = Dn.extend(hn.shape), ss = O({
  /** When the latest sample was taken; null before the first one. */
  ts: we.nullable(),
  intervalS: C.optional(),
  models: V(rf),
  /** Every configured mining unit; the counts are absent for a unit with no miners sampled. */
  units: V(Zn.extend(hn.partial().shape)),
  site: hn.nullable()
}), Rr = O({ id: T(), label: T() }), of = O({
  range: Fn,
  /** The power meters other than the site meter. */
  meters: V(Rr),
  siteMeter: Rr.nullable(),
  buckets: V(
    O({
      ts: we,
      /** MWh per meter id; null when the meter has no sample in the bucket. */
      byMeter: rt(T(), C.nullable()),
      siteMeterMWh: C.nullable()
    })
  )
}), is = O({
  // Pool payouts.
  payouts: he,
  /** Net of the pool fee: what the pool paid. */
  btc: C,
  /** The pool's fee on those payouts; null when the pool doesn't report it. */
  poolFeeBtc: C.nullable(),
  /** Net plus the pool fee. */
  grossBtc: C.nullable(),
  /** Block subsidy and transaction fees within `btc` (`split` on the report says where from). */
  subsidyBtc: C.nullable(),
  feesBtc: C.nullable(),
  feePercent: w,
  // Market, from the market-data worker.
  /** Mean daily BTC price. */
  priceUsd: w,
  /** Each payout at its day's price (production-date price). */
  revenueUsd: w,
  grossRevenueUsd: w,
  networkHashrateHs: w,
  networkHashpriceUsdPerPhsDay: w,
  networkHashpriceBtcPerPhsDay: w,
  /** The network's typical transaction fee rate: the mean of its daily median block fee rates. */
  networkFeeRateSatsVb: w,
  // Operations, from the miner samples.
  /** Seconds the miner samples cover. */
  coveredSec: C,
  hashrateThs: w,
  powerW: w,
  energyMWh: C,
  nominalHashrateThs: w,
  nominalPowerW: w,
  nominalEnergyMWh: C,
  /** Share of miner-time online (mining in any power mode). */
  uptimePercent: w,
  /** Hashrate over the fleet's nominal hashrate. */
  capacityFactorPercent: w,
  // Costs, from Cost Input: each month's totals prorated over the time the bucket covers.
  energyCostUsd: w,
  operationsCostUsd: w,
  allInCostUsd: w,
  // Derived. Net figures use `btc` and `revenueUsd`, gross ones `grossBtc` and `grossRevenueUsd`.
  revenueUsdPerMWh: w,
  grossRevenueUsdPerMWh: w,
  revenueSatsPerMWh: w,
  grossRevenueSatsPerMWh: w,
  hashRevenueUsdPerPhsDay: w,
  grossHashRevenueUsdPerPhsDay: w,
  hashRevenueSatsPerPhsDay: w,
  grossHashRevenueSatsPerPhsDay: w,
  energyCostUsdPerMWh: w,
  operationsCostUsdPerMWh: w,
  allInCostUsdPerMWh: w,
  hashCostUsdPerPhsDay: w,
  hashCostSatsPerPhsDay: w,
  /** All-in cost per BTC mined. */
  productionCostUsdPerBtc: w
}), sf = is.extend({ ts: we }), af = O({
  range: Fn,
  /** The latest BTC price (report price); null without market data. */
  latestPriceUsd: w,
  /** Where the subsidy / fee split comes from; null when no payout has one. */
  split: jt(Gd).nullable(),
  /** Buckets with miner samples or payouts, in time order. */
  buckets: V(sf),
  /** The whole period; null when it has no samples and no payouts. */
  summary: is.nullable()
}), Ur = te().nonnegative().max(1e12).nullable(), as = O({
  month: te().int().min(1).max(12),
  energyUsd: Ur,
  operationsUsd: Ur
}), cf = 2e3, uf = 2100, cs = te().int().min(cf).max(uf), us = O({
  year: cs,
  months: V(as.extend({ updatedAt: we.nullable() })).length(12)
});
O({
  year: cs,
  months: V(as).min(1).max(12)
});
const Te = {
  SITE: "/api/reporting/site",
  OPERATIONS: "/api/reporting/operations",
  MINERS: "/api/reporting/miners",
  CONSUMPTION: "/api/reporting/consumption",
  FINANCIALS: "/api/reporting/financials",
  COSTS: "/api/reporting/costs"
}, ot = "reporting", jn = "Check that the reporting app is running in the stack (`mdk run`), then reload.", He = (e, t, n = {}) => bs({
  url: e,
  parse: (r) => t.parse(r),
  queryKey: [ot, e],
  refetchInterval: Ls.ONE_MIN,
  keepPrevious: n.keepPrevious === !0,
  unreachableHint: jn
}), lf = () => {
  const { apiUrl: e } = ye();
  return He(e(Te.SITE), Qd);
}, Ln = ws(lf, {
  name: "Site",
  // Both states in the same centred block.
  loading: /* @__PURE__ */ d("div", { className: "reporting-center", children: /* @__PURE__ */ d(Nt, {}) }),
  error: (e) => /* @__PURE__ */ d("div", { className: "reporting-center", children: /* @__PURE__ */ d(Tt, { title: "The reporting app is not reachable", error: e }) })
});
Ln.Gate;
const re = Ln.useGated, oe = Ln.withGate, Ve = (e) => {
  const { apiUrl: t } = ye();
  return He(
    `${t(Te.OPERATIONS)}?${Sn(e)}`,
    nf,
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
    scales: _n
  },
  power: {
    key: "power",
    label: "Power Consumption",
    cut: (e) => e.powerW,
    nominal: (e) => e.powerW,
    scales: At
  },
  efficiency: {
    key: "efficiency",
    label: "Efficiency",
    cut: (e) => e.efficiencyWThs,
    nominal: (e) => e.efficiencyWThs,
    // One unit, whatever the size.
    scales: [{ unit: $.EFFICIENCY_W_PER_TH_S, factor: 1 }]
  }
}, Mr = [
  k.blue,
  k.green,
  k.purple,
  k.orange,
  k.red,
  k.yellow,
  k.SKY_BLUE,
  k.VIOLET,
  k.LIGHT_BLUE,
  k.grey
], E = {
  actual: k.METALLIC_BLUE,
  nominal: k.red,
  // Miner statuses, as MDK's chart colours name them (mining, sleeping).
  online: Je.mining,
  error: Je.error,
  offline: Je.offline,
  sleep: Je.sleeping,
  maintenance: Je.maintenance,
  // Power modes.
  low: k.yellow,
  normal: k.green,
  high: k.SKY_BLUE,
  // Money series, the same on every Financials page.
  // As the design draws them: revenue green, cost purple (production cost
  // green beside the orange BTC price), the network's hashprice blue.
  revenue: k.green,
  cost: k.purple,
  productionCost: k.green,
  network: k.blue,
  // Hash Balance's site revenue chart, in its own design: the site's hash
  // revenue red and hashprice purple, where the cost chart beside it draws the
  // same figures as revenue green and network blue.
  hashRevenue: k.red,
  hashprice: k.purple,
  subsidy: k.VIOLET,
  fees: k.SKY_BLUE,
  feePercent: k.red,
  feeRate: k.purple,
  price: k.orange,
  // Cost Summary's operations / energy split.
  energyCost: k.SKY_BLUE,
  operationsCost: k.VIOLET
}, Bn = (e) => Mr[e % Mr.length] ?? k.blue, G = "all", Lt = (e) => e.buckets.map((t) => fi(t.ts, e.range.granularity, e.range.timezone));
function yt(e, t, n = {}) {
  const r = n.model ?? G, o = n.title ?? t.label, s = n.withNominal ?? !0, i = e.buckets.map(
    (f) => r === G ? t.cut(f).site : t.cut(f).byModel[r] ?? null
  ), a = e.buckets.map((f) => {
    if (r === G) return t.nominal(f.nominal);
    const h = f.nominal.byModel[r];
    return h === void 0 ? null : t.nominal(h);
  }), u = Yr(s ? [...i, ...a] : i, t.scales), c = u.unit, l = [
    {
      label: o,
      values: u.values.slice(0, i.length),
      color: E.actual,
      type: "line"
    }
  ];
  return s && l.push({
    label: `Nominal ${o}`,
    values: u.values.slice(i.length),
    color: E.nominal,
    type: "line",
    dashed: !0
  }), {
    labels: Lt(e),
    unit: c,
    series: l,
    empty: e.buckets.length === 0
  };
}
function df(e, t, n, r = G) {
  const o = n === "model" ? e.models.map((c) => ({ id: c.id, label: c.displayName })) : e.units.filter((c) => r === G || c.id === r).map((c) => ({ id: c.id, label: c.name })), s = e.summary === null ? null : t.cut(e.summary), i = o.map((c) => s === null ? null : (n === "model" ? s.byModel[c.id] : s.byUnit[c.id]) ?? null), { unit: a, values: u } = Yr(i, t.scales);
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
function ff(e, t, n = G) {
  const r = e.summary;
  if (r === null) return null;
  if (n === G) return { actual: t.cut(r).site, nominal: t.nominal(r.nominal) };
  const o = r.nominal.byModel[n];
  return {
    actual: t.cut(r).byModel[n] ?? null,
    nominal: o === void 0 ? null : t.nominal(o)
  };
}
const hf = {
  online: "Online",
  error: "Error",
  offline: "Offline",
  sleep: "Sleep",
  maintenance: "Maintenance"
}, ls = (e, t = rs) => ({
  labels: Lt(e),
  // No unit over the axis; the tooltip still counts miners.
  valueUnit: "miners",
  series: t.map((n) => ({
    label: hf[n],
    values: e.buckets.map((r) => r.status[n]),
    color: E[n],
    stack: "status"
  })),
  empty: e.buckets.length === 0
}), pf = (e) => ({
  hashrate: yt(e, Ze.hashrate, { title: "Hashrate" }),
  power: yt(e, Ze.power, { title: "Power Consumption", withNominal: !1 }),
  efficiency: yt(e, Ze.efficiency, { title: "Site Efficiency" }),
  status: ls(e),
  empty: e.buckets.length === 0
}), mf = (e) => q(Ve(e), pf), gf = (e) => Q(e, 0), vf = (e) => e.empty, yf = () => {
  const e = re().site.timezone, t = Pe(Oe(), e, { preset: "30d" }), n = mf(t.query), r = D(n, vf), o = n.status === "ready" ? n.data : void 0;
  return /* @__PURE__ */ d(_e, { title: "Dashboard", actions: /* @__PURE__ */ d(Ee, { state: t, timezone: e }), children: /* @__PURE__ */ b("div", { className: "reporting-grid", children: [
    /* @__PURE__ */ d(N, { title: "Hashrate", state: r, expandable: !0, children: o === void 0 ? null : /* @__PURE__ */ d(Z, { height: 240, ...o.hashrate }) }),
    /* @__PURE__ */ d(N, { title: "Power Consumption", state: r, expandable: !0, children: o === void 0 ? null : /* @__PURE__ */ d(Z, { height: 240, ...o.power }) }),
    /* @__PURE__ */ d(N, { title: "Site Efficiency", state: r, expandable: !0, titleExtra: /* @__PURE__ */ d(ro, {}), children: o === void 0 ? null : /* @__PURE__ */ d(Z, { height: 240, ...o.efficiency }) }),
    /* @__PURE__ */ d(N, { title: "Miners Status", state: r, expandable: !0, children: o === void 0 ? null : /* @__PURE__ */ d(Z, { stacked: !0, formatValue: gf, ...o.status }) })
  ] }) });
}, Zr = (e) => Bs[e - 1]?.label ?? String(e), _f = [
  { key: "energyUsd", header: "Monthly Energy Cost", label: "energy" },
  { key: "operationsUsd", header: "Monthly Operations Cost", label: "operations" }
], pn = (e, t) => Number(ni(e, t).slice(0, 4)), bf = (e, t, n = Date.now()) => {
  const r = pn(n, t), o = r + 1, s = Math.min(e === null ? r : pn(e, t), r);
  return Array.from({ length: o - s + 1 }, (i, a) => o - a);
}, mn = (e) => e === null ? "" : xs(e, 2), gn = (e) => e.months.map((t) => ({
  month: t.month,
  energyUsd: mn(t.energyUsd),
  operationsUsd: mn(t.operationsUsd)
})), ue = (e) => {
  const t = e.trim().replace(/,/g, "");
  if (t === "") return null;
  const n = Number(t);
  return Number.isFinite(n) && n >= 0 ? n : void 0;
}, wf = (e) => {
  const t = ue(e);
  return t === void 0 ? e : mn(t);
}, ds = (e) => ue(e.energyUsd) !== void 0 && ue(e.operationsUsd) !== void 0;
function Sf(e, t, n) {
  const r = [];
  for (const o of n) {
    const s = ue(o.energyUsd), i = ue(o.operationsUsd);
    if (s === void 0 || i === void 0) return null;
    const a = t.months.find((u) => u.month === o.month);
    a !== void 0 && a.energyUsd === s && a.operationsUsd === i || r.push({ month: o.month, energyUsd: s, operationsUsd: i });
  }
  return r.length === 0 ? null : { year: e, months: r };
}
const kf = (e, t) => gn(e).some(
  (n, r) => ue(n.energyUsd) !== ue(t[r]?.energyUsd ?? "") || ue(n.operationsUsd) !== ue(t[r]?.operationsUsd ?? "") || t[r] !== void 0 && !ds(t[r])
), fs = (e, t) => `${e}?year=${t}`, Pf = (e) => {
  const { apiUrl: t } = ye();
  return He(fs(t(Te.COSTS), e), us);
}, zf = () => {
  const e = Ss(), { apiUrl: t } = ye(), [n, r] = L(!1), [o, s] = L(null);
  return { save: X(
    async (a) => {
      const u = t(Te.COSTS);
      r(!0), s(null);
      try {
        const c = await ri(u, (l) => us.parse(l), {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(a)
        });
        return e.setQueryData([ot, fs(u, a.year)], c), await e.invalidateQueries({ queryKey: [ot] }), !0;
      } catch (c) {
        return s(oi(c, u, { unreachableHint: jn })), !1;
      } finally {
        r(!1);
      }
    },
    [e, t]
  ), saving: n, error: o };
}, Ef = () => {
  const { site: e, history: t } = re(), n = Ie(
    () => bf(t.firstTs, e.timezone),
    [t.firstTs, e.timezone]
  ), [r, o] = L(() => pn(Date.now(), e.timezone)), s = Pf(r);
  return /* @__PURE__ */ b(_e, { title: "Cost Input", children: [
    /* @__PURE__ */ b("div", { className: "reporting-page__header", children: [
      /* @__PURE__ */ d(me, { variant: "body", children: "Monthly Costs" }),
      /* @__PURE__ */ b(Gr, { value: String(r), onValueChange: (i) => o(Number(i)), children: [
        /* @__PURE__ */ d(qr, { className: "reporting-period__granularity", children: /* @__PURE__ */ d(Xr, {}) }),
        /* @__PURE__ */ d(Qr, { children: n.map((i) => /* @__PURE__ */ d(tn, { value: String(i), children: i }, i)) })
      ] })
    ] }),
    s.status === "loading" ? /* @__PURE__ */ d(Nt, {}) : null,
    s.status === "error" ? /* @__PURE__ */ d(Tt, { title: "Could not load", error: s.message }) : null,
    s.status === "ready" ? (
      // A new draft for each year and each save.
      /* @__PURE__ */ d(Cf, { year: r, saved: s.data }, `${r}-${Of(s.data)}`)
    ) : null
  ] });
}, Of = (e) => e.months.reduce((t, n) => Math.max(t, n.updatedAt ?? 0), 0), Cf = ({ year: e, saved: t }) => {
  const [n, r] = L(() => gn(t)), { save: o, saving: s, error: i } = zf(), a = Ie(() => Sf(e, t, n), [e, t, n]), u = n.every(ds), c = Ie(() => {
    const f = (h, g, m) => r((y) => y.map((v) => v.month === h ? { ...v, [g]: m } : v));
    return [
      {
        id: "month",
        header: "Month",
        enableSorting: !1,
        cell: ({ row: h }) => Zr(h.original.month)
      },
      ..._f.map(({ key: h, header: g, label: m }) => ({
        id: h,
        header: g,
        enableSorting: !1,
        cell: ({ row: { original: y } }) => /* @__PURE__ */ d(
          Ws,
          {
            inputMode: "decimal",
            prefix: "$",
            wrapperClassName: "reporting-costs__input",
            "aria-label": `${Zr(y.month)} ${m} cost`,
            "aria-invalid": ue(y[h]) === void 0,
            value: y[h],
            placeholder: "Cost in USD",
            onChange: (v) => f(y.month, h, v.target.value),
            onBlur: () => f(y.month, h, wf(y[h]))
          }
        )
      }))
    ];
  }, []), l = kf(t, n);
  return /* @__PURE__ */ b(ge, { children: [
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
      u ? null : /* @__PURE__ */ d(me, { variant: "secondary", size: "xs", color: "error", className: "reporting-error", children: "Enter amounts as non-negative numbers, or leave them blank." }),
      i === null ? null : /* @__PURE__ */ d(me, { variant: "secondary", size: "xs", color: "error", className: "reporting-error", children: i }),
      l ? /* @__PURE__ */ d(De, { variant: "secondary", disabled: s, onClick: () => r(gn(t)), children: "Discard changes" }) : null,
      /* @__PURE__ */ d(
        De,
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
  const e = ti();
  return /* @__PURE__ */ d(De, { variant: "secondary", onClick: () => {
    e(`../${x.COST_INPUT}`);
  }, children: "Set Monthly Cost" });
}, $f = "var(--mdk-color-primary)", Tf = (e) => {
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
        ...o.accent === !0 ? { color: $f } : {},
        detail: Tf(o)
      },
      i
    ) : /* @__PURE__ */ d(
      Xe,
      {
        ...s,
        className: "reporting-tile--not-wired",
        detail: /* @__PURE__ */ d(Rt, { source: o.missing, size: "inline" })
      },
      i
    );
  }) });
}, Wn = 10, hs = ["USD", "BTC"], Hn = (e) => e === "USD" ? 2 : 8, Vn = (e, t) => t === null ? e : e.map((n) => n.needs === "costs" ? { ...n, missing: t } : n), H = (e, t, n) => {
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
}, ee = (e, t, n, r) => {
  const o = n.map(({ read: i, ...a }) => ({ ...a, values: e.buckets.map(i) })), s = {
    labels: Lt(e),
    unit: t,
    series: o,
    empty: o.every((i) => i.values.every((a) => a === null || a === 0))
  };
  return r !== void 0 && (s.rightUnit = r), s;
}, $t = (e, t, n = 1) => e === null || t === null || t === 0 ? null : e / t * n, Dr = (e) => e === null ? null : e / 1e3;
function Nf(e) {
  const t = e.summary, n = (r, o, s, i = !1) => ({
    name: r,
    needs: "costs",
    accent: i,
    value: le(o, $.USD_PER_MWH),
    subtitle: `${Ye(s)} in the period`
  });
  return {
    tiles: [
      n("All-in Cost", t?.allInCostUsdPerMWh ?? null, t?.allInCostUsd ?? null, !0),
      n("Energy Cost", t?.energyCostUsdPerMWh ?? null, t?.energyCostUsd ?? null),
      n("Operations Cost", t?.operationsCostUsdPerMWh ?? null, t?.operationsCostUsd ?? null)
    ],
    productionCost: ee(e, hi, [
      { label: "BTC Price", color: E.price, read: (r) => Dr(r.priceUsd) },
      {
        label: "Production Cost",
        color: E.productionCost,
        read: (r) => Dr(r.productionCostUsdPerBtc)
      }
    ]),
    allInCost: ee(e, $.USD_PER_MWH, [
      { label: "All-in Cost", color: E.cost, read: (r) => r.allInCostUsdPerMWh }
    ]),
    split: t === null || t.energyCostUsdPerMWh === null || t.operationsCostUsdPerMWh === null ? null : {
      slices: [
        {
          label: "Operations",
          value: t.operationsCostUsdPerMWh,
          color: E.operationsCost
        },
        { label: "Energy", value: t.energyCostUsdPerMWh, color: E.energyCost }
      ]
    }
  };
}
const Af = (e) => e === "USD" ? $.USD_PER_MWH : $.BTC_PER_MWH, Qt = (e, t) => t === "USD" ? { revenue: e.revenueUsdPerMWh, cost: e.allInCostUsdPerMWh } : {
  revenue: e.revenueSatsPerMWh === null ? null : e.revenueSatsPerMWh / It,
  cost: $t(e.allInCostUsdPerMWh, e.priceUsd)
};
function If(e, t, n, r = null) {
  const o = Af(t), s = e.summary, i = (c, l, f = !1) => ({
    name: c,
    value: le(l ?? null, $.USD_PER_MWH),
    ...f ? { needs: "costs" } : {}
  }), a = (c, l) => ({
    name: c,
    value: le(l == null ? null : l / Wt, $.POWER_MW, 2)
  }), u = [
    {
      label: "Revenue",
      color: E.revenue,
      read: (c) => Qt(c, t).revenue
    }
  ];
  return n && u.unshift({
    label: "All-In Cost",
    color: E.cost,
    read: (c) => Qt(c, t).cost
  }), {
    revenueTiles: [
      {
        name: "Bitcoin Revenue",
        value: bt(s?.btc ?? null, "BTC"),
        subtitle: "From pool payouts",
        ...r === null ? {} : { missing: r }
      }
    ],
    revenue: ee(e, o, [
      {
        label: "Site Energy Revenue",
        color: E.revenue,
        read: (c) => Qt(c, t).revenue
      }
    ]),
    revenueVsCost: ee(e, o, u),
    power: ee(e, $.POWER_MW, [
      {
        label: "Power Consumption",
        color: E.actual,
        type: "line",
        read: (c) => $t(c.powerW, Wt)
      },
      {
        label: "Nominal Power Consumption",
        color: E.nominal,
        type: "line",
        dashed: !0,
        read: (c) => $t(c.nominalPowerW, Wt)
      }
    ]),
    costTiles: [
      a("Avg Power Consumption", s?.powerW),
      i("Avg Energy Cost", s?.energyCostUsdPerMWh, !0),
      i("Avg All-In Cost", s?.allInCostUsdPerMWh, !0),
      a("Avg Nominal Power Consumption", s?.nominalPowerW),
      i("Avg Operations Cost", s?.operationsCostUsdPerMWh, !0),
      i("Avg Energy Revenue", s?.revenueUsdPerMWh)
    ]
  };
}
const Rf = 1e18, Fr = (e) => e === null ? null : e / It, jr = (e, t) => t === "USD" ? {
  revenue: e.hashRevenueUsdPerPhsDay,
  cost: e.hashCostUsdPerPhsDay,
  network: e.networkHashpriceUsdPerPhsDay
} : {
  revenue: Fr(e.hashRevenueSatsPerPhsDay),
  cost: Fr(e.hashCostSatsPerPhsDay),
  network: e.networkHashpriceBtcPerPhsDay
}, Uf = (e) => e === "USD" ? $.USD_PER_PH_S_DAY : $.BTC_PER_PH_S_DAY;
function Mf(e, t, n) {
  const r = Uf(t), o = Hn(t), s = e.summary === null ? null : jr(e.summary, t), i = (c, l) => ({
    name: c,
    value: le(l ?? null, r, o)
  }), a = (c) => (l) => jr(l, t)[c], u = [
    { label: "Hash Revenue", color: E.revenue, read: a("revenue") },
    { label: "Network Hashprice", color: E.network, read: a("network") }
  ];
  return n && u.unshift({ label: "Hash Cost", color: E.cost, read: a("cost") }), {
    revenueTiles: [
      i("Avg Hash Revenue", s?.revenue),
      i("Avg Network Hashprice", s?.network)
    ],
    costTiles: [
      { ...i("Avg Hash Cost", s?.cost), needs: "costs" },
      i("Avg Hash Revenue", s?.revenue),
      i("Avg Network Hashprice", s?.network)
    ],
    siteRevenue: ee(e, r, [
      { label: "Site Hash Revenue", color: E.hashRevenue, read: a("revenue") }
    ]),
    networkHashrate: ee(e, $.HASHRATE_EH_S, [
      {
        label: "Network Hashrate",
        color: E.price,
        type: "line",
        read: (c) => c.networkHashrateHs === null ? null : c.networkHashrateHs / Rf
      }
    ]),
    networkHashprice: ee(e, r, [
      { label: "Network Hashprice", color: E.hashprice, read: a("network") }
    ]),
    costRevenueNetwork: ee(e, r, u)
  };
}
const ps = [
  { value: "BTC", label: Gn.BTC },
  { value: "sats", label: Gn.sats },
  { value: "receipt", label: "USD at Receipt" },
  { value: "report", label: "USD at Report" }
], Zf = (e) => ps.some((t) => t.value === e), Df = (e) => Zf(e) && !eo(e), ht = (e, t, n, r, o, s, i) => ({
  name: e,
  caption: t,
  ...i === null ? {} : { missing: i },
  value: le(n, o, s),
  tag: "Net",
  subtitle: r === null ? "Gross: pool fee not reported" : `Gross ${le(r, o, s)}`
});
function Ff(e, t, n) {
  const r = e.summary, o = H(["pool"], t), s = H(["pool", "market"], t), i = r?.btc ?? null, a = i === null || e.latestPriceUsd === null ? null : i * e.latestPriceUsd, u = (h, g) => h == null ? le(null, "") : g(h), c = [
    {
      name: "Total Bitcoin",
      value: bt(i, n),
      accent: !0,
      // The same amount in the other unit, as the design shows it.
      ...i === null ? {} : { detail: bt(i, n === "BTC" ? "sats" : "BTC") },
      subtitle: "From pool payouts",
      ...o === null ? {} : { missing: o }
    },
    {
      name: "Revenue at Receipt Price",
      value: Ye(r?.revenueUsd ?? null),
      subtitle: `Effective ${Ye($t(r?.revenueUsd ?? null, i))}/BTC`,
      ...s === null ? {} : { missing: s }
    },
    {
      name: "Revenue at Report Price",
      value: Ye(a),
      subtitle: `Current ${Ye(e.latestPriceUsd)}/BTC`,
      ...s === null ? {} : { missing: s }
    }
  ], l = [
    ht(
      "Avg Mining Revenue per MWh",
      "At Prod. Date Price",
      r?.revenueUsdPerMWh ?? null,
      r?.grossRevenueUsdPerMWh ?? null,
      $.USD_PER_MWH,
      2,
      s
    ),
    ht(
      "Avg Hash Revenue",
      "At Prod. Date Price",
      r?.hashRevenueUsdPerPhsDay ?? null,
      r?.grossHashRevenueUsdPerPhsDay ?? null,
      $.USD_PER_PH_S_DAY,
      2,
      s
    ),
    ht(
      "Avg Mining Revenue per MWh",
      "In Bitcoin Terms",
      r?.revenueSatsPerMWh ?? null,
      r?.grossRevenueSatsPerMWh ?? null,
      $.SATS_PER_MWH,
      0,
      o
    ),
    ht(
      "Avg Hash Revenue",
      "In Bitcoin Terms",
      r?.hashRevenueSatsPerPhsDay ?? null,
      r?.grossHashRevenueSatsPerPhsDay ?? null,
      $.SATS_PER_PH_S_DAY,
      0,
      o
    ),
    {
      name: "Avg Power Consumption",
      value: u(r?.powerW, (h) => _t(tt(h, At)))
    },
    {
      name: "Avg Hashrate",
      value: u(r?.hashrateThs, (h) => _t(tt(h, _n)))
    },
    { name: "Mining Uptime", value: le(r?.uptimePercent ?? null, $.PERCENT, 1) },
    {
      name: "Hashrate Capacity Factor",
      value: le(r?.capacityFactorPercent ?? null, $.PERCENT, 1)
    }
  ], f = r === null || r.subsidyBtc === null || r.feesBtc === null ? null : {
    unit: n,
    slices: [
      { label: "Subsidy", value: r.subsidyBtc, color: E.subsidy },
      { label: "Fees", value: r.feesBtc, color: E.fees }
    ]
  };
  return { totals: c, metrics: l, split: f, empty: r === null || r.payouts === 0 };
}
const jf = {
  BTC: { unit: mt.BTC_LABEL, read: (e) => e.btc },
  sats: { unit: $.SATS, read: (e) => e.btc * It },
  receipt: { unit: mt.USD_LABEL, read: (e) => e.revenueUsd },
  report: {
    unit: mt.USD_LABEL,
    read: (e, t) => t === null ? null : e.btc * t
  }
}, Lf = (e) => e.split === null || e.split.slices.every((t) => t.value === 0);
function Bf(e, t, n) {
  const { unit: r, read: o } = jf[t];
  return ee(e, r, [
    { label: n, color: E.revenue, read: (s) => o(s, e.latestPriceUsd) }
  ]);
}
const xf = (e, t = "BTC") => {
  const n = (r) => r === null || t === "BTC" ? r : r * It;
  return ee(
    e,
    t === "BTC" ? mt.BTC_LABEL : $.SATS,
    [
      {
        label: "Subsidy",
        color: E.subsidy,
        stack: "split",
        read: (r) => n(r.subsidyBtc)
      },
      { label: "Fees", color: E.fees, stack: "split", read: (r) => n(r.feesBtc) },
      {
        label: "Fee %",
        color: E.feePercent,
        type: "line",
        axis: "right",
        read: (r) => r.feePercent
      }
    ],
    $.PERCENT
  );
}, Wf = (e) => ee(e, $.SATS_PER_VBYTE, [
  { label: "Average Fee Rate", color: E.feeRate, read: (t) => t.networkFeeRateSatsVb }
]), st = (e) => {
  const { apiUrl: t } = ye();
  return He(
    `${t(Te.FINANCIALS)}?${Sn(e)}`,
    af,
    {
      keepPrevious: !0
    }
  );
}, Hf = (e, t, n) => {
  const { site: r, sources: o } = re();
  return q(
    st(e),
    X(
      (s) => ({
        ...Ff(s, o, t),
        chart: Bf(s, n, r.name)
      }),
      [o, t, n, r.name]
    )
  );
}, Vf = (e, t) => q(
  st(e),
  X(
    (n) => ({
      chart: xf(n, t),
      feeRate: Wf(n),
      report: n
    }),
    [t]
  )
), Jf = (e) => q(
  st(e),
  X((t) => ({ ...Nf(t), report: t }), [])
), Kf = (e, t, n) => q(
  st(e),
  X(
    (r) => ({ ...Mf(r, t, n), report: r }),
    [t, n]
  )
), Yf = (e, t, n) => {
  const { sources: r } = re();
  return q(
    st(e),
    X(
      (o) => ({
        ...If(o, t, n, H(["pool"], r)),
        report: o
      }),
      [t, n, r]
    )
  );
}, Gf = (e) => e.productionCost.empty, qf = (e) => e.allInCost.empty, Xf = (e) => e.split === null || e.split.slices.every((t) => t.value === 0), Qf = () => {
  const { site: e, sources: t } = re(), n = Pe(Oe(), e.timezone, { preset: "12m" }), r = Jf(n.query), o = r.status === "ready" ? r.data : void 0, s = H(["costs"], t, o?.report), i = s === "costsPartial" ? null : s;
  return /* @__PURE__ */ b(
    _e,
    {
      title: "Cost Summary",
      headerAction: /* @__PURE__ */ d(xn, {}),
      actions: /* @__PURE__ */ d(Ee, { state: n, timezone: e.timezone }),
      children: [
        /* @__PURE__ */ d(
          N,
          {
            title: "Production Cost / Price",
            state: D(r, Gf, i),
            children: o === void 0 ? null : /* @__PURE__ */ d(Z, { showDataLabels: !0, ...o.productionCost })
          }
        ),
        /* @__PURE__ */ b("div", { className: "reporting-costs-row", children: [
          /* @__PURE__ */ d(
            N,
            {
              title: "Operations / Energy Cost",
              state: D(r, Xf, s),
              notWiredSize: "short",
              children: o?.split == null ? null : /* @__PURE__ */ d(
                wn,
                {
                  data: o.split.slices,
                  unit: $.USD_PER_MWH,
                  height: 200,
                  borderWidth: 6,
                  minSliceAngle: Wn,
                  legendPosition: "bottom",
                  formatValue: Vr
                }
              )
            }
          ),
          o === void 0 ? /* @__PURE__ */ d("div", {}) : /* @__PURE__ */ d(Ue, { columns: 1, tiles: Vn(o.tiles, s) }),
          /* @__PURE__ */ d(N, { title: "Avg All-in Cost", state: D(r, qf, i), children: o === void 0 ? null : /* @__PURE__ */ d(Z, { height: 220, ...o.allInCost }) })
        ] })
      ]
    }
  );
}, eh = [
  { value: "revenue", label: "Energy Revenue" },
  { value: "cost", label: "Energy Cost" }
], en = (e) => (t) => e(t).empty, th = () => {
  const { site: e, sources: t } = re(), n = Pe(Oe(), e.timezone, { preset: "12m" }), [r, o] = L("revenue"), [s, i] = L("USD"), a = H(["costs"], t), u = Yf(n.query, s, a === null), c = u.status === "ready" ? u.data : void 0, l = H(["pool", "market"], t), f = H(["costs"], t, c?.report), h = Hn(s), g = (v) => Q(v, h), m = /* @__PURE__ */ d(Fe, { options: hs, value: s, onChange: i }), y = /* @__PURE__ */ d(
    N,
    {
      title: "Power",
      state: D(
        u,
        en((v) => v.power)
      ),
      children: c === void 0 ? null : /* @__PURE__ */ d(Z, { ...c.power })
    }
  );
  return /* @__PURE__ */ b(
    _e,
    {
      title: "Energy Balance",
      headerAction: /* @__PURE__ */ d(xn, {}),
      actions: /* @__PURE__ */ d(Ee, { state: n, timezone: e.timezone }),
      children: [
        /* @__PURE__ */ d(
          Fe,
          {
            fullWidth: !0,
            options: eh,
            value: r,
            onChange: o,
            itemAriaLabel: (v) => `Show ${v}`
          }
        ),
        r === "revenue" ? /* @__PURE__ */ b(ge, { children: [
          c === void 0 ? null : /* @__PURE__ */ d(Ue, { tiles: c.revenueTiles }),
          /* @__PURE__ */ d(
            N,
            {
              title: "Site Energy Revenue",
              state: D(
                u,
                en((v) => v.revenue),
                l
              ),
              headerAction: m,
              children: c === void 0 ? null : /* @__PURE__ */ d(Z, { showDataLabels: !0, formatValue: g, ...c.revenue })
            }
          ),
          y
        ] }) : /* @__PURE__ */ b(ge, { children: [
          c === void 0 ? null : /* @__PURE__ */ d(Ue, { columns: 3, tiles: Vn(c.costTiles, f) }),
          /* @__PURE__ */ d(
            N,
            {
              title: "Site Revenue vs Cost",
              state: D(
                u,
                en((v) => v.revenueVsCost),
                l
              ),
              headerAction: m,
              children: c === void 0 ? null : /* @__PURE__ */ d(Z, { showDataLabels: !0, formatValue: g, ...c.revenueVsCost })
            }
          ),
          f === null ? null : /* @__PURE__ */ d(Rt, { source: f, size: "inline" }),
          y
        ] })
      ]
    }
  );
}, nh = [
  { value: "revenue", label: "Hash Revenue" },
  { value: "cost", label: "Hash Cost" }
], pt = (e) => (t) => e(t).empty, rh = () => {
  const { site: e, sources: t } = re(), n = Pe(Oe(), e.timezone, { preset: "12m" }), [r, o] = L("revenue"), [s, i] = L("USD"), a = H(["costs"], t), u = Kf(n.query, s, a === null), c = u.status === "ready" ? u.data : void 0, l = H(["pool", "market"], t), f = H(["market"], t), h = H(["costs"], t, c?.report), g = Hn(s), m = (v) => Q(v, g), y = /* @__PURE__ */ d(Fe, { options: hs, value: s, onChange: i });
  return /* @__PURE__ */ b(
    _e,
    {
      title: "Hash Balance",
      headerAction: /* @__PURE__ */ d(xn, {}),
      actions: /* @__PURE__ */ d(Ee, { state: n, timezone: e.timezone }),
      children: [
        /* @__PURE__ */ d(
          Fe,
          {
            fullWidth: !0,
            options: nh,
            value: r,
            onChange: o,
            itemAriaLabel: (v) => `Show ${v}`
          }
        ),
        r === "revenue" ? /* @__PURE__ */ b(ge, { children: [
          /* @__PURE__ */ d(
            N,
            {
              title: "Site Hash Revenue",
              state: D(
                u,
                pt((v) => v.siteRevenue),
                l
              ),
              headerAction: y,
              children: c === void 0 ? null : /* @__PURE__ */ d(Z, { showDataLabels: !0, formatValue: m, ...c.siteRevenue })
            }
          ),
          /* @__PURE__ */ b("div", { className: "reporting-hash-grid", children: [
            c === void 0 ? /* @__PURE__ */ d("div", {}) : /* @__PURE__ */ d(Ue, { columns: 2, tiles: c.revenueTiles, className: "reporting-hash-grid__tiles" }),
            /* @__PURE__ */ d(
              N,
              {
                title: "Network Hashrate",
                className: "reporting-hash-grid__hashrate",
                state: D(
                  u,
                  pt((v) => v.networkHashrate),
                  f
                ),
                children: c === void 0 ? null : /* @__PURE__ */ d(Z, { height: 200, ...c.networkHashrate })
              }
            ),
            /* @__PURE__ */ d(
              N,
              {
                title: "Bitcoin Network Hashprice",
                className: "reporting-hash-grid__hashprice",
                state: D(
                  u,
                  pt((v) => v.networkHashprice),
                  f
                ),
                children: c === void 0 ? null : /* @__PURE__ */ d(Z, { height: 340, formatValue: m, ...c.networkHashprice })
              }
            )
          ] })
        ] }) : /* @__PURE__ */ b(ge, { children: [
          c === void 0 ? null : /* @__PURE__ */ d(Ue, { tiles: Vn(c.costTiles, h) }),
          /* @__PURE__ */ d(
            N,
            {
              title: "Cost / Revenue / Network Hashprice",
              state: D(
                u,
                pt((v) => v.costRevenueNetwork),
                l
              ),
              headerAction: y,
              children: c === void 0 ? null : /* @__PURE__ */ d(Z, { formatValue: m, ...c.costRevenueNetwork })
            }
          ),
          h === null ? null : /* @__PURE__ */ d(Rt, { source: h, size: "inline" })
        ] })
      ]
    }
  );
}, oh = (e) => e.chart.empty, sh = () => {
  const { site: e, sources: t } = re(), n = Pe(Oe(), e.timezone, { preset: "12m" }), [r, o] = L("BTC"), [s, i] = L(null), a = s ?? r, u = (m) => {
    o(m), i(null);
  }, c = (m) => {
    eo(m) ? u(m) : Df(m) && i(m);
  }, l = Hf(n.query, r, a), f = l.status === "ready" ? l.data : void 0, h = H(["pool"], t), g = h ?? (f !== void 0 && !f.empty && f.split === null ? "split" : null);
  return /* @__PURE__ */ b(
    _e,
    {
      title: "Revenue Summary",
      actions: /* @__PURE__ */ d(Ee, { state: n, timezone: e.timezone, children: /* @__PURE__ */ d(to, { label: "Bitcoin Unit", value: r, onChange: u }) }),
      children: [
        f === void 0 ? null : /* @__PURE__ */ d(Ue, { columns: 3, tiles: f.totals }),
        /* @__PURE__ */ d(
          N,
          {
            title: "Mining Revenue",
            state: D(l, oh, h),
            headerAction: /* @__PURE__ */ d(
              Fe,
              {
                options: ps,
                value: a,
                onChange: c
              }
            ),
            children: f === void 0 ? null : /* @__PURE__ */ d(Z, { showDataLabels: !0, formatValue: ih(a), ...f.chart })
          }
        ),
        /* @__PURE__ */ b("div", { className: "reporting-split", children: [
          /* @__PURE__ */ d(N, { title: "Subsidy / Fees", state: D(l, Lf, g), children: f?.split == null ? null : (
            // Fees can be 0.5% of revenue: drawn at a minimum angle, with a
            // 1px gap rather than the devkit's 4px, as the border is drawn over each slice.
            /* @__PURE__ */ d(
              wn,
              {
                data: f.split.slices,
                borderWidth: 1,
                minSliceAngle: Wn,
                legendPosition: "bottom",
                formatValue: (m) => bt(m, f.split?.unit ?? r)
              }
            )
          ) }),
          f === void 0 ? null : /* @__PURE__ */ d(Ue, { columns: 2, tiles: f.metrics })
        ] })
      ]
    }
  );
}, ih = (e) => (t) => Q(t, e === Hs.BTC ? 2 : 0), ah = (e) => Q(e, 2), ch = (e) => e.chart.empty, uh = (e) => e.feeRate.empty, lh = () => {
  const { site: e, sources: t } = re(), n = Pe(Oe(), e.timezone, { preset: "12m" }), [r, o] = L("BTC"), s = Vf(n.query, r), i = s.status === "ready" ? s.data : void 0, a = H(["pool", "poolSplit"], t, i?.report);
  return /* @__PURE__ */ b(
    _e,
    {
      title: "Subsidy / Fee",
      actions: /* @__PURE__ */ d(Ee, { state: n, timezone: e.timezone, children: /* @__PURE__ */ d(to, { label: "Bitcoin Unit", value: r, onChange: o }) }),
      children: [
        /* @__PURE__ */ d(N, { title: "Subsidy / Fees", state: D(s, ch, a), children: i === void 0 ? null : /* @__PURE__ */ d(Z, { stacked: !0, ...i.chart }) }),
        /* @__PURE__ */ d(
          N,
          {
            title: "Average Fees in sats/vB",
            state: D(s, uh, H(["market"], t)),
            children: i === void 0 ? null : /* @__PURE__ */ d(Z, { showDataLabels: !0, formatValue: ah, ...i.feeRate })
          }
        )
      ]
    }
  );
}, dh = (e, t, n, r = G) => q(
  Ve(e),
  X(
    (o) => ({ chart: df(o, t, n, r) }),
    [t, n, r]
  )
), fh = (e, t, n = G) => q(
  Ve(e),
  X(
    (r) => {
      const o = r.models.find((i) => i.id === n)?.displayName, s = o === void 0 ? `Site ${t.label}` : `${o} ${t.label}`;
      return {
        chart: yt(r, t, { model: n, title: s }),
        summary: ff(r, t, n)
      };
    },
    [t, n]
  )
), hh = (e) => q(
  Ve(e),
  X((t) => ({ models: t.models, units: t.units }), [])
), Lr = ({
  label: e,
  value: t,
  onChange: n,
  options: r
}) => /* @__PURE__ */ d(Ks, { label: e, children: /* @__PURE__ */ b(Gr, { value: t, onValueChange: n, children: [
  /* @__PURE__ */ d(qr, { className: "reporting-filter", children: /* @__PURE__ */ d(Xr, {}) }),
  /* @__PURE__ */ b(Qr, { children: [
    /* @__PURE__ */ d(tn, { value: G, children: "All" }),
    r.map((o) => /* @__PURE__ */ d(tn, { value: o.value, children: o.label }, o.value))
  ] })
] }) }), ms = (e) => e.chart.empty, Jn = ({
  title: e,
  metric: t,
  titleExtra: n,
  siteViewExtra: r,
  extraTabs: o = []
}) => {
  const s = re().site.timezone, i = Oe(), a = Pe(i, s, { preset: "30d" }), [u, c] = i, l = u.get("view") ?? "site", f = X(
    (j) => c(
      (M) => {
        const z = new URLSearchParams(M);
        return z.set("view", j), z;
      },
      { replace: !0 }
    ),
    [c]
  ), [h, g] = L(G), [m, y] = L(G), v = hh(a.query), S = v.status === "ready" ? v.data.models : [], W = v.status === "ready" ? v.data.units : [], fe = o.find((j) => j.id === l);
  return /* @__PURE__ */ d(_e, { title: e, children: /* @__PURE__ */ b(Vs, { value: l, onValueChange: f, children: [
    /* @__PURE__ */ b(Js, { children: [
      /* @__PURE__ */ d(it, { value: "site", children: "Site View" }),
      /* @__PURE__ */ d(it, { value: "type", children: "Miner Type View" }),
      /* @__PURE__ */ d(it, { value: "unit", children: "Mining Unit View" }),
      o.map((j) => /* @__PURE__ */ d(it, { value: j.id, children: j.label }, j.id))
    ] }),
    /* @__PURE__ */ d(oo, { children: /* @__PURE__ */ b(
      Ee,
      {
        state: a,
        timezone: s,
        showGranularity: l !== "type" && l !== "unit",
        children: [
          l === "site" ? /* @__PURE__ */ d(
            Lr,
            {
              label: "Miner Type",
              value: h,
              onChange: g,
              options: S.map((j) => ({ value: j.id, label: j.displayName }))
            }
          ) : null,
          l === "unit" ? /* @__PURE__ */ d(
            Lr,
            {
              label: "Mining Unit",
              value: m,
              onChange: y,
              options: W.map((j) => ({ value: j.id, label: j.name }))
            }
          ) : null
        ]
      }
    ) }),
    /* @__PURE__ */ b(at, { value: "site", children: [
      /* @__PURE__ */ d(mh, { metric: t, query: a.query, model: h, titleExtra: n }),
      r?.(a)
    ] }),
    /* @__PURE__ */ d(at, { value: "type", children: /* @__PURE__ */ d(Br, { metric: t, query: a.query, by: "model", only: G }) }),
    /* @__PURE__ */ d(at, { value: "unit", children: /* @__PURE__ */ d(Br, { metric: t, query: a.query, by: "unit", only: m }) }),
    fe === void 0 ? null : /* @__PURE__ */ d(at, { value: fe.id, children: fe.render(a) })
  ] }) });
}, ph = (e, t) => {
  const n = t?.actual ?? null;
  if (n === null) return;
  const { value: r, unit: o } = tt(n, e.scales);
  return { label: `Average ${e.label}`, value: Q(r, 2), unit: o };
}, mh = ({
  metric: e,
  query: t,
  model: n,
  titleExtra: r
}) => {
  const o = fh(t, e, n);
  return /* @__PURE__ */ d(
    N,
    {
      title: `Site ${e.label}`,
      titleExtra: r,
      state: D(o, ms),
      highlightedValue: o.status === "ready" ? ph(e, o.data.summary) : void 0,
      children: o.status === "ready" ? /* @__PURE__ */ d(Z, { ...o.data.chart }) : null
    }
  );
}, gh = (e) => Q(e, 2), Br = ({
  metric: e,
  query: t,
  by: n,
  only: r
}) => {
  const o = dh(t, e, n, r), s = `${e.label} by ${n === "model" ? "Miner Type" : "Mining Unit"}`;
  return /* @__PURE__ */ d(N, { title: s, state: D(o, ms), children: o.status === "ready" ? /* @__PURE__ */ b(ge, { children: [
    /* @__PURE__ */ d(me, { variant: "secondary", color: "muted", children: "Average over the selected period." }),
    /* @__PURE__ */ d(Z, { showDataLabels: !0, formatValue: gh, ...o.data.chart })
  ] }) : null });
}, vh = () => /* @__PURE__ */ d(Jn, { title: "Efficiency", metric: Ze.efficiency, titleExtra: /* @__PURE__ */ d(ro, {}) });
function yh(e) {
  const t = Lt(e), n = e.meters.map((r, o) => ({
    label: r.label,
    values: e.buckets.map((s) => s.byMeter[r.id] ?? null),
    color: Bn(o),
    stack: "meters"
  }));
  return e.siteMeter !== null && n.push({
    label: e.siteMeter.label,
    values: e.buckets.map((r) => r.siteMeterMWh),
    color: E.nominal,
    stack: "site"
  }), {
    report: e,
    rows: e.buckets.map((r, o) => ({
      ts: r.ts,
      period: t[o] ?? "",
      site: r.siteMeterMWh,
      byMeter: r.byMeter
    })),
    chart: { labels: t, unit: li, series: n, empty: e.buckets.length === 0 }
  };
}
function _h(e) {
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
  return si(r, n);
}
const bh = (e) => {
  const { apiUrl: t } = ye(), n = He(
    `${t(Te.CONSUMPTION)}?${Sn(e)}`,
    of,
    {
      keepPrevious: !0
    }
  );
  return q(n, yh);
}, wh = (e, t) => {
  const { granularity: n, start: r } = t;
  return X(() => {
    if (e === void 0) return;
    const o = new Date(r).toISOString().slice(0, 10);
    ii(_h(e), `consumption-${n}-${o}.csv`, "text/csv");
  }, [e, n, r]);
}, xr = (e, t, n) => ({
  id: e,
  header: t,
  accessorFn: (r) => n(r) ?? null,
  cell: ({ row: r }) => Q(n(r.original), 3)
}), Sh = (e) => {
  if (e === void 0) return [];
  const { siteMeter: t, meters: n } = e.report, r = [
    { accessorKey: "period", header: "Period" }
  ];
  t !== null && r.push(xr("site", `${t.label} total`, (o) => o.site));
  for (const o of n) r.push(xr(o.id, o.label, (s) => s.byMeter[o.id]));
  return r;
}, kh = (e) => e.chart.empty, Ph = ({ period: e }) => {
  const t = bh(e.query), n = t.status === "ready" ? t.data : void 0, [r, o] = L({ pageIndex: 0, pageSize: 20 }), s = Ie(() => Sh(n), [n]), i = wh(n, e.query), a = D(t, kh);
  return /* @__PURE__ */ b(ge, { children: [
    /* @__PURE__ */ d(me, { variant: "secondary", color: "muted", children: "Energy per power meter, in MWh." }),
    /* @__PURE__ */ d(
      N,
      {
        title: "Energy per Meter",
        state: a,
        headerAction: /* @__PURE__ */ d(
          Ys,
          {
            formats: ["csv"],
            label: "Export CSV",
            disabled: n === void 0 || n.chart.empty,
            onExport: i
          }
        ),
        children: n === void 0 ? null : /* @__PURE__ */ d(Z, { ...n.chart })
      }
    ),
    /* @__PURE__ */ d(N, { title: "Consumption by Period", state: a, children: n === void 0 ? null : /* @__PURE__ */ d(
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
}, zh = ["all", "offline", "maintenance"], vn = {
  all: { label: "All Miners", total: "Total Miner Count", count: "total" },
  offline: {
    label: "Miners Offline",
    total: "Miners Offline",
    count: "offline",
    statuses: ["offline"]
  },
  maintenance: {
    label: "Miners in Maintenance",
    total: "Miners in Maintenance",
    count: "maintenance",
    statuses: ["maintenance"]
  }
}, Eh = (e, t) => {
  const n = e.models.map((r, o) => ({
    label: r.displayName,
    value: r[t],
    color: Bn(o)
  }));
  return {
    slices: n,
    total: n.reduce((r, o) => r + o.value, 0),
    empty: e.models.length === 0,
    ts: e.ts
  };
}, gs = () => {
  const { apiUrl: e } = ye();
  return He(e(Te.MINERS), ss);
}, Oh = (e) => q(
  gs(),
  X((t) => Eh(t, vn[e].count), [e])
), Ch = (e, t) => q(
  Ve(e),
  X((n) => ls(n, t), [t])
), vs = () => {
  const { apiUrl: e } = ye(), t = e(Te.MINERS);
  return ks({
    url: `${t}?refresh=true`,
    parse: (n) => ss.parse(n),
    queryKey: [ot, t],
    invalidate: [ot],
    unreachableHint: jn
  });
}, $h = ({ takenAt: e }) => {
  const { refresh: t, refreshing: n, error: r } = vs();
  return /* @__PURE__ */ b("div", { className: "reporting-snapshot-refresh", children: [
    r === null ? null : /* @__PURE__ */ b(me, { variant: "secondary", size: "xs", color: "error", children: [
      "Refresh failed: ",
      r
    ] }),
    /* @__PURE__ */ d(De, { variant: "secondary", size: "sm", onClick: t, loading: n, title: e, children: "Refresh" })
  ] });
}, Th = ({ ts: e, timezone: t }) => {
  const { refresh: n, refreshing: r, error: o } = vs(), s = typeof e == "number" ? `Last data updated at ${so(e, t)}, please click in Refresh to update the data.` : "No data yet, please click in Refresh to load it.";
  return /* @__PURE__ */ d(
    Gs,
    {
      className: "reporting-snapshot",
      type: "accent",
      role: "status",
      showIcon: !0,
      icon: /* @__PURE__ */ d(qs, {}),
      iconSize: 26,
      title: "Data Update Feed",
      description: /* @__PURE__ */ b(ge, { children: [
        s,
        o === null ? null : /* @__PURE__ */ b(me, { variant: "secondary", size: "xs", color: "error", children: [
          "Refresh failed: ",
          o
        ] })
      ] }),
      action: /* @__PURE__ */ d(De, { variant: "tertiary", onClick: n, loading: r, children: "Refresh" })
    }
  );
}, Ne = (e, t) => ({
  id: e,
  header: t,
  size: 104,
  accessorFn: (n) => n[e],
  // A count tinted in its status or power mode's colour, as in the design.
  cell: ({ row: n }) => /* @__PURE__ */ d(Xs, { className: "reporting-count", color: E[e], children: Q(n.original[e], 0) })
}), Nh = [
  {
    accessorKey: "displayName",
    header: "Miner Type",
    size: 260,
    cell: ({ row: e }) => /* @__PURE__ */ b("div", { className: "reporting-model", children: [
      /* @__PURE__ */ d("span", { children: e.original.displayName }),
      /* @__PURE__ */ b("span", { className: "reporting-model__meta", children: [
        Q(e.original.total, 0),
        " miners ·",
        " ",
        _t(tt(e.original.powerW, At))
      ] })
    ] })
  },
  Ne("offline", "Offline"),
  Ne("error", "Error"),
  Ne("sleep", "Sleep"),
  Ne("low", "Low"),
  Ne("normal", "Normal"),
  Ne("high", "High"),
  Ne("maintenance", "Maintenance")
], Ah = (e) => e.models.length === 0, Ih = ({ timezone: e }) => {
  const t = gs(), n = t.status === "ready" && typeof t.data.ts == "number" ? `Snapshot as of ${so(t.data.ts, e)}` : void 0;
  return /* @__PURE__ */ d(
    N,
    {
      title: "Power Mode by Miner Type",
      className: "reporting-power-modes",
      state: D(t, Ah),
      emptyMessage: "No miners in the latest snapshot.",
      headerAction: /* @__PURE__ */ d($h, { takenAt: n }),
      children: t.status === "ready" ? /* @__PURE__ */ d(
        bn,
        {
          data: t.data.models,
          columns: Nh,
          getRowId: (r) => r.id
        }
      ) : null
    }
  );
}, Rh = {
  id: "consumption",
  label: "Consumption",
  render: (e) => /* @__PURE__ */ d(Ph, { period: e })
}, Uh = () => {
  const e = re(), t = e.site.timezone, n = e.sources.meters ? [Rh] : [];
  return /* @__PURE__ */ d(
    Jn,
    {
      title: "Energy",
      metric: Ze.power,
      siteViewExtra: () => /* @__PURE__ */ d(Ih, { timezone: t }),
      extraTabs: n
    }
  );
}, Mh = () => /* @__PURE__ */ d(Jn, { title: "Hashrate", metric: Ze.hashrate }), yn = (e) => Q(e, 0), Zh = (e) => e.empty, Dh = () => {
  const e = re().site.timezone, t = Pe(Oe(), e, { preset: "30d" }), [n, r] = L("all"), o = vn[n], s = Oh(n), i = o.statuses ?? rs, a = Ch(t.query, i), u = s.status === "ready" ? s.data.ts : void 0;
  return /* @__PURE__ */ b(_e, { title: "Miners", actions: /* @__PURE__ */ d(Ee, { state: t, timezone: e }), children: [
    /* @__PURE__ */ d(Th, { ts: u, timezone: e }),
    /* @__PURE__ */ b("div", { className: "reporting-panel", children: [
      /* @__PURE__ */ d("div", { className: "reporting-panel__tabs", role: "group", "aria-label": "Miners shown", children: /* @__PURE__ */ d(
        Fe,
        {
          options: zh.map((c) => ({ value: c, label: vn[c].label })),
          value: n,
          onChange: r,
          itemAriaLabel: (c) => `Show ${c}`
        }
      ) }),
      /* @__PURE__ */ d(Fh, { view: s, total: o.total })
    ] }),
    /* @__PURE__ */ d(N, { title: "Miner Status", state: D(a, Zh), children: a.status === "ready" ? /* @__PURE__ */ d(Z, { stacked: !0, formatValue: yn, ...a.data }) : null })
  ] });
}, Fh = ({ view: e, total: t }) => {
  if (e.status === "loading") return /* @__PURE__ */ d(Nt, {});
  if (e.status === "error") return /* @__PURE__ */ d(Tt, { title: "Could not load", error: e.message });
  const n = e.data;
  return n.empty ? /* @__PURE__ */ d(wt, { message: "No miners in the latest snapshot." }) : n.total === 0 ? /* @__PURE__ */ d(wt, { message: "No miners in this state right now." }) : /* @__PURE__ */ b("div", { className: "reporting-types", children: [
    /* @__PURE__ */ b("div", { className: "reporting-types__total", children: [
      /* @__PURE__ */ d(me, { variant: "caption", color: "muted", children: t }),
      /* @__PURE__ */ d("span", { className: "reporting-types__count", children: yn(n.total) })
    ] }),
    /* @__PURE__ */ d(
      wn,
      {
        data: n.slices,
        borderWidth: 1,
        minSliceAngle: Wn,
        legendPosition: "left",
        formatValue: yn
      }
    )
  ] });
}, Wr = (e, t) => typeof e == "number" ? _t(tt(e, t)) : ze, jh = (e) => {
  const t = e.summary, n = t?.efficiencyWThs.site;
  return {
    hashrate: Wr(t?.hashrateThs.site, _n),
    power: Wr(t?.powerW.site, At),
    // A dash alone when missing, as hashrate and power show it
    efficiency: typeof n == "number" ? `${Q(n)} ${$.EFFICIENCY_W_PER_TH_S}` : ze
  };
}, Hr = { preset: "24h", granularity: ai("24h") }, Lh = () => {
  const e = Ps(), t = Ie(
    // A rolling preset never reads the timezone (only custom days and YTD do), and this
    // panel sits on Home, outside the site gate that knows the site's.
    () => ({ ...ci(Hr, "UTC", e), granularity: Hr.granularity }),
    [e]
  );
  return q(Ve(t), jh);
}, Bh = () => {
  const { name: e } = ye(), t = Lh();
  return t.status === "loading" ? /* @__PURE__ */ d(Nt, {}) : t.status === "error" ? /* @__PURE__ */ d(Tt, { title: "Could not load the site's figures", error: t.message }) : /* @__PURE__ */ b("div", { className: "reporting-home", children: [
    /* @__PURE__ */ b("div", { className: "reporting-tiles", children: [
      /* @__PURE__ */ d(Xe, { variant: "secondary", name: "Hashrate, 24h avg", value: t.data.hashrate }),
      /* @__PURE__ */ d(Xe, { variant: "secondary", name: "Power, 24h avg", value: t.data.power }),
      /* @__PURE__ */ d(
        Xe,
        {
          variant: "secondary",
          name: "Efficiency, 24h avg",
          value: t.data.efficiency
        }
      )
    ] }),
    /* @__PURE__ */ d(no, { className: "reporting-home__link", to: ui(e), children: "Open the reports" })
  ] });
}, K = {
  OPERATIONS: "Operations",
  FINANCIALS: "Financials"
}, xh = [
  { label: K.OPERATIONS, icon: Qs },
  { label: K.FINANCIALS, icon: ei }
], Wh = [
  {
    path: x.DASHBOARD,
    label: "Dashboard",
    section: K.OPERATIONS,
    component: oe(yf)
  },
  {
    path: x.HASHRATE,
    label: "Hashrate",
    section: K.OPERATIONS,
    component: oe(Mh)
  },
  {
    path: x.ENERGY,
    label: "Energy",
    section: K.OPERATIONS,
    component: oe(Uh)
  },
  {
    path: x.EFFICIENCY,
    label: "Efficiency",
    section: K.OPERATIONS,
    component: oe(vh)
  },
  {
    path: x.MINERS,
    label: "Miners",
    section: K.OPERATIONS,
    component: oe(Dh)
  },
  {
    path: x.REVENUE_SUMMARY,
    label: "Revenue Summary",
    section: K.FINANCIALS,
    component: oe(sh)
  },
  {
    path: x.COST_SUMMARY,
    label: "Cost Summary",
    section: K.FINANCIALS,
    component: oe(Qf)
  },
  {
    path: x.SUBSIDY_FEE,
    label: "Subsidy / Fee",
    section: K.FINANCIALS,
    component: oe(lh)
  },
  {
    path: x.HASH_BALANCE,
    label: "Hash Balance",
    section: K.FINANCIALS,
    component: oe(rh)
  },
  {
    path: x.ENERGY_BALANCE,
    label: "Energy Balance",
    section: K.FINANCIALS,
    component: oe(th)
  },
  {
    path: x.COST_INPUT,
    label: "Cost Input",
    section: K.FINANCIALS,
    component: oe(Ef)
  }
], qh = zs({
  // Must equal `id` in mdk-app.yaml: the dashboard refuses a mismatch.
  id: "io.tether.reporting-tool-lite",
  displayName: "Reporting Tool Lite",
  routes: Wh,
  sections: xh,
  panels: [
    {
      id: "site-24h",
      slot: Es.HOME,
      title: "Reporting Tool Lite — last 24 hours",
      component: Bh
    }
  ]
});
export {
  qh as default
};
