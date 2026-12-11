// InquiryLeads.tsx
import { useState, useEffect, useMemo } from "react";
import { useToast } from "@/hooks/use-toast";
import { MessagesSquare, Loader2, Clock, Phone, XCircle, CheckCircle, Handshake, SearchX } from "lucide-react";
import { InquiryStats } from "../franchise/pages/InquiryStats";
import { InquiryCard } from "../franchise/pages/InquiryCard";
import { InquiryDetailDialog } from "../franchise/pages/InquiryDetailDialog";
import { DeleteInquiryDialog } from "../franchise/pages/DeleteInquiryDialog";
import { InquiryAdvancedFilters, InquiryFilters } from "../franchise/pages/InquiryAdvancedFilters";
import { getFranchiseInquiries, deleteFranchiseInquiry, updateFranchiseInquiryStatus } from "@/services/franchiseService";

// ── Default filter state ──────────────────────────────────
const DEFAULT_FILTERS: InquiryFilters = {
  search:       "",
  city:         "",
  brand:        "",
  model:        "",
  dateFrom:     "",
  dateTo:       "",
  minPrice:     0,
  maxPrice:     0,
  priceEnabled: false,
};

const InquiryLeads = () => {
  const { toast } = useToast();
  const [inquiries, setInquiries]         = useState<any[]>([]);
  const [loading, setLoading]             = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState<any>(null);
  const [isModalOpen, setIsModalOpen]     = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [inquiryToDelete, setInquiryToDelete] = useState<any>(null);
  const [isUpdating, setIsUpdating]       = useState(false);
  const [activeFilter, setActiveFilter]   = useState("total");  // status tab filter

  // ── Advanced filters state ─────────────────────────────
  const [filters, setFilters] = useState<InquiryFilters>(DEFAULT_FILTERS);

  useEffect(() => { fetchInquiries(); }, []);

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const res = await getFranchiseInquiries();
      if (res.success) setInquiries(res.data || []);
    } catch {
      toast({ title: "Error fetching inquiries", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id: string, newStatus: any) => {
    setIsUpdating(true);
    try {
      const res = await updateFranchiseInquiryStatus(id, newStatus);
      if (res.success) {
        setInquiries(prev => prev.map(inq => inq._id === id ? { ...inq, status: newStatus } : inq));
        toast({ title: "Status Updated" });
      }
    } catch {
      toast({ title: "Update Failed", variant: "destructive" });
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!inquiryToDelete) return;
    try {
      await deleteFranchiseInquiry(inquiryToDelete._id);
      setInquiries(prev => prev.filter(i => i._id !== inquiryToDelete._id));
      setIsDeleteDialogOpen(false);
      toast({ title: "Inquiry Deleted" });
    } catch {
      toast({ title: "Delete Failed", variant: "destructive" });
    }
  };

  // ── Dynamic options derived from data ─────────────────
  const cities  = useMemo(() => [...new Set(inquiries.map(i => i.car?.city?.name).filter(Boolean))].sort() as string[], [inquiries]);
  const brands  = useMemo(() => [...new Set(inquiries.map(i => i.car?.model?.brand?.name).filter(Boolean))].sort() as string[], [inquiries]);
  // Filter models by selected brand if any
  const models  = useMemo(() => {
    const all = inquiries
      .filter(i => !filters.brand || i.car?.model?.brand?.name === filters.brand)
      .map(i => i.car?.model?.name)
      .filter(Boolean);
    return [...new Set(all)].sort() as string[];
  }, [inquiries, filters.brand]);

  // ── Count active advanced filters ─────────────────────
  const advancedActiveCount = useMemo(() => {
    let count = 0;
    if (filters.city)         count++;
    if (filters.brand)        count++;
    if (filters.model)        count++;
    if (filters.dateFrom || filters.dateTo) count++;
    if (filters.priceEnabled) count++;
    return count;
  }, [filters]);

  // ── Combined filter logic ──────────────────────────────
  const filteredInquiries = useMemo(() => {
    let data = inquiries;

    // 1. Status tab filter
    if (activeFilter !== "total") {
      data = data.filter(inq => inq.status === activeFilter);
    }

    // 2. Search — name, phone, message
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      data = data.filter(inq =>
        inq.buyerName?.toLowerCase().includes(q) ||
        inq.buyerPhone?.includes(q) ||
        inq.buyer?.email?.toLowerCase().includes(q) ||
        inq.buyerMessage?.toLowerCase().includes(q)
      );
    }

    // 3. City
    if (filters.city) {
      data = data.filter(inq => inq.car?.city?.name === filters.city);
    }

    // 4. Brand
    if (filters.brand) {
      data = data.filter(inq => inq.car?.model?.brand?.name === filters.brand);
    }

    // 5. Model
    if (filters.model) {
      data = data.filter(inq => inq.car?.model?.name === filters.model);
    }

    // 6. Date range — using createdAt
    if (filters.dateFrom) {
      const from = new Date(filters.dateFrom);
      from.setHours(0, 0, 0, 0);
      data = data.filter(inq => new Date(inq.createdAt) >= from);
    }
    if (filters.dateTo) {
      const to = new Date(filters.dateTo);
      to.setHours(23, 59, 59, 999);
      data = data.filter(inq => new Date(inq.createdAt) <= to);
    }

    // 7. Price range
    if (filters.priceEnabled) {
      if (filters.minPrice > 0) {
        data = data.filter(inq => (inq.car?.expectedPrice ?? 0) >= filters.minPrice);
      }
      if (filters.maxPrice > 0) {
        data = data.filter(inq => (inq.car?.expectedPrice ?? 0) <= filters.maxPrice);
      }
    }

    return data;
  }, [inquiries, activeFilter, filters]);

  // ── Stats (always from full data, not filtered) ────────
  const stats = useMemo(() => ({
    total:     inquiries.length,
    pending:   inquiries.filter(i => i.status === "pending").length,
    contacted: inquiries.filter(i => i.status === "contacted").length,
    closed:    inquiries.filter(i => i.status === "closed").length,
    converted: inquiries.filter(i => i.status === "converted" || i.status === "sold").length,
  }), [inquiries]);

  const getStatusStyles = (status: string) => {
    switch (status) {
      case "pending":   return { className: "bg-warning/20 text-warning",       icon: <Clock className="h-3 w-3" /> };
      case "contacted": return { className: "bg-primary/20 text-primary",        icon: <Phone className="h-3 w-3" /> };
      case "closed":    return { className: "bg-destructive/20 text-destructive", icon: <XCircle className="h-3 w-3" /> };
      case "converted": return { className: "bg-success/20 text-success",        icon: <CheckCircle className="h-3 w-3" /> };
      case "sold":      return { className: "bg-success/20 text-success",        icon: <Handshake className="h-3 w-3" /> };
      default:          return { className: "bg-muted", icon: null };
    }
  };

  if (loading) return (
    <div className="h-screen flex items-center justify-center">
      <Loader2 className="animate-spin h-8 w-8 text-primary" />
    </div>
  );

  return (
    <div className="p-4 md:p-8 space-y-6">
      {/* ── Page Header ── */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
          <MessagesSquare className="text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Inquiry & Leads</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {inquiries.length} total · {filteredInquiries.length} showing
          </p>
        </div>
      </div>

      {/* ── Status Tab Stats ── */}
      <InquiryStats
        stats={stats}
        activeFilter={activeFilter}
        onFilterChange={(val) => {
          setActiveFilter(val);
          // Reset advanced filters when switching status tab
        }}
      />

      {/* ── Advanced Filters ── */}
      <InquiryAdvancedFilters
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_FILTERS)}
        cities={cities}
        brands={brands}
        models={models}
        activeCount={advancedActiveCount}
      />

      {/* ── Results count ── */}
      {(advancedActiveCount > 0 || activeFilter !== "total") && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{filteredInquiries.length}</span>
          <span>result{filteredInquiries.length !== 1 ? "s" : ""} found</span>
          {advancedActiveCount > 0 && (
            <span className="text-[11px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-semibold">
              {advancedActiveCount} filter{advancedActiveCount > 1 ? "s" : ""} applied
            </span>
          )}
        </div>
      )}

      {/* ── Grid or Empty state ── */}
      {filteredInquiries.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
            <SearchX className="h-8 w-8 text-muted-foreground" />
          </div>
          <div>
            <p className="font-semibold text-foreground">No inquiries found</p>
            <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters or search query</p>
          </div>
          {(advancedActiveCount > 0 || activeFilter !== "total") && (
            <button
              onClick={() => { setFilters(DEFAULT_FILTERS); setActiveFilter("total"); }}
              className="text-sm font-semibold text-primary hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInquiries.map(inq => (
            <InquiryCard
              key={inq._id}
              inquiry={inq}
              isUpdating={isUpdating}
              formatPrice={(p: any) => `₹${Number(p || 0).toLocaleString("en-IN")}`}
              getStatusStyles={getStatusStyles}
              onOpen={(data: any) => { setSelectedInquiry(data); setIsModalOpen(true); }}
              onUpdateStatus={handleUpdateStatus}
              onDelete={(data: any) => { setInquiryToDelete(data); setIsDeleteDialogOpen(true); }}
            />
          ))}
        </div>
      )}

      {/* ── Dialogs ── */}
      <InquiryDetailDialog
        open={isModalOpen}
        setOpen={setIsModalOpen}
        inquiry={selectedInquiry}
        statusStyles={getStatusStyles(selectedInquiry?.status)}
        formatPrice={(p: any) => `₹${p?.toLocaleString()}`}
        formatDate={(d: any) => new Date(d).toLocaleDateString()}
        onUpdateStatus={handleUpdateStatus}
        onDelete={(data: any) => { setIsModalOpen(false); setInquiryToDelete(data); setIsDeleteDialogOpen(true); }}
      />

      <DeleteInquiryDialog
        open={isDeleteDialogOpen}
        setOpen={setIsDeleteDialogOpen}
        inquiry={inquiryToDelete}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default InquiryLeads;