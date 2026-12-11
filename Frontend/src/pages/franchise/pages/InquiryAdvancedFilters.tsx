// InquiryAdvancedFilters.tsx
import React, { useState } from "react";
import {
  Search, SlidersHorizontal, X, Calendar, MapPin,
  Car, IndianRupee, ChevronDown, RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export interface InquiryFilters {
  search: string;
  city: string;
  brand: string;
  model: string;
  dateFrom: string;
  dateTo: string;
  minPrice: number;
  maxPrice: number;
  priceEnabled: boolean;
}

interface Props {
  filters: InquiryFilters;
  onChange: (filters: InquiryFilters) => void;
  onReset: () => void;
  cities: string[];
  brands: string[];
  models: string[];
  activeCount: number; // how many filters are active
}

export const InquiryAdvancedFilters: React.FC<Props> = ({
  filters, onChange, onReset, cities, brands, models, activeCount,
}) => {
  const [expanded, setExpanded] = useState(false);

  const set = (key: keyof InquiryFilters, val: any) =>
    onChange({ ...filters, [key]: val });

  return (
    <div className="space-y-3">
      {/* ── Top row: search + toggle ── */}
      <div className="flex gap-2 items-center">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search name, phone, message..."
            value={filters.search}
            onChange={e => set("search", e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
          />
          {filters.search && (
            <button onClick={() => set("search", "")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Toggle advanced */}
        <button
          onClick={() => setExpanded(p => !p)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all ${
            expanded || activeCount > 0
              ? "bg-primary text-primary-foreground border-primary"
              : "border-border bg-background hover:bg-muted"
          }`}
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {activeCount > 0 && (
            <span className="bg-white/25 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {activeCount}
            </span>
          )}
          <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} />
        </button>

        {/* Reset — only if any filter active */}
        {activeCount > 0 && (
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-border bg-background text-sm text-muted-foreground hover:text-destructive hover:border-destructive/40 transition-all font-semibold"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        )}
      </div>

      {/* ── Active filter pills ── */}
      {activeCount > 0 && !expanded && (
        <div className="flex flex-wrap gap-1.5">
          {filters.city && (
            <Badge variant="secondary" className="gap-1 pl-2 pr-1 py-1 text-[11px] font-semibold">
              <MapPin className="h-3 w-3" /> {filters.city}
              <button onClick={() => set("city", "")} className="ml-1 hover:text-destructive"><X className="h-3 w-3" /></button>
            </Badge>
          )}
          {filters.brand && (
            <Badge variant="secondary" className="gap-1 pl-2 pr-1 py-1 text-[11px] font-semibold">
              <Car className="h-3 w-3" /> {filters.brand}
              <button onClick={() => set("brand", "")} className="ml-1 hover:text-destructive"><X className="h-3 w-3" /></button>
            </Badge>
          )}
          {filters.model && (
            <Badge variant="secondary" className="gap-1 pl-2 pr-1 py-1 text-[11px] font-semibold">
              {filters.model}
              <button onClick={() => set("model", "")} className="ml-1 hover:text-destructive"><X className="h-3 w-3" /></button>
            </Badge>
          )}
          {(filters.dateFrom || filters.dateTo) && (
            <Badge variant="secondary" className="gap-1 pl-2 pr-1 py-1 text-[11px] font-semibold">
              <Calendar className="h-3 w-3" />
              {filters.dateFrom || "..."} → {filters.dateTo || "..."}
              <button onClick={() => onChange({ ...filters, dateFrom: "", dateTo: "" })} className="ml-1 hover:text-destructive"><X className="h-3 w-3" /></button>
            </Badge>
          )}
          {filters.priceEnabled && (
            <Badge variant="secondary" className="gap-1 pl-2 pr-1 py-1 text-[11px] font-semibold">
              <IndianRupee className="h-3 w-3" />
              {(filters.minPrice / 100000).toFixed(1)}L – {(filters.maxPrice / 100000).toFixed(1)}L
              <button onClick={() => set("priceEnabled", false)} className="ml-1 hover:text-destructive"><X className="h-3 w-3" /></button>
            </Badge>
          )}
        </div>
      )}

      {/* ── Expanded panel ── */}
      {expanded && (
        <div className="rounded-2xl border border-border bg-card p-5 space-y-5 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

            {/* City */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> City
              </label>
              <select
                value={filters.city}
                onChange={e => set("city", e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                <option value="">All Cities</option>
                {cities.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Brand */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                <Car className="h-3.5 w-3.5" /> Brand
              </label>
              <select
                value={filters.brand}
                onChange={e => { set("brand", e.target.value); set("model", ""); }}
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                <option value="">All Brands</option>
                {brands.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            {/* Model */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                Model
              </label>
              <select
                value={filters.model}
                onChange={e => set("model", e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                <option value="">All Models</option>
                {models.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>

            {/* Date From */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" /> From Date
              </label>
              <input
                type="date"
                value={filters.dateFrom}
                onChange={e => set("dateFrom", e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            {/* Date To */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" /> To Date
              </label>
              <input
                type="date"
                value={filters.dateTo}
                onChange={e => set("dateTo", e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            {/* Price Range */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                  <IndianRupee className="h-3.5 w-3.5" /> Price Range
                </label>
                <button
                  onClick={() => set("priceEnabled", !filters.priceEnabled)}
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border transition-all ${
                    filters.priceEnabled
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  {filters.priceEnabled ? "ON" : "OFF"}
                </button>
              </div>
              {filters.priceEnabled ? (
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Min ₹"
                      value={filters.minPrice || ""}
                      onChange={e => set("minPrice", Number(e.target.value))}
                      className="w-1/2 px-3 py-2 text-sm rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                    <input
                      type="number"
                      placeholder="Max ₹"
                      value={filters.maxPrice || ""}
                      onChange={e => set("maxPrice", Number(e.target.value))}
                      className="w-1/2 px-3 py-2 text-sm rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                  </div>
                  <div className="text-[10px] text-muted-foreground text-center">
                    {filters.minPrice > 0 ? `₹${(filters.minPrice/100000).toFixed(1)}L` : "₹0"} — {filters.maxPrice > 0 ? `₹${(filters.maxPrice/100000).toFixed(1)}L` : "Any"}
                  </div>
                </div>
              ) : (
                <div className="px-3 py-2.5 rounded-xl border border-dashed border-border text-[12px] text-muted-foreground text-center">
                  Click ON to filter by price
                </div>
              )}
            </div>
          </div>

          {/* Apply / Close row */}
          <div className="flex items-center justify-between pt-1 border-t border-border">
            <p className="text-[11px] text-muted-foreground">
              {activeCount > 0 ? `${activeCount} filter${activeCount > 1 ? "s" : ""} active` : "No filters applied"}
            </p>
            <div className="flex gap-2">
              {activeCount > 0 && (
                <Button variant="ghost" size="sm" onClick={onReset} className="text-destructive hover:bg-destructive/10 rounded-lg text-xs font-bold">
                  <RotateCcw className="h-3.5 w-3.5 mr-1" /> Reset All
                </Button>
              )}
              <Button size="sm" onClick={() => setExpanded(false)} className="rounded-lg text-xs font-bold">
                Done
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};