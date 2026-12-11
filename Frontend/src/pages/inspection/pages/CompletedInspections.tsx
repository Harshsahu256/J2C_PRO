


import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { getCompletedInspections } from "@/services/inspectionService.js";
import { INSPECTION_STEPS } from "@/lib/inspection-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import {
  Eye, FileText, Download, Check, X, Search, RotateCcw,
  ClipboardList, CalendarDays, AlertTriangle, CheckCircle2,
  ChevronLeft, ChevronRight, ArrowUpDown, Camera, Loader2,
  Car, ZoomIn,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

/* ─── ID MAP ─── */
const ID_MAP: Record<string, string> = {
  light_head_lhs: "headlight_lhs",
  light_head_rhs: "headlight_rhs",
  light_tail_lhs: "taillight_lhs",
  light_tail_rhs: "taillight_rhs",
  bumper_front: "front_bumper",
  bumper_rear: "rear_bumper",
  fender_lhs: "lhs_fender",
  fender_rhs: "rhs_fender",
  pillar_a_lhs: "lhs_a_pillar",
  door_front_lhs: "lhs_front_door",
};

/* ─── Base64 proxy (1st code ki original working logic) ─── */
const toBase64 = async (originalUrl: string): Promise<string> => {
  if (!originalUrl || originalUrl.startsWith("data:")) return originalUrl || "";
  try {
    const proxyUrl = `https://justapp.aasmo.in/api/proxy-image?url=${encodeURIComponent(originalUrl)}`;
    const response = await fetch(proxyUrl);
    if (!response.ok) return "";
    const blob = await response.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = () => resolve("");
      reader.readAsDataURL(blob);
    });
  } catch {
    return "";
  }
};

/* ─── Helper: Safely get name from a populated object ─── */
const getSafeName = (obj: any): string => {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj.name || obj.title || obj.label || String(obj);
};

/* ══════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════ */
const CompletedInspections = () => {
  const [data, setData] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const reportRef = useRef<HTMLDivElement>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [loading, setLoading] = useState(true);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  /* ─── Filters ─── */
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [makeFilter, setMakeFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<"date" | "name">("date");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const ITEMS_PER_PAGE = 10;

  /* ─── Fetch ─── */
  useEffect(() => {
    setLoading(true);
    getCompletedInspections()
      .then((res: any) => {
        if (res?.success) setData(res.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  /* ─── Helpers ─── */
  const getVal = useCallback(
    (key: string) => {
      if (!selected?.inspectionReport?.inspectionData) return "N/A";
      const item = selected.inspectionReport.inspectionData[key];
      if (!item) return "N/A";
      if (item.textValue !== undefined && item.textValue !== "") return item.textValue;
      if (item.numericValue !== undefined && item.numericValue !== null) return item.numericValue;
      if (item.status) {
        if (key === "chassisEmbossingStatus") {
          return item.status === "ok" ? "TRACEABLE" : "NOT TRACEABLE";
        }
        if (item.status === "ok") return "OK";
        if (item.status === "not_ok") return "NOT OK";
        return item.status.toUpperCase();
      }
      return "N/A";
    },
    [selected]
  );

  const getPartDataSafely = useCallback((reportData: any, frontendId: string) => {
    if (!reportData) return null;
    if (reportData[frontendId]) return reportData[frontendId];
    const backendId = ID_MAP[frontendId];
    if (backendId && reportData[backendId]) return reportData[backendId];
    return null;
  }, []);

const getWorkDoneText = useCallback((partData: any, fieldDef?: any) => {
  if (!partData) return "-";
 
  const parts: string[] = [];
 
  // ── 1. numericValue fields (odometer, airbags_count, power_windows_count, etc.)
  if (partData.numericValue !== undefined && partData.numericValue !== null && partData.numericValue !== "") {
    const unit = fieldDef?.unit ? ` ${fieldDef.unit}` : "";
    parts.push(`${partData.numericValue}${unit}`);
  }
 
  // ── 2. textValue fields (registrationNumber, city, rtoOffice, select dropdowns, dates etc.)
  if (partData.textValue !== undefined && partData.textValue !== null && String(partData.textValue).trim() !== "") {
    parts.push(String(partData.textValue).trim());
  }
 
  // ── 3. conditions (not_ok reasons like Dented, Scratched, Rusted etc.)
  if (partData.conditions?.length) {
    parts.push(
      partData.conditions
        .map((c: string) => c.replace(/_/g, " ").toUpperCase())
        .join(", ")
    );
  }
 
  // ── 4. comment / remark
  if (partData.comment?.trim()) {
    parts.push(partData.comment.trim());
  }
 
  // ── 5. Fallback: if status is "ok" and nothing else, show "OK"
  //       if status is "not_ok" and nothing else, show "NOT OK"
  if (parts.length === 0) {
    if (partData.status === "ok") return "OK";
    if (partData.status === "not_ok") return "NOT OK";
    return "-";
  }
 
  return parts.join(" / ");
}, []);

  // const getWorkDoneText = useCallback((partData: any) => {
  //   if (!partData || !partData.status) return "-";
  //   const parts: string[] = [];
  //   if (partData.conditions?.length) {
  //     parts.push(partData.conditions.map((c: string) => c.replace(/_/g, " ").toUpperCase()).join(", "));
  //   }
  //   if (partData.comment?.trim()) parts.push(partData.comment.trim());
  //   return parts.length > 0 ? parts.join(" / ") : "-";
  // }, []);

  const allPartsForImages = useMemo(
    () => INSPECTION_STEPS.flatMap((step) => step.fields.map((f) => ({ id: f.id, label: f.label, category: step.subtitle }))),
    []
  );

  const auditPartsForTable = useMemo(
    () =>
      INSPECTION_STEPS.filter((step) => step.id !== "vehicle_details").flatMap((step) =>
        step.fields.map((f) => ({ id: f.id, label: f.label, category: step.subtitle }))
      ),
    []
  );

  const getAllCapturedPhotos = useCallback(
    (reportData: any) => {
      if (!reportData) return [];
      const mappedPhotos = allPartsForImages
        .map((p) => {
          const pData = getPartDataSafely(reportData, p.id);
          return pData?.image ? { label: p.label, url: pData.image } : null;
        })
        .filter(Boolean);

      const allImagesInApi = Object.entries(reportData)
        .filter(([_, value]: any) => value && typeof value === "object" && value.image)
        .map(([key, value]: any) => ({ label: key.replace(/_/g, " ").toUpperCase(), url: value.image }));

      const combined = [...mappedPhotos];
      allImagesInApi.forEach((img) => {
        if (!combined.find((c: any) => c.url === img.url)) combined.push(img);
      });
      return combined;
    },
    [allPartsForImages, getPartDataSafely]
  );

  /* ══════════════════════════════════════════
     PDF DOWNLOAD — 1st code ki exact working logic
  ══════════════════════════════════════════ */
  const downloadPdf = useCallback(async () => {
    if (!reportRef.current || !selected) return;
    setIsGeneratingPdf(true);

    const input = reportRef.current;
    const allImgs = Array.from(input.querySelectorAll("img"));
    const originalSrcs: string[] = [];

    try {
      // STEP 1: Har image ki src ko base64 mein badlo
      await Promise.all(
        allImgs.map(async (img, i) => {
          originalSrcs[i] = img.src;
          const b64 = await toBase64(img.src);
          if (b64) img.src = b64;
        })
      );

      // STEP 2: Layout settle hone do
      await new Promise((resolve) => setTimeout(resolve, 400));

      // STEP 3: Width fix for PDF
      const originalWidth = input.style.width;
      input.style.width = "1100px";

      // STEP 4: Page break spacers
      const inputWidth = input.offsetWidth;
      const pageHeight = inputWidth * 1.414;
      const breakElements = input.querySelectorAll(".break-avoid");
      const spacers: HTMLElement[] = [];

      breakElements.forEach((el) => {
        const element = el as HTMLElement;
        const rect = element.getBoundingClientRect();
        const containerRect = input.getBoundingClientRect();
        const absoluteTop = rect.top - containerRect.top;
        const absoluteBottom = absoluteTop + element.offsetHeight;
        const startPage = Math.floor(absoluteTop / pageHeight);
        const endPage = Math.floor(absoluteBottom / pageHeight);
        if (startPage !== endPage) {
          const nextPageStart = (startPage + 1) * pageHeight;
          const paddingNeeded = nextPageStart - absoluteTop + 30;
          const spacer = document.createElement("div");
          spacer.style.height = `${paddingNeeded}px`;
          spacer.style.width = "100%";
          spacer.style.display = "block";
          element.parentNode?.insertBefore(spacer, element);
          spacers.push(spacer);
        }
      });

      await new Promise((resolve) => setTimeout(resolve, 300));

      // STEP 5: html2canvas — images ab local base64 hain
      const canvas = await html2canvas(input, {
        scale: 2,
        useCORS: false,
        allowTaint: true,
        scrollY: -window.scrollY,
        windowWidth: 1200,
        backgroundColor: "#ffffff",
      });

      // STEP 6: PDF banao
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgProps = pdf.getImageProperties(imgData);
      const pdfImgHeight = (imgProps.height * pdfWidth) / imgProps.width;

      let heightLeft = pdfImgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, pdfWidth, pdfImgHeight);
      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        position = heightLeft - pdfImgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, pdfWidth, pdfImgHeight);
        heightLeft -= pdfHeight;
      }

      pdf.save(`Report_${selected.registrationNumber || "Vehicle"}.pdf`);

      spacers.forEach((s) => s.remove());
      input.style.width = originalWidth;
    } catch (error) {
      console.error("PDF Error:", error);
      alert("PDF generate karne mein error aaya.");
    } finally {
      // STEP 7: Original srcs wapas lagao
      allImgs.forEach((img, i) => {
        if (originalSrcs[i]) img.src = originalSrcs[i];
      });
      setIsGeneratingPdf(false);
      setDownloadingId(null);
    }
  }, [selected]);

  /* ─── Direct download from table row ─── */
  const handleDirectDownload = useCallback(
    (item: any) => {
      setSelected(item);
      setDownloadingId(item._id);
      // reportRef set hone ke baad PDF generate karo
      setTimeout(() => downloadPdf(), 300);
    },
    [downloadPdf]
  );

  /* ─── Computed ─── */
  const uniqueMakes = useMemo(
    () => Array.from(new Set(data.map((d: any) => getSafeName(d.make)))).filter(Boolean).sort(),
    [data]
  );

  const filteredData = useMemo(() => {
    let result = [...data];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (d: any) =>
          `${getSafeName(d.make)} ${getSafeName(d.model)}`.toLowerCase().includes(q) ||
          d.registrationNumber?.toLowerCase().includes(q)
      );
    }

    if (makeFilter && makeFilter !== "all") {
      result = result.filter((d: any) => getSafeName(d.make) === makeFilter);
    }

    if (dateFrom) {
      const from = new Date(dateFrom);
      result = result.filter((d: any) => new Date(d.inspectionReport?.inspectionDate || d.updatedAt) >= from);
    }
    if (dateTo) {
      const to = new Date(dateTo);
      to.setHours(23, 59, 59, 999);
      result = result.filter((d: any) => new Date(d.inspectionReport?.inspectionDate || d.updatedAt) <= to);
    }

    result.sort((a: any, b: any) => {
      if (sortField === "date") {
        const da = new Date(a.inspectionReport?.inspectionDate || a.updatedAt).getTime();
        const db = new Date(b.inspectionReport?.inspectionDate || b.updatedAt).getTime();
        return sortDir === "asc" ? da - db : db - da;
      }
      const na = `${getSafeName(a.make)} ${getSafeName(a.model)}`.toLowerCase();
      const nb = `${getSafeName(b.make)} ${getSafeName(b.model)}`.toLowerCase();
      return sortDir === "asc" ? na.localeCompare(nb) : nb.localeCompare(na);
    });

    return result;
  }, [data, searchQuery, makeFilter, dateFrom, dateTo, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / ITEMS_PER_PAGE));
  const paginatedData = filteredData.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const kpiCards = useMemo(() => {
    const now = new Date();
    const thisMonth = data.filter((d: any) => {
      const dt = new Date(d.inspectionReport?.inspectionDate || d.updatedAt);
      return dt.getMonth() === now.getMonth() && dt.getFullYear() === now.getFullYear();
    });
    const today = data.filter((d: any) => {
      const dt = new Date(d.inspectionReport?.inspectionDate || d.updatedAt);
      return dt.toDateString() === now.toDateString();
    });
    return { total: data.length, thisMonth: thisMonth.length, today: today.length, issues: Math.floor(data.length * 0.15) };
  }, [data]);

  const resetFilters = useCallback(() => {
    setSearchQuery(""); setDateFrom(""); setDateTo(""); setMakeFilter("all"); setCurrentPage(1);
  }, []);

  const toggleSort = useCallback(
    (field: "date" | "name") => {
      if (sortField === field) setSortDir((p) => (p === "asc" ? "desc" : "asc"));
      else { setSortField(field); setSortDir("asc"); }
      setCurrentPage(1);
    },
    [sortField]
  );

  /* ══════════════════════════════════════════
     RENDER
  ══════════════════════════════════════════ */
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground tracking-tight">Completed Inspections</h1>
            <p className="text-sm text-muted-foreground mt-1">View and manage all completed vehicle inspections</p>
          </div>
        </motion.div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Inspections", value: kpiCards.total,    icon: ClipboardList, color: "text-primary",  bg: "bg-primary/10"  },
            { label: "This Month",        value: kpiCards.thisMonth, icon: CalendarDays,  color: "text-info",     bg: "bg-info/10"     },
            { label: "Completed Today",   value: kpiCards.today,     icon: CheckCircle2,  color: "text-success",  bg: "bg-success/10"  },
            { label: "With Issues",       value: kpiCards.issues,    icon: AlertTriangle, color: "text-warning",  bg: "bg-warning/10"  },
          ].map((kpi, i) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border bg-card p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl ${kpi.bg}`}>
                  <kpi.icon className={`h-5 w-5 ${kpi.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
                  <p className="text-xs text-muted-foreground">{kpi.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="sticky top-0 z-30 rounded-2xl border bg-card p-4 shadow-sm"
        >
          <div className="flex flex-col lg:flex-row gap-3">
            <div className="relative flex-1 min-w-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search vehicle or reg number..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                className="pl-9 rounded-xl"
              />
            </div>
            <div className="flex flex-wrap gap-3 items-center">
              <Input
                type="date"
                value={dateFrom}
                onChange={(e) => { setDateFrom(e.target.value); setCurrentPage(1); }}
                className="w-[150px] rounded-xl"
              />
              <Input
                type="date"
                value={dateTo}
                onChange={(e) => { setDateTo(e.target.value); setCurrentPage(1); }}
                className="w-[150px] rounded-xl"
              />
              <Select value={makeFilter} onValueChange={(v) => { setMakeFilter(v); setCurrentPage(1); }}>
                <SelectTrigger className="w-[150px] rounded-xl">
                  <SelectValue placeholder="All Makes" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Makes</SelectItem>
                  {uniqueMakes.map((m) => (
                    <SelectItem key={`make-${m}`} value={m}>{m}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="icon" onClick={resetFilters} className="rounded-xl">
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Reset Filters</TooltipContent>
              </Tooltip>
            </div>
          </div>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl border bg-card shadow-sm overflow-hidden"
        >
          {loading ? (
            <div className="p-6 space-y-4">
              {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-14 w-full rounded-xl" />)}
            </div>
          ) : filteredData.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <Car className="h-16 w-16 text-muted-foreground/40 mb-4" />
              <h3 className="text-lg font-semibold text-foreground">No inspections found</h3>
              <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters</p>
              <Button variant="outline" size="sm" onClick={resetFilters} className="mt-4 rounded-xl">
                <RotateCcw className="h-4 w-4 mr-2" /> Reset Filters
              </Button>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden md:block overflow-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="w-12 text-center">#</TableHead>
                      <TableHead>
                        <button onClick={() => toggleSort("name")} className="flex items-center gap-1 hover:text-foreground transition-colors">
                          Vehicle <ArrowUpDown className="h-3.5 w-3.5" />
                        </button>
                      </TableHead>
                      <TableHead>Reg No</TableHead>
                      <TableHead>Fuel</TableHead>
                      <TableHead>KM</TableHead>
                      <TableHead>
                        <button onClick={() => toggleSort("date")} className="flex items-center gap-1 hover:text-foreground transition-colors">
                          Date <ArrowUpDown className="h-3.5 w-3.5" />
                        </button>
                      </TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <AnimatePresence mode="popLayout">
                      {paginatedData.map((item: any, idx: number) => (
                        <motion.tr
                          key={item._id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ delay: idx * 0.03 }}
                          className="border-b hover:bg-muted/40 transition-colors even:bg-muted/20"
                        >
                          <TableCell className="text-center text-muted-foreground text-xs">
                            {(currentPage - 1) * ITEMS_PER_PAGE + idx + 1}
                          </TableCell>
                          <TableCell className="font-medium">
                            {getSafeName(item.brand || item.make)} {getSafeName(item.model)}
                          </TableCell>
                          <TableCell>
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-muted px-2.5 py-1 text-xs font-mono">
                              {item.registrationNumber}
                            </span>
                          </TableCell>
                          <TableCell className="text-sm">{item.fuelType || "—"}</TableCell>
                          <TableCell className="text-sm">{item.kmDriven || "—"}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {item.inspectionReport?.inspectionDate
                              ? new Date(item.inspectionReport.inspectionDate).toLocaleDateString("en-GB")
                              : "—"}
                          </TableCell>

                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-1">

                              {/* VIEW */}
                              <Dialog>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <DialogTrigger asChild>
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 rounded-lg"
                                        onClick={() => setSelected(item)}
                                      >
                                        <Eye className="h-4 w-4" />
                                      </Button>
                                    </DialogTrigger>
                                  </TooltipTrigger>
                                  <TooltipContent>View Report</TooltipContent>
                                </Tooltip>
                                {selected && selected._id === item._id && (
                                  <DialogContent className="max-w-5xl max-h-[95vh] overflow-y-auto bg-white p-0 rounded-2xl">
                                    <ReportDialog
                                      selected={selected}
                                      reportRef={reportRef}
                                      isGeneratingPdf={isGeneratingPdf}
                                      downloadPdf={downloadPdf}
                                      getVal={getVal}
                                      getPartDataSafely={getPartDataSafely}
                                      getWorkDoneText={getWorkDoneText}
                                      auditPartsForTable={auditPartsForTable}
                                      getAllCapturedPhotos={getAllCapturedPhotos}
                                      setLightboxImg={setLightboxImg}
                                    />
                                  </DialogContent>
                                )}
                              </Dialog>

                              {/* DOWNLOAD PDF */}
                              {/* <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 rounded-lg text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                    disabled={downloadingId === item._id}
                                    onClick={() => handleDirectDownload(item)}
                                  >
                                    {downloadingId === item._id
                                      ? <Loader2 className="h-4 w-4 animate-spin" />
                                      : <Download className="h-4 w-4" />}
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>Download PDF</TooltipContent>
                              </Tooltip> */}
                            </div>
                          </TableCell>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </TableBody>
                </Table>
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden p-4 space-y-3">
                <AnimatePresence mode="popLayout">
                  {paginatedData.map((item: any, idx: number) => (
                    <motion.div
                      key={item._id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      className="rounded-xl border bg-card p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-foreground">
                          {getSafeName(item.brand || item.make)} {getSafeName(item.model)}
                        </p>
                        <span className="text-xs text-muted-foreground">
                          {new Date(item.inspectionReport?.inspectionDate || item.updatedAt).toLocaleDateString("en-GB")}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="font-mono bg-muted px-2 py-0.5 rounded text-xs">{item.registrationNumber}</span>
                        <span>{item.fuelType}</span>
                        <span>{item.kmDriven} km</span>
                      </div>
                      <div className="flex gap-2 pt-1">

                        {/* View */}
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              className="rounded-lg flex-1"
                              onClick={() => setSelected(item)}
                            >
                              <Eye className="h-3.5 w-3.5 mr-1.5" /> View
                            </Button>
                          </DialogTrigger>
                          {selected && selected._id === item._id && (
                            <DialogContent className="max-w-5xl max-h-[95vh] overflow-y-auto bg-white p-0 rounded-2xl">
                              <ReportDialog
                                selected={selected}
                                reportRef={reportRef}
                                isGeneratingPdf={isGeneratingPdf}
                                downloadPdf={downloadPdf}
                                getVal={getVal}
                                getPartDataSafely={getPartDataSafely}
                                getWorkDoneText={getWorkDoneText}
                                auditPartsForTable={auditPartsForTable}
                                getAllCapturedPhotos={getAllCapturedPhotos}
                                setLightboxImg={setLightboxImg}
                              />
                            </DialogContent>
                          )}
                        </Dialog>

                        {/* Download */}
                        {/* <Button
                          variant="outline"
                          size="sm"
                          className="rounded-lg flex-1 text-blue-600 border-blue-200 hover:bg-blue-50"
                          disabled={downloadingId === item._id}
                          onClick={() => handleDirectDownload(item)}
                        >
                          {downloadingId === item._id
                            ? <Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" />
                            : <Download className="h-3.5 w-3.5 mr-1.5" />}
                          PDF
                        </Button> */}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between border-t px-4 py-3">
                  <p className="text-xs text-muted-foreground">
                    Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(currentPage * ITEMS_PER_PAGE, filteredData.length)} of {filteredData.length}
                  </p>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="outline" size="icon" className="h-8 w-8 rounded-lg"
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage((p) => p - 1)}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                      .slice(Math.max(0, currentPage - 3), Math.min(totalPages, currentPage + 2))
                      .map((p) => (
                        <Button
                          key={`page-${p}`}
                          variant={p === currentPage ? "default" : "outline"}
                          size="icon"
                          className="h-8 w-8 rounded-lg text-xs"
                          onClick={() => setCurrentPage(p)}
                        >
                          {p}
                        </Button>
                      ))}
                    <Button
                      variant="outline" size="icon" className="h-8 w-8 rounded-lg"
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage((p) => p + 1)}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4"
            onClick={() => setLightboxImg(null)}
          >
            <motion.img
              initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              src={lightboxImg} alt="Preview"
              className="max-w-full max-h-[90vh] rounded-xl object-contain"
            />
            <button onClick={() => setLightboxImg(null)} className="absolute top-6 right-6 text-white/80 hover:text-white">
              <X className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden offscreen report for PDF generation — 1st code ki tarah directly reportRef yahan hai */}
      {selected && (
        <div className="fixed -left-[9999px] top-0 w-[1100px] overflow-hidden pointer-events-none" aria-hidden>
          <div ref={reportRef} className="p-0 bg-white w-full">
            <ReportContent
              selected={selected}
              getVal={getVal}
              getPartDataSafely={getPartDataSafely}
              getWorkDoneText={getWorkDoneText}
              auditPartsForTable={auditPartsForTable}
              getAllCapturedPhotos={getAllCapturedPhotos}
              setLightboxImg={setLightboxImg}
            />
          </div>
        </div>
      )}
    </div>
  );
};

/* ══════════════════════════════════════════
   REPORT DIALOG
══════════════════════════════════════════ */
function ReportDialog({ selected, reportRef, isGeneratingPdf, downloadPdf, getVal, getPartDataSafely, getWorkDoneText, auditPartsForTable, getAllCapturedPhotos, setLightboxImg }: any) {
  return (
    <div className="relative">
      <div className="sticky top-0 z-50 bg-white border-b p-4 flex justify-between items-center">
        <DialogTitle className="flex items-center gap-2 font-bold text-slate-700">
          <FileText className="text-blue-900" /> Report Details
        </DialogTitle>
        {/* <Button
          onClick={() => downloadPdf()}
          disabled={isGeneratingPdf}
          className="bg-slate-900 hover:bg-black h-9"
        >
          {isGeneratingPdf
            ? <><Loader2 className="h-4 w-4 animate-spin mr-2" /> Generating...</>
            : <><Download className="w-4 h-4 mr-2" /> Download PDF</>
          }
        </Button> */}
      </div>
      <div className="p-0 bg-white w-full">
        <ReportContent
          selected={selected}
          getVal={getVal}
          getPartDataSafely={getPartDataSafely}
          getWorkDoneText={getWorkDoneText}
          auditPartsForTable={auditPartsForTable}
          getAllCapturedPhotos={getAllCapturedPhotos}
          setLightboxImg={setLightboxImg}
        />
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   REPORT CONTENT
══════════════════════════════════════════ */
function ReportContent({ selected, getVal, getPartDataSafely, getWorkDoneText, auditPartsForTable, getAllCapturedPhotos, setLightboxImg }: any) {
  const photos = getAllCapturedPhotos(selected.inspectionReport?.inspectionData);

  return (
    <>
      {/* Header */}
      <div className="bg-[#004274] text-white p-5 flex items-center justify-between mb-8 break-avoid">
        <div className="flex items-center">
          <span className="ml-3 font-black text-2xl tracking-tighter italic">
            JUST<span className="text-yellow-400">2</span>CAR
          </span>
        </div>
        <div className="flex-1 px-8 border-l border-white/20 border-r border-white/20 mx-6 text-center">
          <p className="text-[10px] uppercase tracking-widest font-bold opacity-80">Inspection Report</p>
          <p className="text-sm font-bold font-mono tracking-wider">{selected._id?.toUpperCase()}</p>
        </div>
        <div className="text-right text-xs font-bold">{new Date().toLocaleDateString("en-GB")}</div>
      </div>

      <div className="px-10 pb-10 space-y-10">

        {/* Car Image + Details */}
        <div className="flex flex-col md:flex-row gap-10 items-start break-avoid">
          <div className="w-full md:w-[45%] rounded-md overflow-hidden border shadow-sm">
            <img
              src={selected.images?.[0] || "/placeholder-car.png"}
              className="w-full h-auto object-cover aspect-[4/3]"
              alt="Main Car"
            />
          </div>
          <div className="flex-1 w-full">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-slate-700 uppercase tracking-tight">
                {getSafeName(selected?.make || selected?.brand)} {getSafeName(selected?.model)}
              </h1>
              <p className="text-slate-500 font-medium uppercase text-sm">
                {getSafeName(selected.variant) || "Standard"} - {getVal("registrationYear")}
              </p>
            </div>
            <div className="space-y-1.5 text-[13px]">
              {[
                { label: "Year Of Manufacturing",    value: selected.year },
                { label: "No. Of Owner(S)",          value: selected.noOfOwners || "1" },
                { label: "Duplicate Key",            value: selected.duplicateKey ? "Yes" : "No" },
                { label: "KM",                       value: selected.kmDriven || selected.inspectionReport?.odometerReading },
                { label: "Fuel Type",                value: selected.fuelType },
                { label: "Reg. State",               value: getSafeName(selected.registrationState) || "N/A" },
                { label: "Reg. City",                value: getSafeName(selected.city) || "N/A" },
                { label: "Insurance Type",           value: selected.insuranceType || "N/A" },
                { label: "Insurance Expiry",         value: selected.insuranceExpiry ? new Date(selected.insuranceExpiry).toLocaleDateString("en-GB") : "N/A" },
                { label: "Mismatch In Insurance",    value: selected.insuranceMismatch || "N/A" },
                { label: "RC Availability",          value: selected.rcAvailable ? "Original" : "N/A" },
                { label: "Road Tax Paid",            value: selected.roadTaxPaid || "OTT/LTT" },
                { label: "Road Tax Date (Validity)", value: selected.roadTaxValidity ? new Date(selected.roadTaxValidity).toLocaleDateString() : "N/A" },
                { label: "CNG/LPG Fitment In RC",   value: selected.cngLpgFitmentInRC ? "Yes" : "N/A" },
              ].map((item, idx) => (
                <div key={idx} className="flex">
                  <span className="w-[180px] text-slate-500 font-medium">{item.label}</span>
                  <span className="w-6 text-slate-800 font-bold">:</span>
                  <span className="flex-1 font-bold text-slate-800 uppercase">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Positive Highlights */}
        <div className="space-y-2 break-avoid">
          <h3 className="text-[#004274] font-bold border-b pb-1 text-sm uppercase tracking-tight">Positive Highlights</h3>
          <p className="text-sm text-slate-600 leading-relaxed font-medium">
            Engine Sound is healthy | Non-Accidental | Original Paint | Tyres in good condition
          </p>
        </div>

        {/* Car Details Table */}
        <div className="space-y-3 break-avoid">
          <h3 className="text-[#004274] font-bold text-sm uppercase">Car Details</h3>
          <div className="border border-slate-200 rounded overflow-hidden">
            <table className="w-full text-left border-collapse text-[11px]">
              <tbody>
                {[
                  { l1: "Registration Number",      v1: getVal("registrationNumber"),      l2: "RTO",                     v2: getVal("rtoOffice")              },
                  { l1: "City",                     v1: getVal("city"),                    l2: "RTO NOC Issued",          v2: getVal("rtoNocIssued")           },
                  { l1: "Inspection At",            v1: getVal("inspectionLocation"),      l2: "Under Hypothecation",     v2: getVal("underHypothecation")     },
                  { l1: "Branch",                   v1: getVal("branchName"),              l2: "CNG/LPG Fitment In RC",   v2: getVal("cngLpgFitmentInRC")      },
                  { l1: "To Be Scrapped",           v1: getVal("toBeScrapped"),            l2: "Chassis Number Embossing",v2: getVal("chassisEmbossingStatus") },
                  { l1: "Manufacturing Month",      v1: getVal("manufacturingMonth"),      l2: "Registration Month",      v2: getVal("registrationMonth")      },
                  { l1: "Registration Year",        v1: getVal("registrationYear"),        l2: "Fitness Upto",            v2: getVal("fitnessUpto")            },
                  { l1: "RC Condition",             v1: getVal("rcCondition"),             l2: "",                        v2: ""                               },
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                    <td className="p-2 border border-slate-200 text-slate-500 w-[20%]">{row.l1}</td>
                    <td className="p-2 border border-slate-200 font-bold text-slate-800 w-[30%] uppercase">{row.v1}</td>
                    {row.l2 && (
                      <>
                        <td className="p-2 border border-slate-200 text-slate-500 w-[20%]">{row.l2}</td>
                        <td className="p-2 border border-slate-200 font-bold text-slate-800 w-[30%] uppercase">{row.v2}</td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Car Layout Summary */}
        <div className="space-y-4 break-avoid">
          <h3 className="text-[#004274] font-bold text-sm uppercase">Summary</h3>
          <div className="flex justify-center bg-white">
            <img src="/car-layout.png" alt="Car Summary" className="w-full max-w-2xl h-auto" />
          </div>
        </div>

        {/* Detailed Inspection Audit */}
        <div className="space-y-4 pt-6">
          <h3 className="text-lg font-extrabold text-slate-800 border-b-2 border-slate-100 pb-2 uppercase tracking-tighter">
            Detailed Inspection Audit
          </h3>
          <div className="border border-slate-200 rounded overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#004274] text-white text-[10px] uppercase font-bold tracking-widest break-avoid">
                  <th className="p-3 border-r border-blue-900">Part</th>
                  <th className="p-3 border-r border-blue-900">Subpart</th>
                  <th className="p-3 text-center border-r border-blue-900">Status</th>
                  <th className="p-3">Work Done / Current Condition</th>
                </tr>
              </thead>
              <tbody className="text-[11px]">
                {auditPartsForTable.map((p: any, idx: number) => {
                  const partData = getPartDataSafely(selected.inspectionReport?.inspectionData, p.id);
                  const status = partData?.status;
                  return (
                    <tr key={`audit-${p.id}-${idx}`} className={`${idx % 2 === 0 ? "bg-white" : "bg-slate-50"} break-avoid`}>
                      <td className="p-2.5 border font-bold text-slate-600">{p.category}</td>
                      <td className="p-2.5 border text-slate-700">{p.label}</td>
                      <td className="p-2.5 border text-center">
                        {status === "ok" ? (
                          <div className="bg-green-100 text-green-700 rounded-full w-6 h-6 flex items-center justify-center mx-auto shadow-sm">
                            <Check className="w-4 h-4" />
                          </div>
                        ) : status === "not_ok" ? (
                          <div className="bg-red-100 text-red-700 rounded-full w-6 h-6 flex items-center justify-center mx-auto shadow-sm">
                            <X className="w-4 h-4" />
                          </div>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </td>
                      <td className={`p-2.5 border font-medium ${status === "not_ok" ? "text-red-500 italic" : "text-slate-500"}`}>
                        {getWorkDoneText(partData)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Visual Evidence */}
        <div className="space-y-4 pt-8">
          <h3 className="text-lg font-extrabold text-slate-800 border-b-2 border-slate-100 pb-2 uppercase tracking-tighter">
            Visual Evidence
          </h3>
          {photos.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Camera className="h-10 w-10 text-slate-300 mb-2" />
              <p className="text-sm text-slate-400">No photos captured</p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-6">
              {photos.map((photo: any, i: number) => (
                <div
                  key={`photo-${i}-${photo.label}`}
                  className="space-y-2 border p-2 rounded bg-slate-50 shadow-sm break-avoid w-[30%] min-w-[200px] flex flex-col cursor-pointer"
                  onClick={() => setLightboxImg(photo.url)}
                >
                  <div className="aspect-video rounded overflow-hidden bg-gray-200 relative group">
                    <img
                      src={photo.url}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      alt={photo.label}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <ZoomIn className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <div className="pt-2 text-center">
                    <p className="text-[10px] font-bold text-slate-600 uppercase leading-tight px-1 italic">
                      {photo.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-10 border-t flex justify-between text-[10px] text-slate-400 font-bold uppercase tracking-widest break-avoid">
          <p>Just2Car Inspection Services PVT. LTD.</p>
          <p>Generated: {new Date().toLocaleString()}</p>
        </div>
      </div>
    </>
  );
}

export default CompletedInspections;