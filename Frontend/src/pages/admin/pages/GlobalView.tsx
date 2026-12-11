
import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

import {
  Users, Building2, Store, Car, IndianRupee, Package,
  ShieldCheck, FileCheck, TrendingUp, TrendingDown,
  MapPin, ArrowRight, Activity, AlertCircle, Bell,
  RefreshCw, Star, Tag, Megaphone, Layers,
  Search, X, ExternalLink, ChevronRight,
  BarChart3, PieChartIcon, ArrowUpRight,
  User, Truck, Home,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from "recharts";

// ─── Design Tokens ───────────────────────────────────────────
const PALETTE = {
  indigo:  { light: "#eef2ff", mid: "#6366f1", text: "#4338ca", glow: "rgba(99,102,241,0.15)"  },
  emerald: { light: "#ecfdf5", mid: "#10b981", text: "#065f46", glow: "rgba(16,185,129,0.15)"  },
  amber:   { light: "#fffbeb", mid: "#f59e0b", text: "#92400e", glow: "rgba(245,158,11,0.15)"  },
  sky:     { light: "#f0f9ff", mid: "#0ea5e9", text: "#0c4a6e", glow: "rgba(14,165,233,0.15)"  },
  violet:  { light: "#fdf4ff", mid: "#a855f7", text: "#6b21a8", glow: "rgba(168,85,247,0.15)"  },
  rose:    { light: "#fff1f2", mid: "#f43f5e", text: "#9f1239", glow: "rgba(244,63,94,0.15)"   },
  teal:    { light: "#f0fdfa", mid: "#14b8a6", text: "#134e4a", glow: "rgba(20,184,166,0.15)"  },
  orange:  { light: "#fff7ed", mid: "#f97316", text: "#9a3412", glow: "rgba(249,115,22,0.15)"  },
};

const STATUS_HEX = {
  live: "#10b981", sold: "#6366f1", pending: "#f59e0b",
  approved: "#0ea5e9", rejected: "#f43f5e",
};

const SELLER_META = {
  franchise:  { icon: Building2, color: "violet", label: "Franchise Listings",  nav: "/admin/franchises" },
  dealer:     { icon: Truck,     color: "sky",    label: "Dealer Listings",     nav: "/admin/dealers"    },
  individual: { icon: User,      color: "amber",  label: "Individual Listings", nav: "/admin/listings"   },
  unknown:    { icon: Home,      color: "indigo", label: "Other Listings",      nav: "/admin/listings"   },
};

// ─── Helpers ─────────────────────────────────────────────────
const fmtMoney = (n = 0) => {
  if (!n) return "₹0";
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)}Cr`;
  if (n >= 100000)   return `₹${(n / 100000).toFixed(2)}L`;
  if (n >= 1000)     return `₹${(n / 1000).toFixed(1)}K`;
  return `₹${n.toLocaleString()}`;
};
const timeAgo = (d) => {
  if (!d) return "—";
  const s = Math.floor((Date.now() - new Date(d)) / 1000);
  if (s > 86400) return `${Math.floor(s / 86400)}d ago`;
  if (s > 3600)  return `${Math.floor(s / 3600)}h ago`;
  if (s > 60)    return `${Math.floor(s / 60)}m ago`;
  return "just now";
};

// stagger animation helper
const sl = (i = 0, base = 0.04) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.38, delay: i * base, ease: [0.23, 1, 0.32, 1] },
});

// ─── Chart Tooltip ───────────────────────────────────────────
function ChartTip({ active, payload, label, prefix = "" }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs shadow-2xl border border-white/10 backdrop-blur">
      <p className="font-semibold text-slate-300 mb-2">{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2.5 mb-0.5">
          <span className="h-2 w-2 rounded-full shrink-0" style={{ background: p.color || p.fill }} />
          <span className="text-slate-400">{p.name}</span>
          <span className="font-bold text-white ml-auto pl-4">
            {prefix}{typeof p.value === "number" ? p.value.toLocaleString() : p.value}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Status Badge ─────────────────────────────────────────────
function SBadge({ status }) {
  const map = {
    live:     "bg-emerald-50 text-emerald-700 ring-emerald-200",
    sold:     "bg-indigo-50  text-indigo-700  ring-indigo-200",
    pending:  "bg-amber-50   text-amber-700   ring-amber-200",
    approved: "bg-sky-50     text-sky-700     ring-sky-200",
    rejected: "bg-red-50     text-red-700     ring-red-200",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ring-1 ${map[status?.toLowerCase()] || "bg-gray-50 text-gray-600 ring-gray-200"}`}>
      <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ background: STATUS_HEX[status?.toLowerCase()] || "#94a3b8" }} />
      {status}
    </span>
  );
}

// ─── Trend Pill ──────────────────────────────────────────────
function TrendPill({ trend, trendUp }) {
  if (!trend) return null;
  const Icon = trendUp ? TrendingUp : TrendingDown;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${trendUp ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"}`}>
      <Icon size={9} strokeWidth={3} /> {trend}
    </span>
  );
}

// ─── Chart Tab Toggle ─────────────────────────────────────────
function TabBar({ tabs, active, onChange, size = "sm" }) {
  return (
    <div className="flex gap-0.5 rounded-xl bg-slate-100/80 p-1">
      {tabs.map(([key, label]) => (
        <button key={key} onClick={() => onChange(key)}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200
            ${active === key ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
          {label}
        </button>
      ))}
    </div>
  );
}

// ════════════════════════════════════════════════════════════
//  KPI STAT CARD  — gradient accent, no plain box feel
// ════════════════════════════════════════════════════════════
function KpiCard({ icon: Icon, title, value, sub, trend, trendUp, color = "indigo", delay = 0, onClick, accentBar }) {
  const p = PALETTE[color] || PALETTE.indigo;
  return (
    <motion.div {...sl(delay)}
      onClick={onClick}
      whileHover={onClick ? { y: -3, scale: 1.01 } : {}}
      whileTap={onClick ? { scale: 0.98 } : {}}
      className={`relative overflow-hidden rounded-2xl bg-white p-5 shadow-sm
        transition-shadow duration-200 hover:shadow-md
        ${onClick ? "cursor-pointer" : ""}
      `}
      style={{ boxShadow: `0 1px 3px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04)` }}
    >
      {/* Subtle gradient blob background */}
      <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full opacity-60 blur-xl pointer-events-none"
        style={{ background: p.glow }} />

      {/* Top row */}
      <div className="relative flex items-start justify-between mb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl"
          style={{ background: p.light, color: p.mid }}>
          <Icon size={18} strokeWidth={2} />
        </div>
        <TrendPill trend={trend} trendUp={trendUp} />
      </div>

      {/* Value */}
      <p className="relative text-2xl font-black text-slate-900 tracking-tight leading-none">{value}</p>
      <p className="relative mt-1.5 text-[12px] font-semibold text-slate-500">{title}</p>
      {sub && <p className="relative mt-0.5 text-[11px] text-slate-400">{sub}</p>}

      {/* Navigate arrow */}
      {onClick && (
        <div className="absolute bottom-4 right-4 flex h-6 w-6 items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: p.light, color: p.mid }}>
          <ChevronRight size={13} />
        </div>
      )}

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl"
        style={{ background: `linear-gradient(90deg, ${p.mid}80, transparent)` }} />
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════
//  SELLER DRILL-DOWN MODAL
// ════════════════════════════════════════════════════════════
function SellerModal({ type, count, onClose, onNavigate }) {
  const meta = SELLER_META[type] || SELLER_META.unknown;
  const p    = PALETTE[meta.color] || PALETTE.indigo;
  const Icon = meta.icon;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
        style={{ background: "rgba(15,23,42,0.55)", backdropFilter: "blur(4px)" }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          onClick={e => e.stopPropagation()}
          className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl"
                style={{ background: p.light, color: p.mid }}>
                <Icon size={22} />
              </div>
              <div>
                <p className="font-black text-slate-900 text-base capitalize">{type}</p>
                <p className="text-xs text-slate-400">Seller Type</p>
              </div>
            </div>
            <button onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200 transition">
              <X size={15} />
            </button>
          </div>

          {/* Stats */}
          <div className="rounded-2xl p-4 mb-5" style={{ background: p.light }}>
            <p className="text-4xl font-black" style={{ color: p.mid }}>{count}</p>
            <p className="text-sm font-semibold mt-1" style={{ color: p.text }}>Total {meta.label}</p>
            <p className="text-xs mt-0.5 opacity-70" style={{ color: p.text }}>
              Listed on platform by {type} sellers
            </p>
          </div>

          {/* Info breakdown */}
          <div className="space-y-2.5 mb-5">
            {[
              { label: "View All Listings",     desc: `Filter by ${type} seller type`, nav: `/admin/listings?sellerType=${type}` },
              { label: `Manage ${type === "franchise" ? "Franchises" : type === "dealer" ? "Dealers" : "Users"}`,
                desc: "Go to management page", nav: meta.nav },
            ].map(item => (
              <button key={item.label}
                onClick={() => { onClose(); onNavigate(item.nav); }}
                className="flex items-center justify-between w-full rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-3 text-left hover:bg-slate-100 transition group">
                <div>
                  <p className="text-[13px] font-semibold text-slate-800">{item.label}</p>
                  <p className="text-[11px] text-slate-400">{item.desc}</p>
                </div>
                <ArrowRight size={14} className="text-slate-400 group-hover:translate-x-1 transition-transform shrink-0" />
              </button>
            ))}
          </div>

          <button onClick={onClose}
            className="w-full rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-500 hover:bg-slate-50 transition">
            Close
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ════════════════════════════════════════════════════════════
//  SELLER BREAKDOWN SECTION
// ════════════════════════════════════════════════════════════
function SellerBreakdown({ sellerBreakdown, onNavigate }) {
  const [activeModal, setActiveModal] = useState(null);
  if (!sellerBreakdown || !Object.keys(sellerBreakdown).length) return null;

  const total = Object.values(sellerBreakdown).reduce((a, b) => a + b, 0);

  return (
    <>
      <motion.div {...sl(2)} className="mb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Listings by Seller Type</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Object.entries(sellerBreakdown).map(([type, count], i) => {
            const meta = SELLER_META[type] || SELLER_META.unknown;
            const p    = PALETTE[meta.color] || PALETTE.indigo;
            const Icon = meta.icon;
            const pct  = total > 0 ? Math.round((count / total) * 100) : 0;
            return (
              <motion.button
                key={type}
                {...sl(i, 0.07)}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveModal({ type, count })}
                className="relative overflow-hidden rounded-2xl text-left p-4 transition-shadow hover:shadow-md"
                style={{ background: p.light, boxShadow: `0 1px 3px ${p.glow}` }}
              >
                <Icon size={18} style={{ color: p.mid }} className="mb-3" />
                <p className="text-2xl font-black" style={{ color: p.mid }}>{count}</p>
                <p className="text-[11px] font-semibold capitalize mt-0.5" style={{ color: p.text }}>{type}</p>
                <p className="text-[10px] opacity-60 mt-0.5" style={{ color: p.text }}>{pct}% of total</p>
                {/* percentage bar at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl bg-white/40">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.9, delay: 0.3 + i * 0.1, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ background: p.mid }}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Modal */}
      {activeModal && (
        <SellerModal
          type={activeModal.type}
          count={activeModal.count}
          onClose={() => setActiveModal(null)}
          onNavigate={onNavigate}
        />
      )}
    </>
  );
}

// ════════════════════════════════════════════════════════════
//  CHARTS SECTION
// ═════════════c═══════════════════════════════════════════════
function ChartsSection({ charts, stats }) {
  const [chartView, setChartView]   = useState("revenue");
  const [dateRange, setDateRange]   = useState("year");
  const PIE_COLORS = ["#10b981","#6366f1","#f59e0b","#f43f5e","#0ea5e9"];

  const RANGES = { year: [0,12], "6m": [6,12], q1: [0,3], q2: [3,6], q3: [6,9], q4: [9,12] };
  const [s, e] = RANGES[dateRange] || [0,12];

  const revenueData = useMemo(() => charts.monthlyRevenue?.slice(s, e) || [], [charts, s, e]);
  const usersData   = useMemo(() => charts.monthlyUsers?.slice(s, e)   || [], [charts, s, e]);
  const soldData    = useMemo(() => charts.monthlyRevenue?.slice(s, e) || [], [charts, s, e]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
      {/* ── Main Chart ── */}
      <motion.div {...sl(3)} className="lg:col-span-2 rounded-2xl bg-white p-5 shadow-sm"
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04)" }}>
        <div className="flex flex-wrap gap-3 items-center justify-between mb-5">
          <TabBar
            tabs={[["revenue","Revenue"],["users","New Users"],["sold","Cars Sold"]]}
            active={chartView}
            onChange={setChartView}
          />
          <TabBar
            tabs={[["year","Year"],["6m","6M"],["q1","Q1"],["q2","Q2"],["q3","Q3"],["q4","Q4"]]}
            active={dateRange}
            onChange={setDateRange}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={`${chartView}-${dateRange}`}
            initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}>
            <ResponsiveContainer width="100%" height={200}>
              {chartView === "revenue" ? (
                <AreaChart data={revenueData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false}
                    tickFormatter={v => v >= 100000 ? `₹${(v/100000).toFixed(0)}L` : v > 0 ? `₹${v}` : "0"} />
                  <Tooltip content={<ChartTip prefix="₹" />} />
                  <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#6366f1"
                    fill="url(#gRev)" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: "#6366f1" }} />
                </AreaChart>
              ) : chartView === "users" ? (
                <AreaChart data={usersData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gUsr" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#10b981" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip content={<ChartTip />} />
                  <Area type="monotone" dataKey="count" name="Users" stroke="#10b981"
                    fill="url(#gUsr)" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: "#10b981" }} />
                </AreaChart>
              ) : (
                <BarChart data={soldData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip content={<ChartTip />} />
                  <Bar dataKey="sold" name="Cars Sold" fill="#6366f1" radius={[5,5,0,0]} maxBarSize={44} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </motion.div>
        </AnimatePresence>

        {/* Revenue summary strip */}
        <div className="mt-4 flex flex-wrap gap-5 border-t border-slate-100 pt-4">
          {[
            ["All-Time Revenue", fmtMoney(stats.totalRevenue?.value)],
            ["This Month",       fmtMoney(stats.totalRevenue?.currentMonth)],
            ["Last Month",       fmtMoney(stats.totalRevenue?.lastMonth)],
          ].map(([label, val]) => (
            <div key={label}>
              <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">{label}</p>
              <p className="text-sm font-bold text-slate-800">{val}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Pie Chart ── */}
      <motion.div {...sl(4)} className="rounded-2xl bg-white p-5 shadow-sm"
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04)" }}>
        <div className="flex items-center gap-2 mb-4">
          <PieChartIcon size={15} className="text-slate-400" />
          <p className="font-bold text-[14px] text-slate-800">Listing Status</p>
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <PieChart>
            <Pie data={(charts.carStatusPie || []).filter(d => d.count > 0)}
              cx="50%" cy="50%" innerRadius={44} outerRadius={70}
              dataKey="count" nameKey="status" paddingAngle={3}>
              {(charts.carStatusPie || []).map((entry, i) => (
                <Cell key={entry.status} fill={STATUS_HEX[entry.status] || PIE_COLORS[i]} />
              ))}
            </Pie>
            <Tooltip formatter={(v, n) => [v, n]} />
          </PieChart>
        </ResponsiveContainer>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2 mt-3">
          {(charts.carStatusPie || []).filter(d => d.count > 0).map(entry => (
            <div key={entry.status} className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full shrink-0"
                style={{ background: STATUS_HEX[entry.status] || "#94a3b8" }} />
              <span className="text-[11px] text-slate-500 capitalize">{entry.status}</span>
              <span className="ml-auto text-[11px] font-bold text-slate-800">{entry.count}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
//  WEEKLY BAR
// ════════════════════════════════════════════════════════════
function WeeklyBar({ weeklyUsers }) {
  return (
    <motion.div {...sl(5)} className="rounded-2xl bg-white p-5 shadow-sm mb-5"
      style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04)" }}>
      <div className="flex items-center gap-2 mb-4">
        <Activity size={14} className="text-slate-400" />
        <p className="font-bold text-[14px] text-slate-800">Weekly Registrations</p>
        <span className="ml-auto text-[11px] text-slate-400">Last 7 days</span>
      </div>
      <ResponsiveContainer width="100%" height={85}>
        <BarChart data={weeklyUsers || []} barCategoryGap="35%" margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
          <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
          <Tooltip content={<ChartTip />} />
          <Bar dataKey="count" name="Users" radius={[5,5,0,0]} maxBarSize={36}>
            {(weeklyUsers || []).map((_, i) => (
              <Cell key={i} fill={`hsl(${240 + i * 8}, 70%, ${62 - i * 2}%)`} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════
//  GEO DISTRIBUTION
// ════════════════════════════════════════════════════════════
function GeoCard({ geo }) {
  if (!geo?.length) return null;
  const max = Math.max(...geo.map(g => g.count), 1);
  return (
    <motion.div {...sl(7)} className="rounded-2xl bg-white p-5 shadow-sm"
      style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04)" }}>
      <div className="flex items-center gap-2 mb-4">
        <MapPin size={14} className="text-slate-400" />
        <p className="font-bold text-[14px] text-slate-800">City Distribution</p>
      </div>
      <div className="space-y-3">
        {geo.map((item, i) => (
          <motion.div key={item.city}
            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.06 }}
            className="flex items-center gap-3">
            <p className="w-16 shrink-0 text-[11px] font-semibold text-slate-600 truncate">{item.city || "—"}</p>
            <div className="flex-1 rounded-full bg-slate-100 h-1.5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(item.count / max) * 100}%` }}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.06, ease: "easeOut" }}
                className="h-full rounded-full bg-indigo-400"
              />
            </div>
            <span className="w-5 text-right text-[11px] font-bold text-slate-700">{item.count}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════
//  TOP FRANCHISES
// ════════════════════════════════════════════════════════════
function TopFranchisesCard({ franchises, onNavigate }) {
  if (!franchises?.length) return null;
  return (
    <motion.div {...sl(8)} className="rounded-2xl bg-white p-5 shadow-sm"
      style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04)" }}>
      <div className="flex items-center gap-2 mb-4">
        <Star size={14} className="text-amber-500" />
        <p className="font-bold text-[14px] text-slate-800">Top Franchises</p>
        <button onClick={() => onNavigate("/admin/franchises")}
          className="ml-auto text-[11px] text-indigo-500 hover:text-indigo-700 font-semibold flex items-center gap-1 transition">
          View all <ChevronRight size={11} />
        </button>
      </div>
      <div className="space-y-2">
        {franchises.map((f, i) => (
          <motion.button key={i}
            initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.07 }}
            onClick={() => onNavigate("/admin/franchises")}
            className="flex w-full items-center justify-between rounded-xl bg-slate-50 px-3.5 py-3 hover:bg-slate-100 transition text-left group">
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[11px] font-black text-indigo-600">
                {i + 1}
              </span>
              <div className="min-w-0">
                <p className="text-[12px] font-semibold text-slate-800 truncate">{f.franchiseName || "—"}</p>
                <p className="text-[10px] text-slate-400">{f.soldCount} sold · {fmtMoney(f.revenue || 0)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <div className="text-right">
                <p className="text-[13px] font-bold text-indigo-600">{f.listingCount}</p>
                <p className="text-[10px] text-slate-400">listings</p>
              </div>
              <ChevronRight size={12} className="text-slate-300 group-hover:text-slate-500 transition" />
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════
//  RECENT ACTIVITY — with search + status filter
// ════════════════════════════════════════════════════════════
function RecentActivity({ recent, onNavigate }) {
  const [tab, setTab]             = useState("cars");
  const [search, setSearch]       = useState("");
  const [statusFilter, setStatus] = useState("all");

  const cars  = recent?.cars  || [];
  const users = recent?.users || [];

  const filteredCars = useMemo(() => cars.filter(c => {
    const name = `${c.brand?.name} ${c.model?.name}`.toLowerCase();
    return (!search || name.includes(search.toLowerCase())) &&
           (statusFilter === "all" || c.status === statusFilter);
  }), [cars, search, statusFilter]);

  const filteredUsers = useMemo(() => users.filter(u =>
    !search || u.fullName?.toLowerCase().includes(search.toLowerCase())
  ), [users, search]);

  const ROLE_STYLE = {
    user:       { bg: "#eff6ff", fg: "#3b82f6", label: "User"      },
    dealer:     { bg: "#fff7ed", fg: "#f97316", label: "Dealer"    },
    franchise:  { bg: "#fdf4ff", fg: "#a855f7", label: "Franchise" },
    admin:      { bg: "#f0fdf4", fg: "#22c55e", label: "Admin"     },
    inspection: { bg: "#fefce8", fg: "#eab308", label: "Inspector" },
  };

  return (
    <motion.div {...sl(6)} className="rounded-2xl bg-white shadow-sm overflow-hidden"
      style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04)" }}>

      {/* Header */}
      <div className="flex flex-wrap items-center gap-3 px-5 pt-4 pb-3.5 border-b border-slate-100">
        <TabBar
          tabs={[["cars",`Cars (${cars.length})`],["users",`Users (${users.length})`]]}
          active={tab}
          onChange={v => { setTab(v); setSearch(""); setStatus("all"); }}
        />
        <div className="flex items-center gap-2 ml-auto flex-wrap">
          {/* Search */}
          <div className="relative">
            <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder={tab === "cars" ? "Search vehicle..." : "Search name..."}
              className="rounded-xl border border-slate-200 bg-slate-50 pl-7 pr-3 py-1.5 text-xs text-slate-700 outline-none focus:ring-2 focus:ring-indigo-200 w-36 transition placeholder:text-slate-400" />
          </div>
          {/* Status filter — only for cars tab */}
          {tab === "cars" && (
            <select value={statusFilter} onChange={e => setStatus(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 outline-none focus:ring-2 focus:ring-indigo-200 appearance-none cursor-pointer">
              <option value="all">All Status</option>
              {["live","sold","pending","approved","rejected"].map(s => (
                <option key={s} value={s} className="capitalize">{s}</option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <AnimatePresence mode="wait">
          {tab === "cars" ? (
            <motion.table key="cars" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }} className="w-full text-sm">
              <thead>
                <tr className="text-left bg-slate-50/60">
                  <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Vehicle</th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 hidden sm:table-cell">Type</th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Status</th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right">Price</th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right hidden md:table-cell">Listed</th>
                </tr>
              </thead>
              <tbody>
                {filteredCars.length === 0 ? (
                  <tr><td colSpan={5} className="px-5 py-10 text-center text-sm text-slate-400">No results found</td></tr>
                ) : filteredCars.map((car, i) => (
                  <motion.tr key={car._id}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                    onClick={() => onNavigate(`/admin/listings`)}
                    className="border-t border-slate-50 hover:bg-indigo-50/30 transition-colors cursor-pointer group">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-slate-800 text-[13px]">{car.brand?.name} {car.model?.name}</p>
                      <p className="text-[11px] text-slate-400">{car.year}{car.kmDriven ? ` · ${(car.kmDriven).toLocaleString()} km` : ""}</p>
                    </td>
                    <td className="px-4 py-3.5 hidden sm:table-cell">
                      <span className="text-[11px] font-medium text-slate-500 capitalize">{car.sellerType || "—"}</span>
                    </td>
                    <td className="px-4 py-3.5"><SBadge status={car.status} /></td>
                    <td className="px-4 py-3.5 text-right font-bold text-slate-800 text-[13px]">
                      {fmtMoney(car.soldPrice || car.expectedPrice || 0)}
                    </td>
                    <td className="px-4 py-3.5 text-right text-[11px] text-slate-400 hidden md:table-cell">
                      {timeAgo(car.createdAt)}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </motion.table>
          ) : (
            <motion.table key="users" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }} className="w-full text-sm">
              <thead>
                <tr className="text-left bg-slate-50/60">
                  <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">User</th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Role</th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right hidden sm:table-cell">Joined</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr><td colSpan={3} className="px-5 py-10 text-center text-sm text-slate-400">No results found</td></tr>
                ) : filteredUsers.map((user, i) => {
                  const rs = ROLE_STYLE[user.role] || ROLE_STYLE.user;
                  return (
                    <motion.tr key={user._id}
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                      onClick={() => onNavigate(`/admin/users`)}
                      className="border-t border-slate-50 hover:bg-indigo-50/30 transition-colors cursor-pointer">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-black"
                            style={{ background: rs.bg, color: rs.fg }}>
                            {user.fullName?.[0]?.toUpperCase() || "?"}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-800 text-[13px]">{user.fullName}</p>
                            <p className="text-[11px] text-slate-400">{user.email || "—"}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize"
                          style={{ background: rs.bg, color: rs.fg }}>
                          {rs.label}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right text-[11px] text-slate-400 hidden sm:table-cell">
                        {timeAgo(user.createdAt)}
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </motion.table>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════
//  PENDING ALERTS
// ════════════════════════════════════════════════════════════
function PendingStrip({ pending, onNavigate }) {
  if (!pending?.total) return null;
  const items = [
    { label: "Car Approvals",       count: pending.cars,       icon: Car,         path: "/admin/listings?status=pending_verification" },
    { label: "Dealer Verifications", count: pending.dealers,    icon: ShieldCheck, path: "/admin/dealers?isActive=false"              },
    { label: "Franchise Approvals", count: pending.franchises, icon: Building2,   path: "/admin/franchises?isActive=false"           },
  ].filter(i => i.count > 0);
  if (!items.length) return null;
  return (
    <motion.div {...sl(0)} className="mb-6 flex flex-wrap gap-2.5">
      {items.map(item => {
        const Ic = item.icon;
        return (
          <motion.button key={item.label}
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate(item.path)}
            className="flex items-center gap-2.5 rounded-xl bg-amber-50 border border-amber-200
              px-4 py-2.5 text-sm font-semibold text-amber-800 hover:bg-amber-100 transition-colors group">
            <AlertCircle size={13} className="shrink-0" />
            <Ic size={13} />
            {item.count} {item.label} pending
            <ArrowRight size={12} className="ml-0.5 opacity-50 group-hover:translate-x-0.5 transition-transform" />
          </motion.button>
        );
      })}
    </motion.div>
  );
}

function InventoryBanner({ inventory }) {
  const live = inventory?.live || { count: 0, value: 0 };
  const sold = inventory?.sold || { count: 0, value: 0 };
  const grandTotal = (live.value || 0) + (sold.value || 0);

  const panels = [
    { label: "Live Cars", count: live.count, value: live.value, icon: Car,         bg: "rgba(16,185,129,0.18)" },
    { label: "Sold Cars", count: sold.count, value: sold.value, icon: IndianRupee, bg: "rgba(99,102,241,0.25)" },
  ];

  return (
    <motion.div {...sl(1)}
      className="relative mb-6 overflow-hidden rounded-3xl p-6 text-white shadow-lg"
      style={{ background: "linear-gradient(135deg,#0f172a 0%,#312e81 60%,#4338ca 100%)" }}>

      {/* Blink animation (sirf amount ke digits) */}
      <style>{`
        @keyframes redWhiteText {
          0%, 100% { color: #ffffff; }
          50% { color: #ef4444; }
        }
        .blink-amount {
          display: inline-block;
          animation: redWhiteText 1s ease-in-out infinite;
        }
      `}</style>

      <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
      <div className="pointer-events-none absolute -bottom-16 left-1/3 h-40 w-40 rounded-full bg-white/5" />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Total */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-widest">
            <Car size={13} /> Platform Inventory Value
          </span>
          <p className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">{fmtMoney(grandTotal)}</p>

          {/* Poora amount (red/white blink) */}
          <p className="mt-2 text-sm">
            <span className="blink-amount text-lg font-extrabold tracking-wide">
              ₹{new Intl.NumberFormat("en-IN").format(grandTotal)}
            </span>
          </p>

          <p className="mt-1 text-xs text-white/70">
            Live listings value + sold amount, all over application
          </p>
        </div>

        {/* Live & Sold panels */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {panels.map(p => {
            const Ic = p.icon;
            return (
              <div key={p.label}
                className="min-w-[200px] rounded-2xl px-5 py-4 backdrop-blur-sm"
                style={{ background: p.bg }}>
                <div className="flex items-center gap-2 text-xs font-semibold text-white/80">
                  <Ic size={14} /> {p.label}
                </div>
                <p className="mt-1 text-3xl font-black">{p.count.toLocaleString()}</p>
                <p className="text-xs text-white/80">
                  Amount: <span className="text-sm font-bold text-white">{fmtMoney(p.value)}</span>
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

// ════════════════════════════════════════════════════════════
//  GLOBAL VIEW  (main export — drop-in replacement)
// ════════════════════════════════════════════════════════════
const GlobalView = ({ globalData }) => {
  // ── uses react-router-dom navigate ──────────────────────
  const navigate = useNavigate();
  const go = useCallback((path) => navigate(path), [navigate]);

  const { stats = {}, charts = {}, pending = {}, recent = {}, topFranchises = [] } = globalData || {};

  // ── Stat cards (Inspectors REMOVED) ─────────────────────
  const kpiCards = [
    {
      icon: Users,     title: "Total Users",       color: "indigo",  delay: 0,
      value: (stats.totalUsers?.value || 0).toLocaleString(),
      trend: stats.totalUsers?.trend, trendUp: stats.totalUsers?.trendUp,
      sub:  `+${stats.totalUsers?.current || 0} this month`,
      onClick: () => go("/admin/users"),
    },
    {
      icon: Building2, title: "Active Franchises",  color: "violet",  delay: 1,
      value: stats.activeFranchises?.value || 0,
      trend: stats.activeFranchises?.trend, trendUp: stats.activeFranchises?.trendUp,
      sub:  `${stats.activeFranchises?.total || 0} total`,
      onClick: () => go("/admin/franchises"),
    },
    {
      icon: Store,     title: "Active Dealers",     color: "sky",     delay: 2,
      value: stats.activeDealers?.value || 0,
      trend: stats.activeDealers?.trend, trendUp: stats.activeDealers?.trendUp,
      sub:  `${stats.activeDealers?.total || 0} total`,
      onClick: () => go("/admin/dealers"),
    },
    {
      icon: Car,       title: "Car Listings",       color: "amber",   delay: 3,
      value: (stats.totalCars?.value || 0).toLocaleString(),
      trend: stats.totalCars?.trend, trendUp: stats.totalCars?.trendUp,
      sub:  `${stats.totalCars?.breakdown?.live || 0} live · ${stats.totalCars?.breakdown?.sold || 0} sold`,
      onClick: () => go("/admin/listings"),
    },
    {
      icon: IndianRupee, title: "Total Revenue",   color: "emerald", delay: 4,
      value: fmtMoney(stats.totalRevenue?.value || 0),
      trend: stats.totalRevenue?.trend, trendUp: stats.totalRevenue?.trendUp,
      sub:  `This month: ${fmtMoney(stats.totalRevenue?.currentMonth || 0)}`,
      // no navigation for revenue
    },
    {
      icon: Package,   title: "Active Packages",   color: "rose",    delay: 5,
      value: stats.packages?.active || 0,
      sub:  `Portfolio: ${fmtMoney(stats.packages?.portfolioValue || 0)}`,
      onClick: () => go("/admin/packages"),
    },
    {
      icon: Tag,       title: "Brands",            color: "teal",    delay: 6,
      value: stats.brands?.value || 0,
      sub:  "Active brands",
      onClick: () => go("/admin/brandmanager"),
    },
    {
      icon: Megaphone, title: "Banners",           color: "orange",  delay: 7,
      value: stats.banners?.value || 0,
      sub:  "Live promotions",
      onClick: () => go("/admin/bannermanager"),
    },
    {
      icon: Layers,    title: "Total Leads",       color: "violet",  delay: 8,
      value: (stats.leads?.total || 0).toLocaleString(),
      sub:  "Franchise leads",
      onClick: () => go("/admin/leads"),
    },
  ];

  return (
    <motion.div key="global" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>

      {/* ── Dashboard Header ── */}
      <motion.div {...sl(0)} className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-black text-slate-900 tracking-tight leading-none">
            Command Center
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          {pending?.total > 0 && (
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              // onClick={() => go("/admin/pending")}
              onClick={() => go("/admin/listings?status=pending")}
              className="flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-amber-600 transition">
              <Bell size={12} /> {pending.total} pending
            </motion.button>
          )}
          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition shadow-sm">
            <RefreshCw size={12} /> Refresh
          </motion.button>
        </div>
      </motion.div>

      {/* ── Pending Alerts ── */}
      <PendingStrip pending={pending} onNavigate={go} />
      {/* ── Platform Inventory (Live + Sold) ── */}
<InventoryBanner inventory={stats.inventory} />
      

      {/* ── KPI Cards — 3 + 3 + 3 grid ── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4 mb-4">
        {kpiCards.slice(0, 3).map(card => <KpiCard key={card.title} {...card} />)}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
        {kpiCards.slice(3, 6).map(card => <KpiCard key={card.title} {...card} />)}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
        {kpiCards.slice(6).map(card => <KpiCard key={card.title} {...card} />)}
      </div>

      {/* ── Seller Breakdown — clickable, drill-down modal ── */}
      {/* <SellerBreakdown sellerBreakdown={stats.sellerBreakdown} onNavigate={go} /> */}

      {/* ── Charts (Revenue/Users/Sold + date filter) ── */}
      <ChartsSection charts={charts} stats={stats} />

      {/* ── Weekly Registration bar ── */}
      <WeeklyBar weeklyUsers={charts.weeklyUsers} />

      {/* ── Bottom grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Recent activity — 2/3 width */}
        <div className="lg:col-span-2">
          <RecentActivity recent={recent} onNavigate={go} />
        </div>
        {/* Sidebar — geo + top franchises */}
        <div className="space-y-5">
          <GeoCard geo={charts.geoDistribution} />
          <TopFranchisesCard franchises={topFranchises} onNavigate={go} />
        </div>
      </div>
    </motion.div>
  );
};

export default GlobalView;