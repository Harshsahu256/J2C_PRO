


import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DollarSign, Users, UserCheck, Car, MessageSquare, ShoppingCart,
  Mail, Phone, MapPin, ChevronLeft, ChevronRight, Search,
  Fuel, Calendar, Filter, RotateCcw, User, Clock, TrendingUp, Store
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────
type ListingStatus = "live" | "sold" | "pending" | "approved" | "rejected" | string;
type InquiryStatus = "pending" | "contacted" | "closed" | "converted" | string;

interface Listing {
  _id: string;
  make: string;
  model: string;
  fuelType?: string;
  year: number;
  kmDriven?: number;
  registrationNumber?: string;
  status: ListingStatus;
  expectedPrice?: number;
  createdAt?: string;
}

interface Inquiry {
  _id: string;
  car?: {
    make?: string;
    model?: string;
    expectedPrice?: number;
    city?: { name?: string };
  };
  buyer?: { fullName?: string };
  buyerMessage?: string;
  status: InquiryStatus;
  createdAt?: string;
}

interface Person {
  _id?: string;
  fullName?: string;
  email?: string;
  phone?: string;
}

// ─── Helpers ─────────────────────────────────────────────────
const PAGE_SIZE = 5;

const formatCompactINR = (amount: number) => {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
  return `₹${amount.toLocaleString("en-IN")}`;
};

const statusColorMap: Record<string, string> = {
  live: "bg-success/15 text-success",
  sold: "bg-muted text-muted-foreground",
  pending: "bg-warning/15 text-warning",
  approved: "bg-info/15 text-info",
  rejected: "bg-destructive/15 text-destructive",
  contacted: "bg-info/15 text-info",
  closed: "bg-muted text-muted-foreground",
  converted: "bg-success/15 text-success",
};

function getStatusClass(status: string) {
  return statusColorMap[status?.toLowerCase()] ?? "bg-muted text-muted-foreground";
}

const cardMotion = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

// ─── Sub-components ───────────────────────────────────────────

function Badge({ label }: { label: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${getStatusClass(label)}`}
    >
      {label}
    </span>
  );
}

function FilterTabs({
  tabs,
  active,
  onChange,
}: {
  tabs: string[];
  active: string;
  onChange: (t: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((t) => (
        <button
          key={t}
          onClick={() => onChange(t)}
          className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200
            ${
              active === t
                ? "bg-primary text-primary-foreground shadow-md"
                : "bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

function DateRangeFilter({
  startDate,
  endDate,
  onStartChange,
  onEndChange,
  onApply,
  onReset,
}: {
  startDate: string;
  endDate: string;
  onStartChange: (v: string) => void;
  onEndChange: (v: string) => void;
  onApply: () => void;
  onReset: () => void;
}) {
  return (
    <div className="flex flex-col gap-3 border-t border-border px-6 py-4 sm:flex-row sm:items-end">
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-muted-foreground">From</label>
        <input
          type="date"
          value={startDate}
          onChange={(e) => onStartChange(e.target.value)}
          className="rounded-lg border border-border bg-background px-3 py-1.5 text-sm text-foreground outline-none transition focus:ring-2 focus:ring-ring"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-muted-foreground">To</label>
        <input
          type="date"
          value={endDate}
          onChange={(e) => onEndChange(e.target.value)}
          className="rounded-lg border border-border bg-background px-3 py-1.5 text-sm text-foreground outline-none transition focus:ring-2 focus:ring-ring"
        />
       </div>
      <div className="flex gap-2">
        <button
          onClick={onApply}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90"
        >
          <Filter size={14} /> Apply
        </button>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-1.5 text-sm font-medium text-muted-foreground transition hover:bg-accent"
        >
          <RotateCcw size={14} /> Reset
        </button>
      </div>
    </div>
  );
}

function Paginator({
  page,
  total,
  onChange,
}: {
  page: number;
  total: number;
  onChange: (p: number) => void;
}) {
  if (total <= 1) return null;
  return (
    <div className="flex items-center justify-end gap-2 pt-4">
      <button
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-accent disabled:opacity-40"
      >
        <ChevronLeft size={14} /> Prev
      </button>
      <span className="text-sm text-muted-foreground">
        Page {page} of {total}
      </span>
      <button
        disabled={page >= total}
        onClick={() => onChange(page + 1)}
        className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-accent disabled:opacity-40"
      >
        Next <ChevronRight size={14} />
      </button>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────
const FranchiseDetailView = ({
  franchiseData,
  setSelectedFranchiseId,
}: {
  franchiseData: any;
  setSelectedFranchiseId?: (id: string) => void;
}) => {
  // ── State ────────────────────────────────────────────────────
  const [listFilter, setListFilter] = useState("All");
  const [listPage, setListPage] = useState(1);
  const [inqFilter, setInqFilter] = useState("All");
  const [inqPage, setInqPage] = useState(1);

  const [listStartDate, setListStartDate] = useState("");
  const [listEndDate, setListEndDate] = useState("");
  const [listDateApplied, setListDateApplied] = useState({ start: "", end: "" });

  const [inqStartDate, setInqStartDate] = useState("");
  const [inqEndDate, setInqEndDate] = useState("");
  const [inqDateApplied, setInqDateApplied] = useState({ start: "", end: "" });

  if (!franchiseData) return null;

  // ── Data Extraction ──────────────────────────────────────────
  const data = franchiseData?.data || franchiseData;
  const kpi = data?.kpiCards || {};
  const breakdown = data?.listingBreakdown || {};
  const reports = data?.detailedReports || {};
  const franchiseInfo = data?.franchiseInfo || {};
  const areaValue: number = kpi.areaTotalListingValue || 0;
const areaListings: number = kpi.areaTotalListings || 0;
const avgPerListing = areaListings > 0 ? areaValue / areaListings : 0;

const soldCount: number = kpi.carsSold || 0;
const soldAmount: number = kpi.totalRevenue || 0;

  const allListings: Listing[] = reports?.allListings || reports?.recentListings || [];
  const inquiries: Inquiry[] = reports?.inquiries || [];
  const dealers: Person[] = reports?.dealerPerformance || [];
  const inspectors: Person[] = reports?.inspectors || [];



  const franchiseLocation = useMemo(() => {
  if (!allListings.length) return "N/A";

  const uniqueLocations = new Set(
    allListings.map(
      (l) => `${l.city?.name || ""}, ${l.state?.name || ""}`
    )
  );

  return Array.from(uniqueLocations)
    .filter((loc) => loc.trim() !== ",")
    .join(" | ");
}, [allListings]);
  // ── KPI Cards (dynamic) ──────────────────────────────────────
  const KPIS = [
    {
      title: "Total Revenue",
      value: `₹${((kpi.totalRevenue || 0) / 100000).toFixed(2)}L`,
      sub: "City Valuation",
      icon: DollarSign,
      color: "primary",
    },
    {
      title: "Dealers",
      value: kpi.totalDealers ?? dealers.length ?? 0,
      sub: "Authorized Partners",
      icon: Users,
      color: "info",
    },
    {
      title: "Inspectors",
      value: kpi.totalInspectors ?? inspectors.length ?? 0,
      sub: "Ground Force",
      icon: UserCheck,
      color: "success",
    },
    {
      title: "Listings",
      value: breakdown.total ?? allListings.length ?? 0,
      sub: `${breakdown.pending ?? 0} pending`,
      icon: Car,
      color: "warning",
    },
    {
      title: "Inquiries",
      value: inquiries.length,
      sub: `${inquiries.filter((i) => i.status === "pending").length} open`,
      icon: MessageSquare,
      color: "destructive",
    },
    {
      title: "Units Sold",
      value: kpi.carsSold ?? breakdown.sold ?? 0,
      sub: "Closed Deals",
      icon: ShoppingCart,
      color: "success",
    },
  ];

  const kpiColorMap: Record<string, string> = {
    primary: "text-primary bg-primary/10",
    info: "text-info bg-info/10",
    success: "text-success bg-success/10",
    warning: "text-warning bg-warning/10",
    destructive: "text-destructive bg-destructive/10",
  };

  // ── Date filter helper ───────────────────────────────────────
  function filterByDate<T extends { createdAt?: string }>(
    items: T[],
    applied: { start: string; end: string }
  ): T[] {
    if (!applied.start && !applied.end) return items;
    return items.filter((item) => {
      const d = item.createdAt ?? "";
      if (!d) return true;
      const recordDate = new Date(d);
      if (applied.start && recordDate < new Date(applied.start)) return false;
      if (applied.end && recordDate > new Date(applied.end + "T23:59:59")) return false;
      return true;
    });
  }

  // ── Listings filter & pagination ─────────────────────────────
  const filteredListings = useMemo(() => {
    let data =
      listFilter === "All"
        ? allListings
        : allListings.filter(
            (l) => l.status?.toLowerCase() === listFilter.toLowerCase()
          );
    data = filterByDate(data, listDateApplied);
    return data;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listFilter, listDateApplied, allListings.length]);

  const listPages = Math.ceil(filteredListings.length / PAGE_SIZE);
  const pagedListings = filteredListings.slice(
    (listPage - 1) * PAGE_SIZE,
    listPage * PAGE_SIZE
  );

  // ── Inquiries filter & pagination ────────────────────────────
  const filteredInquiries = useMemo(() => {
    let data =
      inqFilter === "All"
        ? inquiries
        : inquiries.filter(
            (i) => i.status?.toLowerCase() === inqFilter.toLowerCase()
          );
    data = filterByDate(data, inqDateApplied);
    return data;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inqFilter, inqDateApplied, inquiries.length]);

  const inqPages = Math.ceil(filteredInquiries.length / PAGE_SIZE);
  const pagedInquiries = filteredInquiries.slice(
    (inqPage - 1) * PAGE_SIZE,
    inqPage * PAGE_SIZE
  );

  // ─── Render ───────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">

        {/* ── Header ─────────────────────────────────── */}
        <motion.div
          {...cardMotion}
          className="overflow-hidden rounded-2xl bg-card shadow-sm border border-border"
        >
          <div className="h-1.5 bg-gradient-to-r from-primary via-info to-success" />
          <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                {franchiseInfo.franchiseName || "N/A"}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Managed by {franchiseInfo.fullName || "N/A"}
              </p>
            </div>
            <Badge label="Active" />
          </div>
          <div className="flex flex-wrap gap-6 border-t border-border px-6 py-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <User size={14} /> {franchiseInfo.fullName || "N/A"}
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail size={14} /> {franchiseInfo.email || "N/A"}
            </span>
            <span className="inline-flex items-center gap-2">
              <Phone size={14} /> {franchiseInfo.phone || "N/A"}
            </span>
            <span className="inline-flex items-center gap-2">
  <MapPin size={14} /> {franchiseLocation}
</span>
          </div>
        </motion.div>

{/* ── Area Inventory Value (Highlight) ───────── */}
<motion.div
  {...cardMotion}
  transition={{ duration: 0.4, delay: 0.05 }}
  className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary/70 p-6 text-primary-foreground shadow-lg sm:p-8"
>
  {/* Blink animation (sirf text color) */}
  <style>{`
    @keyframes redWhiteText {
      0%, 100% { color: #ffffff; }
      50% { color: #ef4444; }
    }
    .blink-amount {
      animation: redWhiteText 1s ease-in-out infinite;
    }
  `}</style>

  {/* Decorative circles */}
  <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
  <div className="pointer-events-none absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-white/5" />

  <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
    {/* Main value */}
    <div>
      <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
        <Store size={14} /> Area Inventory Value
      </div>
      <p className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
        {formatCompactINR(areaValue)}
      </p>
      <p className="mt-1 text-sm">
        <span className="blink-amount text-base font-bold">
          ₹{new Intl.NumberFormat("en-IN").format(areaValue)}
        </span>
        <span className="ml-1 opacity-80">
          total worth of live listings in {franchiseLocation}
        </span>
      </p>
    </div>

    {/* Side stats */}
 {/* Side stats */}
<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
  <div className="rounded-xl bg-white/15 px-5 py-4 backdrop-blur-sm">
    <div className="flex items-center gap-2 text-xs font-medium opacity-80">
      <Car size={14} /> Active Listings
    </div>
    <p className="mt-1 text-2xl font-bold">{areaListings}</p>
  </div>

  <div className="rounded-xl bg-white/15 px-5 py-4 backdrop-blur-sm">
    <div className="flex items-center gap-2 text-xs font-medium opacity-80">
      <ShoppingCart size={14} /> Cars Sold
    </div>
    <p className="mt-1 text-2xl font-bold">{soldCount}</p>
    <p className="text-xs opacity-80">
      Amount: {formatCompactINR(soldAmount)}
    </p>
  </div>
</div>
  </div>
</motion.div>

        {/* ── KPIs ────────────────────────────────────── */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {KPIS.map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={kpi.title}
                {...cardMotion}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div
                  className={`mb-3 inline-flex rounded-xl p-2.5 ${kpiColorMap[kpi.color]}`}
                >
                  <Icon size={18} />
                </div>
                <p className="text-xs font-medium text-muted-foreground">
                  {kpi.title}
                </p>
                <p className="mt-1 text-xl font-bold text-foreground">
                  {kpi.value}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {kpi.sub}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* ── Listings ───────────────────────────────── */}
        <motion.section
          {...cardMotion}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="rounded-2xl border border-border bg-card shadow-sm"
        >
          <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Car size={18} /> Listings
            </h2>
            <FilterTabs
              tabs={["All", "Live", "Sold", "Pending", "Approved", "Rejected"]}
              active={listFilter}
              onChange={(t) => {
                setListFilter(t);
                setListPage(1);
              }}
            />
          </div>
          <DateRangeFilter
            startDate={listStartDate}
            endDate={listEndDate}
            onStartChange={setListStartDate}
            onEndChange={setListEndDate}
            onApply={() =>
              setListDateApplied({ start: listStartDate, end: listEndDate })
            }
            onReset={() => {
              setListStartDate("");
              setListEndDate("");
              setListDateApplied({ start: "", end: "" });
            }}
          />
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-t border-border text-left text-xs font-medium text-muted-foreground">
                  <th className="px-6 py-3">Vehicle</th>
                  <th className="px-4 py-3">Year</th>
                  <th className="px-4 py-3">KM</th>
                  <th className="px-4 py-3">Reg No.</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Price</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence mode="wait">
                  {pagedListings.length === 0 ? (
                    <motion.tr
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <td
                        colSpan={6}
                        className="px-6 py-16 text-center text-muted-foreground"
                      >
                        <Search
                          size={32}
                          className="mx-auto mb-2 opacity-30"
                        />
                        No listings found
                      </td>
                    </motion.tr>
                  ) : (
                    pagedListings.map((l) => (
                      <motion.tr
                        key={l._id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="border-t border-border transition-colors hover:bg-accent/50"
                      >
                        <td className="px-6 py-3 font-medium text-foreground">
                          <div>
                            {l.brand?.name} {l.model?.name}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Fuel size={12} /> {l.fuelType || "Petrol"}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <Calendar size={12} /> {l.year}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {(l.kmDriven || 0).toLocaleString()} km
                        </td>
                        <td className="px-4 py-3 text-muted-foreground font-mono text-xs">
                          {l.registrationNumber || "N/A"}
                        </td>
                        <td className="px-4 py-3">
                          <Badge label={l.status} />
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-foreground">
                          ₹{((l.expectedPrice || 0) / 100000).toFixed(2)}L
                        </td>
                      </motion.tr>
                    ))
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
          <div className="px-6 pb-4">
            <Paginator
              page={listPage}
              total={listPages}
              onChange={setListPage}
            />
          </div>
        </motion.section>

        {/* ── Inquiries ──────────────────────────────── */}
        <motion.section
          {...cardMotion}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="rounded-2xl border border-border bg-card shadow-sm"
        >
          <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <MessageSquare size={18} /> Inquiries
            </h2>
            <FilterTabs
              tabs={["All", "Pending", "Contacted", "Closed", "Converted"]}
              active={inqFilter}
              onChange={(t) => {
                setInqFilter(t);
                setInqPage(1);
              }}
            />
          </div>
          <DateRangeFilter
            startDate={inqStartDate}
            endDate={inqEndDate}
            onStartChange={setInqStartDate}
            onEndChange={setInqEndDate}
            onApply={() =>
              setInqDateApplied({ start: inqStartDate, end: inqEndDate })
            }
            onReset={() => {
              setInqStartDate("");
              setInqEndDate("");
              setInqDateApplied({ start: "", end: "" });
            }}
          />
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-t border-border text-left text-xs font-medium text-muted-foreground">
                  <th className="px-6 py-3">Car</th>
                  <th className="px-4 py-3">Buyer</th>
                  <th className="px-4 py-3">Region</th>
                  <th className="px-4 py-3 hidden md:table-cell">Message</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Price</th>
                  <th className="px-4 py-3 hidden sm:table-cell">Date</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence mode="wait">
                  {pagedInquiries.length === 0 ? (
                    <motion.tr
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <td
                        colSpan={7}
                        className="px-6 py-16 text-center text-muted-foreground"
                      >
                        <Search
                          size={32}
                          className="mx-auto mb-2 opacity-30"
                        />
                        No inquiries found
                      </td>
                    </motion.tr>
                  ) : (
                    pagedInquiries.map((inq) => (
                      <motion.tr
                        key={inq._id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="border-t border-border transition-colors hover:bg-accent/50"
                      >
                        <td className="px-6 py-3 font-medium text-foreground">
                          {inq.car?.brand?.name || "N/A"} {inq.car?.model?.name || ""}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {inq.buyer?.fullName || "N/A"}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <MapPin size={12} />{" "}
                            {inq.car?.city?.name || "N/A"}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground hidden md:table-cell max-w-[200px] truncate">
                          {inq.buyerMessage || "No message"}
                        </td>
                        <td className="px-4 py-3">
                          <Badge label={inq.status} />
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-foreground">
                          ₹
                          {(
                            (inq.car?.expectedPrice || 0) / 100000
                          ).toFixed(2)}
                          L
                        </td>
                        <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">
                          <span className="inline-flex items-center gap-1">
                            <Clock size={12} />{" "}
                            {inq.createdAt
                              ? new Date(inq.createdAt).toLocaleDateString()
                              : "N/A"}
                          </span>
                        </td>
                      </motion.tr>
                    ))
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
          <div className="px-6 pb-4">
            <Paginator
              page={inqPage}
              total={inqPages}
              onChange={setInqPage}
            />
          </div>
        </motion.section>

        {/* ── Network: Dealers & Inspectors ──────────── */}
        {[
          { title: "Dealers", icon: Users, data: dealers },
          { title: "Inspectors", icon: UserCheck, data: inspectors },
        ].map((section, si) => {
          const Icon = section.icon;
          return (
            <motion.section
              key={section.title}
              {...cardMotion}
              transition={{ duration: 0.4, delay: 0.25 + si * 0.05 }}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <h2 className="mb-4 text-lg font-semibold text-foreground flex items-center gap-2">
                <Icon size={18} /> {section.title}
              </h2>
              {section.data.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4 text-center">
                  No {section.title.toLowerCase()} found
                </p>
              ) : (
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {section.data.map((person, idx) => (
                    <div
                      key={person._id ?? idx}
                      className="min-w-[220px] shrink-0 rounded-xl border border-border bg-background p-4 transition-shadow hover:shadow-md"
                    >
                      <p className="font-medium text-foreground">
                        {person.fullName || "N/A"}
                      </p>
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Mail size={12} /> {person.email || "N/A"}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Phone size={12} /> {person.phone || "N/A"}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </motion.section>
          );
        })}
      </div>
    </div>
  );
};

export default FranchiseDetailView;