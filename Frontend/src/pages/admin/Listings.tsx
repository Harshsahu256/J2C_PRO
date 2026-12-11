

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Car,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  CheckCircle,
  XCircle,
  Trash2,
  RefreshCw,
  MapPin,
  Calendar,
  User,
  Building2,
  Fuel,
  Gauge,
  Settings,
  Phone,
  Mail,
  Clock,
  FileCheck,
  Camera,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  IndianRupee,
  Loader2,
  Maximize2,
  X,
    BadgeCheck,
  Receipt,
  Printer,
} from "lucide-react";
import { useSearchParams } from "react-router-dom";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";

// --- API IMPORTS ---
import { 
  getAllCarListingsAdmin, 
  getSingleCarListingAdmin, 
  updateCarListingStatusAdmin, 
  overrideCarListingAdmin, 
  deleteCarListingAdmin ,
  adminMarkCarAsSold          
} from "@/services/adminService.js";

// Types Interface
interface CarListing {
  id: string;      
  _id?: string;
  title: string;
  brand?: string;
  model?: string;
  variant?: string;
  year?: number;
  price?: number;
  mileage?: number;
  fuelType?: string;
  transmission?: string;
  color?: string;
  registrationNumber?: string;
  status: string;         
  rawStatus: string;      
  city?: any;
  district?: any;
  state?: any;
  sellerType?: string;
  sellerName?: string;
  sellerPhone?: string;
  sellerEmail?: string;
  franchiseId?: string | null;
  franchiseName?: string | null;
  images?: string[];
  createdAt?: string;
  inspectionStatus?: string;
  rejectionReason?: string;
  inspectionTimeline?: { step: string; date: string | null; completed: boolean }[];
  soldDate?: string;
    soldPrice?: number;
  soldRemarks?: string;
  buyerDetails?: any;
  paymentDetails?: any;
}

const cities = ["All Cities", "Mumbai", "Delhi", "Bangalore", "Chennai", "Ahmedabad", "Lucknow", "Pune", "Jaipur", "Indore"];
const statuses = ["All Status", "pending", "approved", "live", "rejected", "sold"];

const sellerTypes = ["All Sellers", "individual", "franchise"];

const PENDING_RAW_STATUSES = ["pending_verification", "user_accepted", "assigned", "scheduled", "pending"];

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=400";

const ID_PROOF_TYPES = ["Aadhaar", "Driving Licence", "Passport", "Voter ID", "PAN Card"];
const PAYMENT_METHODS = ["Cash", "Finance/Loan", "Walk-in Deal", "Bank Transfer", "UPI", "Cheque", "DD (Demand Draft)"];

const EMPTY_SELL_FORM = {
  soldPrice: "",
  buyerName: "",
  buyerContact: "",
  buyerIdProofType: "",
  paymentMethod: "",
  paymentReference: "",
  remarks: "",
  idProofFile: null as File | null,
};


const CarListingManagement = () => {
  // State Management
  const [listings, setListings] = useState<CarListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  
  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [cityFilter, setCityFilter] = useState("All Cities");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [sellerTypeFilter, setSellerTypeFilter] = useState("All Sellers");
  
  // Selection & Dialogs
  const [selectedCar, setSelectedCar] = useState<CarListing | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<{ type: string; carId: string } | null>(null);
  
  // Pagination  (10 per page)
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 10;
  const [totalRecords, setTotalRecords] = useState(0);

  const [searchParams] = useSearchParams();

  // Image Gallery State
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Mark Sold form
  const [isSellOpen, setIsSellOpen] = useState(false);
  const [sellCar, setSellCar] = useState<CarListing | null>(null);
  const [sellForm, setSellForm] = useState(EMPTY_SELL_FORM);
  const [sellLoading, setSellLoading] = useState(false);

  // Receipt
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [receiptCar, setReceiptCar] = useState<CarListing | null>(null);
  const [receiptLoading, setReceiptLoading] = useState(false);


  // Overall stats (all listings, independent of page/filters)
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    live: 0,
    rejected: 0,
    sold: 0,
  });

  // --- SAFE FORMATTERS ---
  const getSafeText = (val: any) => {
    if (!val) return "";
    if (typeof val === "object") return val.name || val.fullName || val.franchiseName || "";
    return String(val);
  };

  const formatPrice = (price: any) => {
    if (!price || isNaN(Number(price))) return "₹0";
    const numPrice = Number(price);
    if (numPrice >= 10000000) {
      return `${(numPrice / 10000000).toFixed(2)} Cr`;
    } else if (numPrice >= 100000) {
      return `${(numPrice / 100000).toFixed(2)} L`;
    }
    return numPrice.toLocaleString("en-IN");
  };

  const getSafeDate = (dateString: any) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    } catch (e) {
      return "Invalid Date";
    }
  };

  const mapApiStatusToUi = (apiStatus: string) => {
    const statusMap: Record<string, string> = {
      pending_verification: 'pending',
      user_accepted: 'pending',
      assigned: 'pending',
      scheduled: 'pending',
      live: 'live',
      rejected: 'rejected',
      sold: 'sold',
      approved: 'approved'
    };
    return statusMap[apiStatus] || apiStatus || 'pending';
  };

  // --- OVERALL STATS FETCH (no page / no filters) ---
  const fetchStats = useCallback(async () => {
    try {
      const response = await getAllCarListingsAdmin({ page: 1, limit: 10000 });

      // Agar backend overall stats de raha hai to wahi use karo
      if (response?.stats) {
        setStats(response.stats);
        return;
      }

      let rawData: any[] = [];
      if (response && response.data && Array.isArray(response.data)) {
        rawData = response.data;
      } else if (Array.isArray(response)) {
        rawData = response;
      }

      setStats({
        total: response?.pagination?.total || rawData.length,
        pending: rawData.filter((c) => PENDING_RAW_STATUSES.includes(c.status)).length,
        approved: rawData.filter((c) => c.status === "approved").length,
        live: rawData.filter((c) => c.status === "live").length,
        rejected: rawData.filter((c) => c.status === "rejected").length,
        sold: rawData.filter((c) => c.status === "sold").length,
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  // --- API FETCHING (table data) ---
  const fetchListings = useCallback(async () => {
    setLoading(true);
    try {
      const params: any = {
        page: currentPage,
        limit: itemsPerPage,
      };

      if (searchQuery) params.search = searchQuery;
      if (cityFilter !== "All Cities") params.city = cityFilter;
      
      if (statusFilter !== "All Status") {
        params.status = statusFilter === "pending" ? "pending_verification" : statusFilter;
      }
      
      if (sellerTypeFilter !== "All Sellers") params.sellerType = sellerTypeFilter;

      const response = await getAllCarListingsAdmin(params);
      
      let rawData: any[] = [];
      if (response && response.data && Array.isArray(response.data)) {
        rawData = response.data;
      } else if (Array.isArray(response)) {
        rawData = response;
      }

      const mappedData: CarListing[] = rawData.map((item: any) => ({
        id: item._id, 
        title: `${item.year || ""} ${item.brand?.name || ""} ${item.model?.name || ""} ${item.variant || ""}`,
        brand: item.brand?.name,
        model: item.model?.name,
        variant: item.variant,
        year: item.year,
        price: item.expectedPrice,
        mileage: item.kmDriven,
        fuelType: item.fuelType,
        transmission: item.transmission,
        color: "N/A", 
        registrationNumber: item.registrationNumber,
        status: mapApiStatusToUi(item.status),
        rawStatus: item.status,
        city: item.city,
        district: item.city,
        state: item.state,
        sellerType: item.sellerType,
        sellerName: item.sellerName,
        sellerPhone: item.sellerMobile, 
        sellerEmail: item.sellerEmail,
        franchiseId: item.franchise,
        franchiseName: item.isFranchiseListing ? "Franchise Listed" : null,
        images: item.images || [],
        createdAt: item.createdAt,
        inspectionStatus: item.inspectionStatus,
        rejectionReason: item.rejectionReason,
        inspectionTimeline: [
             { step: "Listing Created", date: item.createdAt, completed: true },
             { step: "Inspection Scheduled", date: item.currentinspection?.scheduledDate, completed: !!item.currentinspection },
             { step: "Approved", date: item.approvalDate, completed: !!item.approvalDate },
             { step: "Live", date: item.liveDate, completed: !!item.liveDate },
             { step: "Sold", date: item.soldDate, completed: !!item.soldDate }
        ],
        soldDate: item.soldDate
      }));

      setListings(mappedData);

      if (response && response.pagination) {
        setTotalPages(response.pagination.totalPages || 1);
        setTotalRecords(response.pagination.total || mappedData.length);
      } else {
        setTotalPages(1);
        setTotalRecords(mappedData.length);
      }

      // NOTE: stats yahan set nahi hote ab — fetchStats() overall handle karta hai

    } catch (error) {
      console.error("Error fetching listings:", error);
      toast({
        title: "Error",
        description: "Failed to fetch car listings.",
        variant: "destructive",
      });
      setListings([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, searchQuery, cityFilter, statusFilter, sellerTypeFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchListings();
    }, 500);
    return () => clearTimeout(timer);
  }, [fetchListings]);


  useEffect(() => {
    const statusParam = searchParams.get("status");
    if (statusParam) {
      const validStatuses = ["All Status", "pending", "approved", "live", "rejected", "sold"];
      if (validStatuses.includes(statusParam)) {
        setStatusFilter(statusParam);
      }
    }
  }, []); // Run once on mount

  // --- IMAGE GALLERY HELPERS ---
  const galleryImages: string[] =
    selectedCar?.images && selectedCar.images.length > 0 ? selectedCar.images : [FALLBACK_IMAGE];

  const goPrevImage = useCallback(() => {
    const total = selectedCar?.images && selectedCar.images.length > 0 ? selectedCar.images.length : 1;
    setSelectedImageIndex((i) => (i === 0 ? total - 1 : i - 1));
  }, [selectedCar]);

  const goNextImage = useCallback(() => {
    const total = selectedCar?.images && selectedCar.images.length > 0 ? selectedCar.images.length : 1;
    setSelectedImageIndex((i) => (i === total - 1 ? 0 : i + 1));
  }, [selectedCar]);

  // Keyboard arrows for gallery (only when details popup is open)
  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (isConfirmDialogOpen) return;
      if (e.key === "ArrowLeft") goPrevImage();
      if (e.key === "ArrowRight") goNextImage();
      if (e.key === "Escape" && isLightboxOpen) {
        setIsLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, isConfirmDialogOpen, isLightboxOpen, goPrevImage, goNextImage]);

  // --- FRONTEND SEARCH FILTER ---
  const filteredListings = listings.filter((car) => {
    if (!searchQuery) return true;
    
    const query = searchQuery.toLowerCase();
    const titleMatch = (car.title || "").toLowerCase().includes(query);
    const regMatch = (car.registrationNumber || "").toLowerCase().includes(query);
    const sellerMatch = (car.sellerName || "").toLowerCase().includes(query);
    const yearMatch = (car.year?.toString() || "").includes(query);

    return titleMatch || regMatch || sellerMatch || yearMatch;
  });

  // --- HANDLERS ---
  const handleViewDetails = async (car: CarListing) => {
    if (!car.id) return;

    setSelectedImageIndex(0);
    setIsLightboxOpen(false);
    setSelectedCar(car);
    setIsDrawerOpen(true);

    try {
      const freshData = await getSingleCarListingAdmin(car.id);
      const item = freshData.car || freshData.data || freshData;

      if (item && (item._id || item.id)) {
        const mappedSingle: CarListing = {
            id: item._id || car.id,
            title: (item.year && item.make) 
              ? `${item.year} ${item.make} ${item.model} ${item.variant}`
              : car.title,
            brand: item.brand?.name || car.brand,
            model: item.model?.name || car.model,
            variant: item.variant || car.variant,
            year: item.year || car.year,
            price: item.expectedPrice ?? item.price ?? car.price,
            mileage: item.kmDriven ?? item.mileage ?? car.mileage,
            fuelType: item.fuelType || car.fuelType,
            transmission: item.transmission || car.transmission,
            color: item.color || "N/A", 
            registrationNumber: item.registrationNumber || car.registrationNumber,
            status: item.status ? mapApiStatusToUi(item.status) : car.status,
            rawStatus: item.status || car.rawStatus,
            city: item.city || car.city,
            district: item.city || car.district,
            state: item.state || "N/A",
            sellerType: item.sellerType || car.sellerType,
            sellerName: item.listedBy?.fullName || item.sellerName || car.sellerName,
            sellerPhone: item.listedBy?.phone || item.sellerMobile || car.sellerPhone,
            sellerEmail: item.listedBy?.email || item.sellerEmail || car.sellerEmail,
            franchiseId: item.franchise?._id || item.franchise || car.franchiseId,
            franchiseName: item.franchise?.fullName || (item.isFranchiseListing ? "Franchise Listed" : null) || car.franchiseName,
            images: (item.images && item.images.length > 0) ? item.images : car.images,
            createdAt: item.createdAt || car.createdAt,
            inspectionStatus: item.inspectionStatus || car.inspectionStatus,
            rejectionReason: item.rejectionReason || car.rejectionReason,
            inspectionTimeline: [
                { step: "Listing Created", date: item.createdAt || car.createdAt, completed: true },
                { step: "Inspection Scheduled", date: item.currentinspection?.scheduledDate, completed: !!item.currentinspection },
                { step: "Approved", date: item.approvalDate, completed: !!item.approvalDate },
                { step: "Live", date: item.liveDate, completed: !!item.liveDate },
                { step: "Sold", date: item.soldDate, completed: !!item.soldDate }
           ],
            soldDate: item.soldDate || car.soldDate
        };
        
        setSelectedCar(mappedSingle);
      }
    } catch (error) {
      console.error("Error fetching details:", error);
      toast({
        title: "Notice",
        description: "Could not fetch latest details. Showing cached data.",
        variant: "default"
      });
    }
  };

  const handleAction = (type: string, carId?: string) => {
    if (!carId) return;
    setConfirmAction({ type, carId });
    setIsConfirmDialogOpen(true);
  };

  const executeAction = async () => {
    if (!confirmAction) return;

    setActionLoading(true);
    const { type, carId } = confirmAction;

    try {
      if (type === "live") {
        await updateCarListingStatusAdmin(carId, { status: "live" });
      } else if (type === "reject") {
        await updateCarListingStatusAdmin(carId, { status: "rejected" });
      } else if (type === "override") {
        await overrideCarListingAdmin(carId);
      } else if (type === "delete") {
        await deleteCarListingAdmin(carId);
      }

      toast({
        title: "Success",
        description: `Action '${type}' completed successfully.`,
        className: "bg-green-50 border-green-200 text-green-800",
      });

      fetchListings();
      fetchStats(); // overall stats bhi refresh

      if (selectedCar?.id === carId) {
        setIsDrawerOpen(false); 
      }

    } catch (error) {
      console.error(`Error executing ${type}:`, error);
      toast({
        title: "Action Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
      setIsConfirmDialogOpen(false);
      setConfirmAction(null);
    }
  };

  // --- UI HELPERS ---
  const getStatusBadge = (status: string) => {
    const safeStatus = status?.toLowerCase() || "pending";
    const statusConfig: Record<string, { variant: "default" | "secondary" | "destructive" | "outline"; className: string }> = {
      pending: { variant: "secondary", className: "bg-amber-100 text-amber-700 border-amber-200" },
      approved: { variant: "default", className: "bg-blue-100 text-blue-700 border-blue-200" },
      live: { variant: "default", className: "bg-emerald-100 text-emerald-700 border-emerald-200" },
      rejected: { variant: "destructive", className: "bg-red-100 text-red-700 border-red-200" },
      sold: { variant: "secondary", className: "bg-purple-100 text-purple-700 border-purple-200" },
    };
    const config = statusConfig[safeStatus] || statusConfig.pending;
    return (
      <Badge variant={config.variant} className={config.className}>
        {safeStatus.charAt(0).toUpperCase() + safeStatus.slice(1)}
      </Badge>
    );
  };

  const getSellerTypeBadge = (type?: string) => {
    const safeType = type?.toLowerCase() || "individual";
    const typeConfig: Record<string, string> = {
      individual: "bg-slate-100 text-slate-700",
      dealer: "bg-indigo-100 text-indigo-700",
      franchise: "bg-teal-100 text-teal-700",
    };
    return (
      <Badge variant="outline" className={typeConfig[safeType] || typeConfig.individual}>
        {safeType.charAt(0).toUpperCase() + safeType.slice(1)}
      </Badge>
    );
  };

  // --- MARK SOLD ---
  const openSellDialog = (car: CarListing) => {
    setSellCar(car);
    setSellForm({ ...EMPTY_SELL_FORM, soldPrice: car.price ? String(car.price) : "" });
    setIsSellOpen(true);
  };

  const submitSell = async () => {
    if (!sellCar) return;
    const f = sellForm;

    if (!f.soldPrice || Number(f.soldPrice) <= 0)
      return toast({ title: "Sold price required", variant: "destructive" });
    if (!f.buyerName.trim())
      return toast({ title: "Buyer name required", variant: "destructive" });
    if (!/^[6-9]\d{9}$/.test(f.buyerContact))
      return toast({ title: "Invalid buyer contact", description: "10 digit mobile number daalo", variant: "destructive" });
    if (!f.buyerIdProofType)
      return toast({ title: "ID proof type select karo", variant: "destructive" });
    if (!f.paymentMethod)
      return toast({ title: "Payment method select karo", variant: "destructive" });

    setSellLoading(true);
    try {
      await adminMarkCarAsSold({
        carId: sellCar.id,
        soldPrice: f.soldPrice,
        buyerName: f.buyerName.trim(),
        buyerContact: f.buyerContact,
        buyerIdProofType: f.buyerIdProofType,
        paymentMethod: f.paymentMethod,
        paymentReference: f.paymentReference,
        remarks: f.remarks,
        idProofFile: f.idProofFile,
      });

      toast({
        title: "Car Sold 🎉",
        description: "Car successfully marked as sold.",
        className: "bg-green-50 border-green-200 text-green-800",
      });

      setIsSellOpen(false);
      setIsDrawerOpen(false);
      setSellCar(null);
      fetchListings();
      fetchStats();
    } catch (error: any) {
      toast({
        title: "Failed",
        description: error?.message || "Could not mark car as sold.",
        variant: "destructive",
      });
    } finally {
      setSellLoading(false);
    }
  };

  // --- RECEIPT ---
  const openReceipt = async (car: CarListing) => {
    setReceiptCar(car);
    setIsReceiptOpen(true);
    setReceiptLoading(true);
    try {
      const fresh = await getSingleCarListingAdmin(car.id);
      const item = fresh.car || fresh.data || fresh;
      setReceiptCar({
        ...car,
        soldPrice: item.soldPrice,
        soldDate: item.soldDate || car.soldDate,
        soldRemarks: item.soldRemarks,
        buyerDetails: item.buyerDetails,
        paymentDetails: item.paymentDetails,
      });
    } catch (e) {
      toast({ title: "Could not load receipt details", variant: "destructive" });
    } finally {
      setReceiptLoading(false);
    }
  };

  const printReceipt = () => {
    if (!receiptCar) return;
    const c = receiptCar;
    const w = window.open("", "_blank", "width=800,height=900");
    if (!w) return;
    w.document.write(`
      <html><head><title>Sale Receipt</title>
      <style>
        body{font-family:Arial,sans-serif;padding:32px;color:#0f172a}
        h1{margin:0 0 4px} .muted{color:#64748b;font-size:13px}
        table{width:100%;border-collapse:collapse;margin-top:16px}
        td{padding:10px;border-bottom:1px solid #e2e8f0;font-size:14px}
        td:first-child{color:#64748b;width:40%}
        .total{font-size:22px;font-weight:bold;margin-top:20px}
      </style></head><body>
      <h1>Sale Receipt</h1>
      <p class="muted">Generated on ${new Date().toLocaleString("en-IN")}</p>
      <table>
        <tr><td>Vehicle</td><td>${c.title || ""}</td></tr>
        <tr><td>Registration No.</td><td>${c.registrationNumber || "N/A"}</td></tr>
        <tr><td>Sold Date</td><td>${getSafeDate(c.soldDate)}</td></tr>
        <tr><td>Buyer Name</td><td>${c.buyerDetails?.name || "N/A"}</td></tr>
        <tr><td>Buyer Contact</td><td>${c.buyerDetails?.contact || "N/A"}</td></tr>
        <tr><td>ID Proof</td><td>${c.buyerDetails?.idProofType || "N/A"}</td></tr>
        <tr><td>Payment Method</td><td>${c.paymentDetails?.method || "N/A"}</td></tr>
        <tr><td>Payment Reference</td><td>${c.paymentDetails?.reference || "N/A"}</td></tr>
        <tr><td>Remarks</td><td>${c.soldRemarks || "-"}</td></tr>
      </table>
      <p class="total">Sold Price: ₹${Number(c.soldPrice || 0).toLocaleString("en-IN")}</p>
      <script>window.onload=()=>window.print()</script>
      </body></html>`);
    w.document.close();
  };


  const getActionLabel = (type: string) => {
    const labels: Record<string, string> = {
      live: "Make Listing Live",
      reject: "Reject Listing",
      override: "Override Status",
      delete: "Delete Listing",
    };
    return labels[type] || type;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 p-4 md:p-6 lg:p-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto space-y-6"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/25">
              <Car className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">Car Listing Management</h1>
              <p className="text-muted-foreground">Manage and approve car listings across all districts</p>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards - overall counts, clickable */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {[
            { label: "Total Listings", value: stats.total, color: "from-slate-500 to-slate-600", icon: Car, filterValue: "All Status" },
            { label: "Pending", value: stats.pending, color: "from-amber-500 to-orange-500", icon: Clock, filterValue: "pending" },
            { label: "Approved", value: stats.approved, color: "from-blue-500 to-indigo-500", icon: CheckCircle, filterValue: "approved" },
            { label: "Live", value: stats.live, color: "from-emerald-500 to-green-500", icon: Eye, filterValue: "live" },
            { label: "Rejected", value: stats.rejected, color: "from-red-500 to-rose-500", icon: XCircle, filterValue: "rejected" },
            { label: "Sold", value: stats.sold, color: "from-purple-500 to-violet-500", icon: ShieldCheck, filterValue: "sold" },
          ].map((stat) => (
            <Card 
              key={stat.label} 
              onClick={() => {
                setStatusFilter(stat.filterValue);
                setCurrentPage(1);
              }}
              className={`shadow-md transition-all cursor-pointer transform hover:-translate-y-1 hover:shadow-lg ${
                statusFilter === stat.filterValue 
                  ? "border-primary border-2 shadow-primary/20" 
                  : "border-transparent border"
              }`}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-2 rounded-xl bg-gradient-to-br ${stat.color}`}>
                    <stat.icon className="h-4 w-4 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Filters */}
        <motion.div variants={itemVariants}>
          <Card className="border-0 shadow-md">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by car name, registration, or seller..."
                    value={searchQuery}
                    onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="pl-10"
                  />
                </div>
                <div className="flex flex-wrap gap-3">
                  <Select value={cityFilter} onValueChange={(val) => { setCityFilter(val); setCurrentPage(1); }}>
                    <SelectTrigger className="w-[140px]">
                      <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                      <SelectValue placeholder="City" />
                    </SelectTrigger>
                    <SelectContent>
                      {cities.map((city) => (
                        <SelectItem key={city} value={city}>
                          {city}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={statusFilter} onValueChange={(val) => { setStatusFilter(val); setCurrentPage(1); }}>
                    <SelectTrigger className="w-[140px]">
                      <Filter className="h-4 w-4 mr-2 text-muted-foreground" />
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      {statuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status === "All Status" ? status : status.charAt(0).toUpperCase() + status.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={sellerTypeFilter} onValueChange={(val) => { setSellerTypeFilter(val); setCurrentPage(1); }}>
                    <SelectTrigger className="w-[150px]">
                      <User className="h-4 w-4 mr-2 text-muted-foreground" />
                      <SelectValue placeholder="Seller Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {sellerTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type === "All Sellers" ? type : type.charAt(0).toUpperCase() + type.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Table */}
        <motion.div variants={itemVariants}>
          <Card className="border-0 shadow-md overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 border-b">
              <CardTitle className="text-lg flex items-center gap-2">
                <Car className="h-5 w-5 text-primary" />
                Car Listings ({searchQuery ? filteredListings.length : totalRecords})
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50/50">
                      <TableHead className="font-semibold">Car Details</TableHead>
                      <TableHead className="font-semibold">Location</TableHead>
                      <TableHead className="font-semibold">Price</TableHead>
                      <TableHead className="font-semibold">Seller</TableHead>
                      <TableHead className="font-semibold">Status</TableHead>
                      <TableHead className="font-semibold">Listed Date</TableHead>
                      <TableHead className="font-semibold text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <AnimatePresence>
                      {loading ? (
                         <TableRow>
                           <TableCell colSpan={7} className="h-32 text-center">
                             <div className="flex justify-center items-center gap-2 text-muted-foreground">
                               <Loader2 className="h-6 w-6 animate-spin" />
                               <span>Loading listings...</span>
                             </div>
                           </TableCell>
                         </TableRow>
                      ) : filteredListings.length > 0 ? (
                        filteredListings.map((car, index) => {
                          const carId = car.id || `unknown-${index}`;
                          
                          return (
                          <motion.tr
                            key={carId}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ delay: index * 0.05 }}
                            className="border-b hover:bg-slate-50/50 transition-colors"
                          >
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <div className="w-16 h-12 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                                  <img
                                    src={car.images?.[0] || FALLBACK_IMAGE}
                                    alt={car.title || "Car"}
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                      (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                                    }}
                                  />
                                </div>
                                <div>
                                  <p className="font-medium text-sm max-w-[200px] truncate" title={car.title}>
                                    {car.title || "Unknown Model"}
                                  </p>
                                  <p className="text-xs text-muted-foreground">{car.registrationNumber || "N/A"}</p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1 text-sm">
                                <MapPin className="h-3 w-3 text-muted-foreground" />
                                {getSafeText(car.city)}, {getSafeText(car.state)}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1 font-semibold text-emerald-600">
                                <IndianRupee className="h-3 w-3" />
                                {formatPrice(car.price)}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <p className="text-sm font-medium">{car.sellerName || "Unknown"}</p>
                                {getSellerTypeBadge(car.sellerType)}
                              </div>
                            </TableCell>
                            <TableCell>{getStatusBadge(car.status)}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Calendar className="h-3 w-3" />
                                {getSafeDate(car.createdAt)}
                              </div>
                            </TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-48">
                                  <DropdownMenuItem onClick={() => handleViewDetails(car)}>
                                    <Eye className="h-4 w-4 mr-2" />
                                    View Details
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  
{car.rawStatus === "live" && (
  <DropdownMenuItem
    onClick={() => openSellDialog(car)}
    className="text-purple-600"
  >
    <BadgeCheck className="h-4 w-4 mr-2" />
    Mark as Sold
  </DropdownMenuItem>
)}

{car.rawStatus === "sold" && (
  <DropdownMenuItem
    onClick={() => openReceipt(car)}
    className="text-purple-600"
  >
    <Receipt className="h-4 w-4 mr-2" />
    View Receipt
  </DropdownMenuItem>
)}

                                  {["pending_verification", "user_accepted", "assigned", "scheduled", "pending", "approved"].includes(car.rawStatus) && (
                                    <DropdownMenuItem
                                      onClick={() => handleAction("live", carId)}
                                      className="text-emerald-600"
                                      title="Make listing live"
                                    >
                                      <Eye className="h-4 w-4 mr-2" />
                                      Make Live
                                    </DropdownMenuItem>
                                  )}
                                  
                               {car.status !== "rejected" && car.status !== "sold" && (
                              <DropdownMenuItem
                              onClick={() => handleAction("reject", carId)}
                                      className="text-amber-600"
                                      title="Reject this listing"
                                    >
                                      <XCircle className="h-4 w-4 mr-2" />
                                      Reject
                                    </DropdownMenuItem>
                                  )}
                                  
                                  {car.status === "rejected" && (
                                    <DropdownMenuItem
                                      onClick={() => handleAction("override", carId)}
                                      className="text-blue-600"
                                      title="Revert status to live"
                                    >
                                      <RefreshCw className="h-4 w-4 mr-2" />
                                      Override
                                    </DropdownMenuItem>
                                  )}
                                  
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem
                                    onClick={() => handleAction("delete", carId)}
                                    className="text-red-600"
                                    title="Permanently delete"
                                  >
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Delete
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </motion.tr>
                        )})
                      ) : (
                        <TableRow>
                          <TableCell colSpan={7} className="h-32 text-center">
                            <div className="flex flex-col items-center justify-center text-muted-foreground">
                              <Car className="h-10 w-10 mb-2 opacity-50" />
                              <p>No car listings found</p>
                              <p className="text-sm">Try adjusting your filters</p>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </AnimatePresence>
                  </TableBody>
                </Table>
              </div>




              {/* Pagination */}
              {totalPages > 1 && !searchQuery && (
                <div className="flex items-center justify-between px-4 py-3 border-t bg-slate-50/50">
                  <p className="text-sm text-muted-foreground">
                    Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
                    {Math.min(currentPage * itemsPerPage, totalRecords)} of {totalRecords}
                  </p>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1 || loading}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="text-sm font-medium">
                      Page {currentPage} of {totalPages}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages || loading}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* ================= Details Popup (center modal, not side drawer) ================= */}
      <Dialog open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
        <DialogContent className="w-[95vw] max-w-5xl max-h-[92vh] p-0 gap-0 flex flex-col overflow-hidden">
          {selectedCar && (
            <>
              {/* Header */}
              <DialogHeader className="px-5 py-4 pr-12 bg-gradient-to-r from-slate-50 to-slate-100 border-b shrink-0 space-y-2 text-left">
                <DialogTitle className="flex items-center justify-between gap-3">
                  <span className="text-lg md:text-xl font-bold leading-tight">
                    {selectedCar.title || "Unknown Car"}
                  </span>
                  {getStatusBadge(selectedCar.status)}
                </DialogTitle>
                <DialogDescription className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {selectedCar.year || "N/A"}
                  </span>
                  <span className="flex items-center gap-1">
                    <Gauge className="h-3 w-3" />
                    {(selectedCar.mileage || 0).toLocaleString()} km
                  </span>
                  <span className="flex items-center gap-1">
                    <Fuel className="h-3 w-3" />
                    {selectedCar.fuelType || "N/A"}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {getSafeText(selectedCar.city) || "N/A"}
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-emerald-600">
                    <IndianRupee className="h-3 w-3" />
                    {formatPrice(selectedCar.price)}
                  </span>
                </DialogDescription>
              </DialogHeader>

              {/* Scrollable body */}
              <div className="flex-1 min-h-0 overflow-y-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-5">
                  {/* LEFT: Image Gallery */}
                  <div className="space-y-3 lg:sticky lg:top-0 self-start">
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-900 flex items-center justify-center group">
                      {/* blurred backdrop so empty sides look professional */}
                      <img
                        src={galleryImages[selectedImageIndex] || FALLBACK_IMAGE}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-40 scale-110"
                      />
                      <img
                        src={galleryImages[selectedImageIndex] || FALLBACK_IMAGE}
                        alt={selectedCar.title}
                        className="relative z-10 w-full h-full object-contain cursor-zoom-in"
                        onClick={() => setIsLightboxOpen(true)}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                        }}
                      />

                      <div className="absolute top-3 left-3 z-20 bg-black/60 text-white px-2 py-1 rounded-md text-xs flex items-center gap-1">
                        <Camera className="h-3 w-3" />
                        {selectedImageIndex + 1}/{galleryImages.length}
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsLightboxOpen(true)}
                        className="absolute top-3 right-3 z-20 h-8 w-8 rounded-md bg-black/60 hover:bg-black/80 text-white flex items-center justify-center"
                        title="View full screen"
                      >
                        <Maximize2 className="h-4 w-4" />
                      </button>

                      {galleryImages.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={goPrevImage}
                            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 h-9 w-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center"
                          >
                            <ChevronLeft className="h-5 w-5" />
                          </button>
                          <button
                            type="button"
                            onClick={goNextImage}
                            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 h-9 w-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center"
                          >
                            <ChevronRight className="h-5 w-5" />
                          </button>
                        </>
                      )}
                    </div>

                    {galleryImages.length > 1 && (
                      <div className="flex gap-2 overflow-x-auto pb-2">
                        {galleryImages.map((img, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setSelectedImageIndex(idx)}
                            className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 bg-slate-900 transition-all ${
                              selectedImageIndex === idx
                                ? "border-primary ring-2 ring-primary/20"
                                : "border-transparent opacity-70 hover:opacity-100"
                            }`}
                          >
                            <img
                              src={img}
                              alt=""
                              className="w-full h-full object-contain"
                              loading="lazy"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                              }}
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* RIGHT: Tabs */}
                  <div>
                    <Tabs defaultValue="specs" className="w-full">
                      <TabsList className="w-full grid grid-cols-3">
                        <TabsTrigger value="specs">Specs</TabsTrigger>
                        <TabsTrigger value="seller">Seller</TabsTrigger>
                        <TabsTrigger value="inspection">Inspection</TabsTrigger>
                      </TabsList>

                      <TabsContent value="specs" className="mt-4 space-y-4">
                        <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl">
                          <span className="text-sm text-muted-foreground">Price</span>
                          <span className="text-2xl font-bold text-emerald-600 flex items-center">
                            <IndianRupee className="h-5 w-5" />
                            {formatPrice(selectedCar.price)}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { icon: Calendar, label: "Year", value: selectedCar.year },
                            { icon: Gauge, label: "Mileage", value: `${(selectedCar.mileage || 0).toLocaleString()} km` },
                            { icon: Fuel, label: "Fuel", value: selectedCar.fuelType },
                            { icon: Settings, label: "Transmission", value: selectedCar.transmission },
                            { icon: Car, label: "Color", value: selectedCar.color },
                            { icon: FileCheck, label: "Reg. No", value: selectedCar.registrationNumber },
                          ].map((spec) => (
                            <div key={spec.label} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                              <div className="p-2 bg-white rounded-lg shadow-sm">
                                <spec.icon className="h-4 w-4 text-primary" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs text-muted-foreground">{spec.label}</p>
                                <p className="font-medium text-sm truncate">{spec.value || "N/A"}</p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="p-3 bg-slate-50 rounded-xl">
                          <div className="flex items-center gap-2 text-sm">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">
                              {getSafeText(selectedCar.city)}, {getSafeText(selectedCar.district)}, {getSafeText(selectedCar.state)}
                            </span>
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="seller" className="mt-4 space-y-4">
                        <Card className="border-0 shadow-sm">
                          <CardContent className="p-4 space-y-4">
                            <div className="flex items-center gap-4">
                              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center text-white text-xl font-bold">
                                {(selectedCar.sellerName || "U").charAt(0)}
                              </div>
                              <div>
                                <p className="font-semibold text-lg">{selectedCar.sellerName || "Unknown"}</p>
                                {getSellerTypeBadge(selectedCar.sellerType)}
                              </div>
                            </div>

                            <Separator />

                            <div className="space-y-3">
                              {selectedCar.sellerPhone && (
                                <div className="flex items-center gap-3 text-sm">
                                  <Phone className="h-4 w-4 text-muted-foreground" />
                                  <span>{selectedCar.sellerPhone}</span>
                                </div>
                              )}
                              {selectedCar.sellerEmail && (
                                <div className="flex items-center gap-3 text-sm">
                                  <Mail className="h-4 w-4 text-muted-foreground" />
                                  <span className="break-all">{selectedCar.sellerEmail}</span>
                                </div>
                              )}
                            </div>

                            {selectedCar.franchiseName && (
                              <>
                                <Separator />
                                <div className="flex items-center gap-3 p-3 bg-teal-50 rounded-xl">
                                  <Building2 className="h-5 w-5 text-teal-600" />
                                  <div>
                                    <p className="text-xs text-muted-foreground">Franchise</p>
                                    <p className="font-medium">{selectedCar.franchiseName}</p>
                                  </div>
                                </div>
                              </>
                            )}
                          </CardContent>
                        </Card>
                      </TabsContent>

                      <TabsContent value="inspection" className="mt-4 space-y-4">
                        <div className="space-y-1">
                          {(selectedCar.inspectionTimeline || []).map((step, idx) => (
                            <div key={idx} className="flex items-start gap-3">
                              <div className="flex flex-col items-center">
                                <div
                                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                    step.completed
                                      ? "bg-emerald-100 text-emerald-600"
                                      : "bg-slate-100 text-slate-400"
                                  }`}
                                >
                                  {step.completed ? (
                                    <CheckCircle className="h-4 w-4" />
                                  ) : (
                                    <Clock className="h-4 w-4" />
                                  )}
                                </div>
                                {idx < (selectedCar.inspectionTimeline?.length || 0) - 1 && (
                                  <div
                                    className={`w-0.5 h-8 ${
                                      step.completed ? "bg-emerald-200" : "bg-slate-200"
                                    }`}
                                  />
                                )}
                              </div>
                              <div className="flex-1 pb-4">
                                <p className={`font-medium text-sm ${step.completed ? "" : "text-muted-foreground"}`}>
                                  {step.step}
                                </p>
                                {step.date && (
                                  <p className="text-xs text-muted-foreground">
                                    {getSafeDate(step.date)}
                                  </p>
                                )}
                              </div>
                            </div>
                          ))}
                          {(!selectedCar.inspectionTimeline || selectedCar.inspectionTimeline.length === 0) && (
                            <p className="text-sm text-muted-foreground">No inspection data available.</p>
                          )}
                        </div>

                        {selectedCar.status === "rejected" && (
                          <div className="p-4 bg-red-50 border border-red-100 rounded-xl">
                            <p className="text-sm font-medium text-red-700">Rejection Reason:</p>
                            <p className="text-sm text-red-600 mt-1">
                              {selectedCar.rejectionReason || "No reason provided"}
                            </p>
                          </div>
                        )}
                      </TabsContent>
                    </Tabs>
                  </div>
                </div>
              </div>

              {/* Sticky Admin Actions (hamesha neeche dikhega) */}
              <div className="shrink-0 border-t bg-white px-5 py-3 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
                <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
                  Admin Actions
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedCar.rawStatus === "live" && (
  <Button
    onClick={() => openSellDialog(selectedCar)}
    className="bg-purple-600 hover:bg-purple-700 flex-1 min-w-[120px]"
  >
    <BadgeCheck className="h-4 w-4 mr-2" />
    Mark as Sold
  </Button>
)}
{selectedCar.rawStatus === "sold" && (
  <Button
    onClick={() => openReceipt(selectedCar)}
    className="bg-purple-600 hover:bg-purple-700 flex-1 min-w-[120px]"
  >
    <Receipt className="h-4 w-4 mr-2" />
    View Receipt
  </Button>
)}
                  {["pending_verification", "user_accepted", "assigned", "scheduled", "pending", "rejected"].includes(selectedCar.rawStatus) && (
                    <Button
                      onClick={() => handleAction("live", selectedCar.id)}
                      className="bg-emerald-600 hover:bg-emerald-700 flex-1 min-w-[120px]"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      Make Live
                    </Button>
                  )}
              {selectedCar.status !== "rejected" && selectedCar.status !== "sold" && (
  <Button
    variant="outline"
    onClick={() => handleAction("reject", selectedCar.id)}
                      className="text-amber-600 border-amber-200 hover:bg-amber-50 flex-1 min-w-[120px]"
                      title="Reject Listing"
                    >
                      <XCircle className="h-4 w-4 mr-2" />
                      Reject
                    </Button>
                  )}
                  {selectedCar.status === "rejected" && (
                    <Button
                      variant="outline"
                      onClick={() => handleAction("override", selectedCar.id)}
                      className="text-blue-600 border-blue-200 hover:bg-blue-50 flex-1 min-w-[120px]"
                      title="Override Status"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Override
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    onClick={() => handleAction("delete", selectedCar.id)}
                    className="text-red-600 border-red-200 hover:bg-red-50 flex-1 min-w-[120px]"
                    title="Delete Listing"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Fullscreen Image Preview (Lightbox) */}
      {isDrawerOpen && isLightboxOpen && selectedCar && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
            title="Close"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute top-4 left-4 bg-white/10 text-white px-3 py-1 rounded-md text-sm flex items-center gap-2">
            <Camera className="h-4 w-4" />
            {selectedImageIndex + 1}/{galleryImages.length}
          </div>

          <img
            src={galleryImages[selectedImageIndex] || FALLBACK_IMAGE}
            alt={selectedCar.title}
            className="max-w-[92vw] max-h-[88vh] object-contain"
            onClick={(e) => e.stopPropagation()}
            onError={(e) => {
              (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
            }}
          />

          {galleryImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrevImage();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNextImage();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}
        </div>
      )}

      

      {/* ================= Mark Sold Form ================= */}
<Dialog open={isSellOpen} onOpenChange={(o) => !sellLoading && setIsSellOpen(o)}>
  <DialogContent className="w-[95vw] max-w-lg max-h-[90vh] overflow-y-auto">
    <DialogHeader>
      <DialogTitle className="flex items-center gap-2">
        <BadgeCheck className="h-5 w-5 text-purple-600" />
        Mark Car as Sold
      </DialogTitle>
      <DialogDescription>
        {sellCar?.title} {sellCar?.registrationNumber ? `• ${sellCar.registrationNumber}` : ""}
      </DialogDescription>
    </DialogHeader>

    <div className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-sm font-medium">Sold Price (₹) *</label>
        <Input
          type="number"
          value={sellForm.soldPrice}
          onChange={(e) => setSellForm({ ...sellForm, soldPrice: e.target.value })}
          placeholder="e.g. 650000"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Buyer Name *</label>
          <Input
            value={sellForm.buyerName}
            onChange={(e) => setSellForm({ ...sellForm, buyerName: e.target.value })}
            placeholder="Buyer ka naam"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Buyer Contact *</label>
          <Input
            value={sellForm.buyerContact}
            maxLength={10}
            onChange={(e) =>
              setSellForm({ ...sellForm, buyerContact: e.target.value.replace(/\D/g, "") })
            }
            placeholder="10 digit mobile"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="text-sm font-medium">ID Proof Type *</label>
          <Select
            value={sellForm.buyerIdProofType}
            onValueChange={(v) => setSellForm({ ...sellForm, buyerIdProofType: v })}
          >
            <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
            <SelectContent>
              {ID_PROOF_TYPES.map((t) => (
                <SelectItem key={t} value={t}>{t}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Payment Method *</label>
          <Select
            value={sellForm.paymentMethod}
            onValueChange={(v) => setSellForm({ ...sellForm, paymentMethod: v })}
          >
            <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
            <SelectContent>
              {PAYMENT_METHODS.map((m) => (
                <SelectItem key={m} value={m}>{m}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium">ID Proof Image</label>
        <Input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setSellForm({ ...sellForm, idProofFile: e.target.files?.[0] || null })
          }
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium">Payment Reference</label>
        <Input
          value={sellForm.paymentReference}
          onChange={(e) => setSellForm({ ...sellForm, paymentReference: e.target.value })}
          placeholder="UTR / Cheque no. (optional)"
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium">Remarks</label>
        <Input
          value={sellForm.remarks}
          onChange={(e) => setSellForm({ ...sellForm, remarks: e.target.value })}
          placeholder="Optional"
        />
      </div>
    </div>

    <DialogFooter className="gap-2 sm:gap-0">
      <Button variant="outline" onClick={() => setIsSellOpen(false)} disabled={sellLoading}>
        Cancel
      </Button>
      <Button
        onClick={submitSell}
        disabled={sellLoading}
        className="bg-purple-600 hover:bg-purple-700"
      >
        {sellLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Confirm Sold
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

{/* ================= Receipt ================= */}
<Dialog open={isReceiptOpen} onOpenChange={setIsReceiptOpen}>
  <DialogContent className="w-[95vw] max-w-lg max-h-[90vh] overflow-y-auto">
    <DialogHeader>
      <DialogTitle className="flex items-center gap-2">
        <Receipt className="h-5 w-5 text-purple-600" />
        Sale Receipt
      </DialogTitle>
      <DialogDescription>{receiptCar?.title}</DialogDescription>
    </DialogHeader>

    {receiptLoading ? (
      <div className="flex justify-center py-10">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    ) : receiptCar && (
      <div className="space-y-4">
        <div className="flex items-center justify-between rounded-xl bg-purple-50 p-4">
          <span className="text-sm text-muted-foreground">Sold Price</span>
          <span className="text-2xl font-bold text-purple-600">
            ₹{Number(receiptCar.soldPrice || 0).toLocaleString("en-IN")}
          </span>
        </div>

        <div className="divide-y rounded-xl border text-sm">
          {[
            ["Registration No.", receiptCar.registrationNumber || "N/A"],
            ["Sold Date", getSafeDate(receiptCar.soldDate)],
            ["Buyer Name", receiptCar.buyerDetails?.name || "N/A"],
            ["Buyer Contact", receiptCar.buyerDetails?.contact || "N/A"],
            ["ID Proof", receiptCar.buyerDetails?.idProofType || "N/A"],
            ["Payment Method", receiptCar.paymentDetails?.method || "N/A"],
            ["Payment Reference", receiptCar.paymentDetails?.reference || "N/A"],
            ["Remarks", receiptCar.soldRemarks || "-"],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between px-4 py-2.5">
              <span className="text-muted-foreground">{label}</span>
              <span className="font-medium text-right">{value}</span>
            </div>
          ))}
        </div>

        {receiptCar.buyerDetails?.idProofImage && (
          <div>
            <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">ID Proof</p>
            <a href={receiptCar.buyerDetails.idProofImage} target="_blank" rel="noreferrer">
              <img
                src={receiptCar.buyerDetails.idProofImage}
                alt="ID proof"
                className="max-h-48 rounded-lg border object-contain"
              />
            </a>
          </div>
        )}
      </div>
    )}

    <DialogFooter className="gap-2 sm:gap-0">
      <Button variant="outline" onClick={() => setIsReceiptOpen(false)}>Close</Button>
      <Button onClick={printReceipt} disabled={receiptLoading}>
        <Printer className="mr-2 h-4 w-4" /> Print
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

      {/* Confirmation Dialog */}
      <Dialog open={isConfirmDialogOpen} onOpenChange={setIsConfirmDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              Confirm Action
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to {confirmAction?.type} this car listing?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setIsConfirmDialogOpen(false)} disabled={actionLoading}>
              Cancel
            </Button>
            <Button
              onClick={executeAction}
              disabled={actionLoading}
              className={
                confirmAction?.type === "approve"
                  ? "bg-emerald-600 hover:bg-emerald-700"
                  : confirmAction?.type === "reject"
                  ? "bg-amber-600 hover:bg-amber-700"
                  : confirmAction?.type === "delete"
                  ? "bg-red-600 hover:bg-red-700"
                  : ""
              }
            >
              {actionLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {confirmAction ? getActionLabel(confirmAction.type) : "Confirm"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CarListingManagement;