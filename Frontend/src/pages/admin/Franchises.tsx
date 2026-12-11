
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription,
} from "@/components/ui/dialog";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
  DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription,
} from "@/components/ui/sheet";
import { useToast } from "@/hooks/use-toast";
import {
  Building2, Search, Filter, MoreHorizontal, Eye, Pencil, CheckCircle2, XCircle, Ban,
  AlertTriangle, Phone, Mail, MapPin, FileText, User, ListChecks, RefreshCw,
  UserCheck, Plus, Trash2, MessageSquare, Inbox, ChevronLeft, ChevronRight,
  } from "lucide-react";

// --- API Service Functions ---
import {
  getAllFranchises,
  updateFranchiseAccountStatus,
  updateFranchise,
  unblacklistFranchise,
  createFranchise,
  getAllFranchiseInquiries,
  updateFranchiseInquiry,
  deleteFranchiseInquiry,
  getFranchiseInquiryById,
  getStates,
  getCities,
} from "../../services/adminService.js";

// ---------------- Types ----------------
interface Franchise {
  _id: string;
  profileImage: string;
  franchiseName: string;
  fullName: string;
  email: string;
  phone: string;
  franchiseCode: string;
  gstNumber: string;
  address: string;
  country?: { _id: string; name: string };
  state?: { _id: string; name: string };
  city?: { _id: string; name: string };
  managedCities?: { _id: string; name: string }[];
  bankName: string;
  bankAccountNumber: string;
  ifscCode: string;
  upiId: string;
  workingHours: string;
  commissionPercent: number;
  listingLimit: number;
  usedListings: number;
  verificationStatus: "verified" | "pending" | "rejected";
  paymentStatus: "paid" | "unpaid";
  status: "active" | "inactive";
  isSuspended: boolean;
  isBlacklisted: boolean;
  createdAt: string;
  kycDocuments: string[];
}

interface Inquiry {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  message?: string;
  state?: { _id: string; name: string };
  city?: { _id: string; name: string };
  status: string;
  notes?: string;
  createdAt: string;
}

interface Option { _id: string; name: string }

const INQUIRY_STATUSES = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "interested", label: "Interested" },
  { value: "closed", label: "Closed" },
  { value: "rejected", label: "Rejected" },
];

const FRANCHISE_STATUSES = [
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
  { value: "suspended", label: "Suspended" },
];

const emptyFranchiseForm = {
  franchiseName: "",
  franchiseCode: "",
  fullName: "",
  email: "",
  phone: "",
  password: "",
  address: "",
  state: "",
  city: "",
  managedCities: [] as string[],
  gstNumber: "",
  bankAccountNumber: "",
  ifscCode: "",
  commissionPercent: "",
  status: "inactive",
};

const PAGE_LIMIT = 10;

// states / cities API kisi bhi format mein aaye (array, {data}, {states}, {cities})
const toList = (res: any): Option[] => {
  if (Array.isArray(res)) return res;
  return res?.data || res?.states || res?.cities || [];
};

// ---------------- Simple row helpers (label left, field right) ----------------
const Row = ({
  label, required, error, children, className = "",
}: {
  label: string; required?: boolean; error?: string; children: React.ReactNode; className?: string;
}) => (
  <div className={`grid grid-cols-[120px_1fr] items-start gap-x-3 ${className}`}>
    <Label className="pt-2.5 text-sm font-normal text-muted-foreground">
      {label}
      {required && <span className="text-red-500"> *</span>}
    </Label>
    <div className="min-w-0">
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  </div>
);

const ViewItem = ({ label, value, className = "" }: { label: string; value?: React.ReactNode; className?: string }) => (
  <div className={`min-w-0 ${className}`}>
    <p className="text-xs text-muted-foreground">{label}</p>
    <p className="mt-0.5 break-words text-sm font-medium">
      {value === undefined || value === null || value === "" ? "-" : value}
    </p>
  </div>
);

const FranchiseManagement = () => {
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState<"franchises" | "inquiries">("franchises");

  // ---------- Franchise state ----------
  const [franchises, setFranchises] = useState<Franchise[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const [selectedFranchise, setSelectedFranchise] = useState<Franchise | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);

  const [editForm, setEditForm] = useState<Record<string, any>>({});
  const [editErrors, setEditErrors] = useState<Record<string, string>>({});
  const [editCities, setEditCities] = useState<Option[]>([]);
  const [editKycFiles, setEditKycFiles] = useState<File[]>([]);
  const [editFileKey, setEditFileKey] = useState(0);
  const [savingEdit, setSavingEdit] = useState(false);
  const [profileImageFile, setProfileImageFile] = useState<File | null>(null);
  const [statusUpdatingId, setStatusUpdatingId] = useState<string | null>(null);

  // ---------- Add Franchise form state ----------
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState(emptyFranchiseForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [profileFile, setProfileFile] = useState<File | null>(null);
  const [kycFiles, setKycFiles] = useState<File[]>([]);
  const [fileKey, setFileKey] = useState(0);
  const [states, setStates] = useState<Option[]>([]);
  const [cities, setCities] = useState<Option[]>([]);
  const [submitting, setSubmitting] = useState(false);

  // ---------- Inquiry state ----------
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [inqLoading, setInqLoading] = useState(false);
  const [inqSearch, setInqSearch] = useState("");
  const [inqSearchDebounced, setInqSearchDebounced] = useState("");
  const [inqStatusFilter, setInqStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1 });
  const [newCount, setNewCount] = useState(0);

  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [inqViewOpen, setInqViewOpen] = useState(false);
  const [inqStatusOpen, setInqStatusOpen] = useState(false);
  const [inqDeleteOpen, setInqDeleteOpen] = useState(false);
  const [inqStatusForm, setInqStatusForm] = useState({ status: "new", notes: "" });

  // ================= Franchise logic =================
  const fetchFranchises = async () => {
    setLoading(true);
    try {
      const response = await getAllFranchises();
      setFranchises(response.data || []);
    } catch (error) {
      console.error("Error fetching franchises:", error);
      toast({ title: "Fetch Error", description: "Could not fetch franchise data.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFranchises();
  }, []);

  const filteredFranchises = franchises.filter((f) => {
    const searchString = searchQuery.toLowerCase();
    const matchesSearch =
      f.franchiseName?.toLowerCase().includes(searchString) ||
      f.fullName?.toLowerCase().includes(searchString) ||
      f.email?.toLowerCase().includes(searchString) ||
      f.phone?.includes(searchQuery) ||
      f.franchiseCode?.toLowerCase().includes(searchString) ||
      f.city?.name?.toLowerCase().includes(searchString);

    let matchesStatus = true;
    if (statusFilter === "active") matchesStatus = f.status === "active" && !f.isSuspended;
    else if (statusFilter === "inactive") matchesStatus = f.status === "inactive" && !f.isSuspended;
    else if (statusFilter === "suspended") matchesStatus = !!f.isSuspended;

    return matchesSearch && matchesStatus;
  });

  // Form ko franchise ki current values se bharo (view + edit dono isi form se chalte hain)
  const fillEditForm = async (franchise: Franchise) => {
    setEditForm({
      franchiseName: franchise.franchiseName || "",
      franchiseCode: franchise.franchiseCode || "",
      fullName: franchise.fullName || "",
      email: franchise.email || "",
      phone: franchise.phone || "",
      gstNumber: franchise.gstNumber || "",
      address: franchise.address || "",
      state: franchise.state?._id || "",
      city: franchise.city?._id || "",
      managedCities: (franchise.managedCities || []).map((c) => c._id),
      bankName: franchise.bankName || "",
      bankAccountNumber: franchise.bankAccountNumber || "",
      ifscCode: franchise.ifscCode || "",
      upiId: franchise.upiId || "",
      workingHours: franchise.workingHours || "",
      commissionPercent: String(franchise.commissionPercent ?? 0),
      listingLimit: String(franchise.listingLimit ?? 0),
    });
    setEditErrors({});
    setProfileImageFile(null);
    setEditKycFiles([]);
    setEditFileKey((k) => k + 1);
    setEditCities([]);

    if (franchise.state?._id) {
      try {
        const res = await getCities(franchise.state._id);
        setEditCities(toList(res));
      } catch {
        toast({ title: "Could not load cities", variant: "destructive" });
      }
    }
  };

  const openFranchiseDialog = (franchise: Franchise, editing: boolean) => {
    setSelectedFranchise(franchise);
    setIsEditing(editing);
    setEditModalOpen(true);
    fillEditForm(franchise);
  };

  const handleViewDetails = (franchise: Franchise) => openFranchiseDialog(franchise, false);
  const handleEditFranchise = (franchise: Franchise) => openFranchiseDialog(franchise, true);

  const cancelEdit = () => {
    setIsEditing(false);
    if (selectedFranchise) fillEditForm(selectedFranchise);
  };

  const setEditField = (key: string, value: any) => {
    setEditForm((p) => ({ ...p, [key]: value }));
    if (editErrors[key]) setEditErrors((e) => ({ ...e, [key]: "" }));
  };

  const handleEditStateChange = async (stateId: string) => {
    setEditForm((p) => ({ ...p, state: stateId, city: "", managedCities: [] }));
    setEditErrors((e) => ({ ...e, state: "", city: "" }));
    setEditCities([]);
    try {
      const res = await getCities(stateId);
      setEditCities(toList(res));
    } catch {
      toast({ title: "Could not load cities", variant: "destructive" });
    }
  };

  const handleEditCityChange = (cityId: string) => {
    setEditForm((p) => ({
      ...p,
      city: cityId,
      managedCities: p.managedCities.includes(cityId) ? p.managedCities : [...p.managedCities, cityId],
    }));
    setEditErrors((e) => ({ ...e, city: "" }));
  };

  const toggleEditManagedCity = (cityId: string) => {
    if (cityId === editForm.city) return;
    setEditForm((p) => ({
      ...p,
      managedCities: p.managedCities.includes(cityId)
        ? p.managedCities.filter((c: string) => c !== cityId)
        : [...p.managedCities, cityId],
    }));
  };

  // One click: menu se seedha Active / Inactive / Suspended
  const handleQuickStatus = async (franchise: Franchise, status: string) => {
    if (statusUpdatingId) return;
    setStatusUpdatingId(franchise._id);
    try {
      await updateFranchiseAccountStatus(franchise._id, status);
      toast({
        title: "Status Updated",
        description: `${franchise.franchiseName} is now ${status}.`,
      });
      fetchFranchises();
    } catch (error: any) {
      toast({
        title: "Update Failed",
        description: error?.response?.data?.message || "Could not update status.",
        variant: "destructive",
      });
    } finally {
      setStatusUpdatingId(null);
    }
  };

  const handleReactivate = async (franchise: Franchise) => {
    try {
      await unblacklistFranchise(franchise._id);
      toast({ title: "Franchise Reactivated", description: `${franchise.franchiseName} ab dobara active hai.` });
      fetchFranchises();
    } catch (error) {
      toast({ title: "Reactivate Failed", variant: "destructive" });
    }
  };

  const validateEditForm = () => {
    const e: Record<string, string> = {};
    const f = editForm;
    if (!String(f.franchiseName || "").trim()) e.franchiseName = "Franchise name is required";
    if (!String(f.franchiseCode || "").trim()) e.franchiseCode = "Franchise code is required";
    if (!String(f.fullName || "").trim()) e.fullName = "Contact person name is required";
    if (!String(f.email || "").trim()) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(String(f.email).trim())) e.email = "Enter a valid email";
    if (!String(f.phone || "").trim()) e.phone = "Phone is required";
    else if (!/^[0-9+\-\s]{10,15}$/.test(String(f.phone).trim())) e.phone = "Enter a valid phone number";
    if (!String(f.address || "").trim()) e.address = "Address is required";
    if (!f.state) e.state = "Select a state";
    if (!f.city) e.city = "Select a city";
    if (String(f.gstNumber || "").trim() && !/^[0-9A-Z]{15}$/.test(String(f.gstNumber).trim().toUpperCase()))
      e.gstNumber = "GSTIN must be 15 characters";
    if (String(f.bankAccountNumber || "").trim() && !/^\d{9,18}$/.test(String(f.bankAccountNumber).trim()))
      e.bankAccountNumber = "Enter 9 to 18 digits";
    if (String(f.ifscCode || "").trim() && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(String(f.ifscCode).trim().toUpperCase()))
      e.ifscCode = "Invalid IFSC code";
    if (String(f.commissionPercent) === "" || Number(f.commissionPercent) < 0 || Number(f.commissionPercent) > 100)
      e.commissionPercent = "Enter a value between 0 and 100";
    if (String(f.listingLimit) === "" || !Number.isInteger(Number(f.listingLimit)) || Number(f.listingLimit) < 0)
      e.listingLimit = "Enter a whole number (0 or more)";
    setEditErrors(e);
    return Object.keys(e).length === 0;
  };

  const saveEditForm = async () => {
    if (!selectedFranchise) return;
    if (!validateEditForm()) {
      toast({ title: "Please fix the highlighted fields", variant: "destructive" });
      return;
    }
    setSavingEdit(true);
    try {
      const f = editForm;
      const fd = new FormData();
      const t = (v: any) => String(v ?? "").trim();

      fd.append("franchiseName", t(f.franchiseName));
      fd.append("franchiseCode", t(f.franchiseCode));
      fd.append("fullName", t(f.fullName));
      fd.append("email", t(f.email).toLowerCase());
      fd.append("phone", t(f.phone));
      fd.append("gstNumber", t(f.gstNumber).toUpperCase());
      fd.append("address", t(f.address));
      fd.append("bankName", t(f.bankName));
      fd.append("bankAccountNumber", t(f.bankAccountNumber));
      fd.append("ifscCode", t(f.ifscCode).toUpperCase());
      fd.append("upiId", t(f.upiId));
      fd.append("workingHours", t(f.workingHours));
      fd.append("commissionPercent", String(Number(f.commissionPercent)));
      fd.append("listingLimit", String(Number(f.listingLimit)));

      // sirf ids bhejte hain (objects nahi)
      fd.append("state", f.state);
      fd.append("city", f.city);
      Array.from(new Set([f.city, ...f.managedCities])).forEach((id) => fd.append("managedCities[]", id as string));

      if (profileImageFile) fd.append("profileImage", profileImageFile);
      editKycFiles.forEach((file) => fd.append("kycDocuments", file));

      await updateFranchise(selectedFranchise._id, fd);
      toast({ title: "Franchise updated" });
      setIsEditing(false);
      setEditModalOpen(false);
      fetchFranchises();
    } catch (error: any) {
      toast({
        title: "Update Failed",
        description: error?.response?.data?.message || "Could not update franchise.",
        variant: "destructive",
      });
    } finally {
      setSavingEdit(false);
    }
  };

  // ================= Add Franchise logic =================
  useEffect(() => {
    if ((!addOpen && !editModalOpen) || states.length) return;
    (async () => {
      try {
        const res = await getStates();
        setStates(toList(res));
      } catch {
        toast({ title: "Could not load states", variant: "destructive" });
      }
    })();
  }, [addOpen, editModalOpen]);

  const setField = (key: string, value: any) => {
    setForm((p) => ({ ...p, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: "" }));
  };

  const handleStateChange = async (stateId: string) => {
    setForm((p) => ({ ...p, state: stateId, city: "", managedCities: [] }));
    setErrors((e) => ({ ...e, state: "", city: "" }));
    setCities([]);
    try {
      const res = await getCities(stateId);
      setCities(toList(res));
    } catch {
      toast({ title: "Could not load cities", variant: "destructive" });
    }
  };

  const handleCityChange = (cityId: string) => {
    setForm((p) => ({
      ...p,
      city: cityId,
      managedCities: p.managedCities.includes(cityId) ? p.managedCities : [...p.managedCities, cityId],
    }));
    setErrors((e) => ({ ...e, city: "" }));
  };

  const toggleManagedCity = (cityId: string) => {
    if (cityId === form.city) return; // primary city hamesha managed rahegi
    setForm((p) => ({
      ...p,
      managedCities: p.managedCities.includes(cityId)
        ? p.managedCities.filter((c) => c !== cityId)
        : [...p.managedCities, cityId],
    }));
  };

  const openAddDialog = () => {
    setForm(emptyFranchiseForm);
    setErrors({});
    setCities([]);
    setProfileFile(null);
    setKycFiles([]);
    setShowPassword(false);
    setFileKey((k) => k + 1);
    setAddOpen(true);
  };

  const validateForm = () => {
    const e: Record<string, string> = {};
    if (!form.franchiseName.trim()) e.franchiseName = "Franchise name is required";
    if (!form.franchiseCode.trim()) e.franchiseCode = "Franchise code is required";
    if (!form.fullName.trim()) e.fullName = "Contact person name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = "Enter a valid email";
    if (!form.phone.trim()) e.phone = "Phone is required";
    else if (!/^\d{10}$/.test(form.phone.trim())) e.phone = "Enter a 10-digit mobile number";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Minimum 6 characters";
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.state) e.state = "Select a state";
    if (!form.city) e.city = "Select a city";
    if (form.gstNumber.trim() && !/^[0-9A-Z]{15}$/.test(form.gstNumber.trim().toUpperCase()))
      e.gstNumber = "GSTIN must be 15 characters";
    if (!form.bankAccountNumber.trim()) e.bankAccountNumber = "Account number is required";
    else if (!/^\d{9,18}$/.test(form.bankAccountNumber.trim())) e.bankAccountNumber = "Enter 9 to 18 digits";
    if (!form.ifscCode.trim()) e.ifscCode = "IFSC is required";
    else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(form.ifscCode.trim().toUpperCase())) e.ifscCode = "Invalid IFSC code";
    if (form.commissionPercent === "") e.commissionPercent = "Commission is required";
    else if (Number(form.commissionPercent) < 0 || Number(form.commissionPercent) > 100)
      e.commissionPercent = "Enter a value between 0 and 100";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submitFranchiseForm = async () => {
    if (!validateForm()) {
      toast({ title: "Please fix the highlighted fields", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("franchiseName", form.franchiseName.trim());
      fd.append("franchiseCode", form.franchiseCode.trim());
      fd.append("fullName", form.fullName.trim());
      fd.append("email", form.email.trim().toLowerCase());
      fd.append("phone", form.phone.trim());
      fd.append("password", form.password);
      fd.append("address", form.address.trim());
      fd.append("state", form.state);
      fd.append("city", form.city);
      if (form.gstNumber.trim()) fd.append("gstNumber", form.gstNumber.trim().toUpperCase());
      fd.append("bankAccountNumber", form.bankAccountNumber.trim());
      fd.append("ifscCode", form.ifscCode.trim().toUpperCase());
      fd.append("commissionPercent", String(Number(form.commissionPercent)));
      fd.append("status", form.status);

      const managed = Array.from(new Set([form.city, ...form.managedCities]));
      managed.forEach((id) => fd.append("managedCities[]", id));

      if (profileFile) fd.append("profileImage", profileFile);
      kycFiles.forEach((f) => fd.append("kycDocuments", f));

      await createFranchise(fd);
      toast({ title: "Franchise created", description: `${form.franchiseName} add ho gayi hai.` });
      setAddOpen(false);
      setActiveTab("franchises");
      fetchFranchises();
    } catch (error: any) {
      toast({
        title: "Create Failed",
        description: error?.response?.data?.message || "Could not create franchise.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // ================= Inquiry logic =================
  useEffect(() => {
    const t = setTimeout(() => {
      setInqSearchDebounced(inqSearch);
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [inqSearch]);

  const fetchInquiries = async () => {
    setInqLoading(true);
    try {
      const params: any = { page, limit: PAGE_LIMIT };
      if (inqStatusFilter !== "all") params.status = inqStatusFilter;
      if (inqSearchDebounced.trim()) params.search = inqSearchDebounced.trim();

      const response = await getAllFranchiseInquiries(params);
      setInquiries(response.data || []);
      setPagination({
        total: response.pagination?.total ?? 0,
        totalPages: response.pagination?.totalPages ?? 1,
      });
    } catch (error) {
      console.error("Error fetching inquiries:", error);
      toast({ title: "Fetch Error", description: "Could not fetch inquiries.", variant: "destructive" });
    } finally {
      setInqLoading(false);
    }
  };

  const fetchNewCount = async () => {
    try {
      const res = await getAllFranchiseInquiries({ status: "new", page: 1, limit: 1 });
      setNewCount(res.pagination?.total ?? 0);
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    fetchNewCount();
  }, []);

  useEffect(() => {
    if (activeTab === "inquiries") fetchInquiries();
  }, [activeTab, page, inqStatusFilter, inqSearchDebounced]);

  const handleRefresh = () => {
    toast({ title: "Refreshing data..." });
    if (activeTab === "franchises") fetchFranchises();
    else {
      fetchInquiries();
      fetchNewCount();
    }
  };

  const handleViewInquiry = async (inq: Inquiry) => {
    setSelectedInquiry(inq);
    setInqViewOpen(true);
    try {
      const res = await getFranchiseInquiryById(inq._id);
      if (res?.data) setSelectedInquiry(res.data);
    } catch {
      /* list wala data hi dikha do */
    }
  };

  const handleInquiryStatus = (inq: Inquiry) => {
    setSelectedInquiry(inq);
    setInqStatusForm({ status: inq.status, notes: inq.notes || "" });
    setInqStatusOpen(true);
  };

  const saveInquiryStatus = async () => {
    if (!selectedInquiry) return;
    try {
      await updateFranchiseInquiry(selectedInquiry._id, inqStatusForm);
      toast({ title: "Inquiry updated" });
      setInqStatusOpen(false);
      fetchInquiries();
      fetchNewCount();
    } catch (error: any) {
      toast({
        title: "Update Failed",
        description: error?.response?.data?.message || "Could not update inquiry.",
        variant: "destructive",
      });
    }
  };

  const handleInquiryDelete = (inq: Inquiry) => {
    setSelectedInquiry(inq);
    setInqDeleteOpen(true);
  };

  const confirmInquiryDelete = async () => {
    if (!selectedInquiry) return;
    try {
      await deleteFranchiseInquiry(selectedInquiry._id);
      toast({ title: "Inquiry deleted" });
      setInqDeleteOpen(false);
      if (inquiries.length === 1 && page > 1) setPage(page - 1);
      else fetchInquiries();
      fetchNewCount();
    } catch (error: any) {
      toast({
        title: "Delete Failed",
        description: error?.response?.data?.message || "Could not delete inquiry.",
        variant: "destructive",
      });
    }
  };

  // ================= Badge helpers =================
  const getStatusBadge = (franchise: Franchise) => {
    if (franchise.isBlacklisted) return <Badge className="bg-gray-900 text-white"><Ban className="h-3 w-3 mr-1" />Blacklisted</Badge>;
    if (franchise.isSuspended) return <Badge className="bg-orange-500/15 text-orange-600"><AlertTriangle className="h-3 w-3 mr-1" />Suspended</Badge>;
    return franchise.status === "active"
      ? <Badge className="bg-emerald-500/15 text-emerald-600"><CheckCircle2 className="h-3 w-3 mr-1" />Active</Badge>
      : <Badge className="bg-gray-500/15 text-gray-600"><XCircle className="h-3 w-3 mr-1" />Inactive</Badge>;
  };

  const getInquiryBadge = (status: string) => {
    const map: Record<string, string> = {
      new: "bg-blue-500/15 text-blue-600 border-blue-500/30",
      contacted: "bg-amber-500/15 text-amber-600 border-amber-500/30",
      interested: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30",
      closed: "bg-gray-500/15 text-gray-600 border-gray-500/30",
      rejected: "bg-red-500/15 text-red-600 border-red-500/30",
    };
    const label = INQUIRY_STATUSES.find((s) => s.value === status)?.label || status;
    return <Badge className={map[status] || "bg-gray-500/15 text-gray-600"}>{label}</Badge>;
  };

  const formatDate = (d?: string) =>
    d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "-";

  const dedupe = (list: Option[]) => {
    const seen = new Set<string>();
    return list.filter((c) => c && !seen.has(c._id) && !!seen.add(c._id));
  };
  const stateOptions: Option[] = dedupe([...states, ...(selectedFranchise?.state ? [selectedFranchise.state] : [])]);
  const editCityOptions: Option[] = dedupe([
    ...editCities,
    ...(selectedFranchise?.managedCities || []),
    ...(selectedFranchise?.city ? [selectedFranchise.city] : []),
  ]);
  const sf = selectedFranchise;

  // Add aur Edit dono ka same simple form: left label, right field
  const renderFormFields = (mode: "add" | "edit") => {
    const isAdd = mode === "add";
    const v: Record<string, any> = isAdd ? form : editForm;
    const err = isAdd ? errors : editErrors;
    const set = isAdd ? setField : setEditField;
    const onState = isAdd ? handleStateChange : handleEditStateChange;
    const onCity = isAdd ? handleCityChange : handleEditCityChange;
    const onToggle = isAdd ? toggleManagedCity : toggleEditManagedCity;
    const cityOpts: Option[] = isAdd ? cities : editCityOptions;
    const stateOpts: Option[] = isAdd ? states : stateOptions;

    const F: Record<string, React.ReactNode> = {
      name: (
        <Row label="Franchise Name" required error={err.franchiseName}>
          <Input className="h-9" value={v.franchiseName || ""} onChange={(e) => set("franchiseName", e.target.value)} />
        </Row>
      ),
      code: (
        <Row label="Franchise Code" required error={err.franchiseCode}>
          <Input className="h-9" value={v.franchiseCode || ""} onChange={(e) => set("franchiseCode", e.target.value.toUpperCase())} />
        </Row>
      ),
      owner: (
        <Row label="Owner Name" required error={err.fullName}>
          <Input className="h-9" value={v.fullName || ""} onChange={(e) => set("fullName", e.target.value)} />
        </Row>
      ),
      phone: (
        <Row label="Phone" required error={err.phone}>
          <Input
            className="h-9"
            inputMode="tel"
            value={v.phone || ""}
            onChange={(e) => set("phone", isAdd ? e.target.value.replace(/\D/g, "").slice(0, 10) : e.target.value)}
            placeholder={isAdd ? "10-digit mobile number" : ""}
          />
        </Row>
      ),
      email: (
        <Row label="Email" required error={err.email}>
          <Input className="h-9" type="email" value={v.email || ""} onChange={(e) => set("email", e.target.value)} />
        </Row>
      ),
      password: (
        <Row label="Password" required error={err.password}>
          <div className="relative">
            <Input
              className="h-9 pr-14"
              type={showPassword ? "text" : "password"}
              value={v.password || ""}
              onChange={(e) => set("password", e.target.value)}
              placeholder="Min 6 characters"
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((x) => !x)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </Row>
      ),
      gst: (
        <Row label="GSTIN" error={err.gstNumber}>
          <Input className="h-9" maxLength={15} value={v.gstNumber || ""} onChange={(e) => set("gstNumber", e.target.value.toUpperCase())} placeholder="Optional" />
        </Row>
      ),
      status: (
        <Row label="Status" required>
          <Select value={v.status} onValueChange={(val) => set("status", val)}>
            <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
            <SelectContent>
              {FRANCHISE_STATUSES.map((st) => <SelectItem key={st.value} value={st.value}>{st.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </Row>
      ),
      hours: (
        <Row label="Working Hours">
          <Input className="h-9" value={v.workingHours || ""} onChange={(e) => set("workingHours", e.target.value)} placeholder="10:00 AM - 7:00 PM" />
        </Row>
      ),
      commission: (
        <Row label="Commission %" required error={err.commissionPercent}>
          <Input className="h-9" type="number" min={0} max={100} step="0.1" value={v.commissionPercent ?? ""} onChange={(e) => set("commissionPercent", e.target.value)} placeholder="e.g. 10" />
        </Row>
      ),
      limit: (
        <Row label="Listing Limit" required error={err.listingLimit}>
          <Input className="h-9" type="number" min={0} step="1" value={v.listingLimit ?? ""} onChange={(e) => set("listingLimit", e.target.value)} />
        </Row>
      ),
      state: (
        <Row label="State" required error={err.state}>
          <Select value={v.state || ""} onValueChange={onState}>
            <SelectTrigger className="h-9"><SelectValue placeholder="Select state" /></SelectTrigger>
            <SelectContent>
              {stateOpts.map((st) => <SelectItem key={st._id} value={st._id}>{st.name}</SelectItem>)}
            </SelectContent>
          </Select>
        </Row>
      ),
      city: (
        <Row label="City" required error={err.city}>
          <Select value={v.city || ""} onValueChange={onCity} disabled={!v.state}>
            <SelectTrigger className="h-9"><SelectValue placeholder={v.state ? "Select city" : "Select state first"} /></SelectTrigger>
            <SelectContent>
              {cityOpts.map((c) => <SelectItem key={c._id} value={c._id}>{c.name}</SelectItem>)}
            </SelectContent>
          </Select>
        </Row>
      ),
      bank: (
        <Row label="Bank Name">
          <Input className="h-9" value={v.bankName || ""} onChange={(e) => set("bankName", e.target.value)} />
        </Row>
      ),
      account: (
        <Row label="Account No." required={isAdd} error={err.bankAccountNumber}>
          <Input className="h-9" inputMode="numeric" value={v.bankAccountNumber || ""} onChange={(e) => set("bankAccountNumber", e.target.value.replace(/\D/g, ""))} />
        </Row>
      ),
      ifsc: (
        <Row label="IFSC Code" required={isAdd} error={err.ifscCode}>
          <Input className="h-9" maxLength={11} value={v.ifscCode || ""} onChange={(e) => set("ifscCode", e.target.value.toUpperCase())} placeholder="e.g. SBIN0001234" />
        </Row>
      ),
      upi: (
        <Row label="UPI ID">
          <Input className="h-9" value={v.upiId || ""} onChange={(e) => set("upiId", e.target.value)} placeholder="name@bank" />
        </Row>
      ),
      profile: (
        <Row label="Profile Image">
          <Input
            className="h-9"
            key={isAdd ? `p-${fileKey}` : `ep-${editFileKey}`}
            type="file"
            accept="image/*"
            onChange={(e) => (isAdd ? setProfileFile(e.target.files?.[0] || null) : setProfileImageFile(e.target.files?.[0] || null))}
          />
        </Row>
      ),
      kyc: (
        <Row label="KYC Documents">
          <Input
            className="h-9"
            key={isAdd ? `k-${fileKey}` : `ek-${editFileKey}`}
            type="file"
            multiple
            accept="image/*,.pdf"
            onChange={(e) => {
              const files = Array.from(e.target.files || []).slice(0, 5);
              if (isAdd) setKycFiles(files);
              else setEditKycFiles(files);
            }}
          />
          {!isAdd && (sf?.kycDocuments?.length || 0) > 0 && (
            <p className="mt-1 text-[11px] text-muted-foreground">{sf?.kycDocuments?.length} already uploaded. New files get added.</p>
          )}
        </Row>
      ),
      address: (
        <Row label="Address" required error={err.address}>
          <Textarea rows={2} value={v.address || ""} onChange={(e) => set("address", e.target.value)} />
        </Row>
      ),
      managed: (
        <Row label="Managed Cities">
          {cityOpts.length === 0 ? (
            <p className="pt-2 text-xs text-muted-foreground">Select a state to choose the cities.</p>
          ) : (
            <>
              <div className="flex max-h-24 flex-wrap gap-2 overflow-y-auto rounded-md border p-2">
                {cityOpts.map((c) => {
                  const selected = (v.managedCities || []).includes(c._id);
                  const isPrimary = c._id === v.city;
                  return (
                    <button
                      key={c._id}
                      type="button"
                      onClick={() => onToggle(c._id)}
                      disabled={isPrimary}
                      className={`rounded-full border px-3 py-0.5 text-xs transition-colors ${
                        selected ? "border-indigo-600 bg-indigo-600 text-white" : "bg-background hover:bg-muted"
                      } ${isPrimary ? "cursor-default" : ""}`}
                    >
                      {c.name}
                    </button>
                  );
                })}
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Selected city is always included. One city can belong to only one franchise.
              </p>
            </>
          )}
        </Row>
      ),
    };

    const order = isAdd
      ? ["name", "code", "owner", "phone", "email", "password", "gst", "status", "state", "city", "account", "ifsc", "commission", "profile", "address", "managed", "kyc"]
      : ["name", "code", "owner", "phone", "email", "gst", "hours", "commission", "limit", "bank", "account", "ifsc", "upi", "profile", "state", "city", "address", "managed", "kyc"];
    const full = ["address", "managed", "kyc"];

    return (
      <div className="grid grid-cols-1 gap-x-8 gap-y-3 md:grid-cols-2">
        {order.map((k) => (
          <div key={k} className={full.includes(k) ? "md:col-span-2" : ""}>{F[k]}</div>
        ))}
      </div>
    );
  };

  // ================= Render =================
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 p-6">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/5 blur-3xl rounded-full" />
      </div>

      <div className="relative space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-500/25">
              <Building2 className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Franchise Management</h1>
              <p className="text-muted-foreground">Monitor and manage all partners and inquiries</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleRefresh} variant="outline" disabled={loading || inqLoading} className="gap-2">
              <RefreshCw className={`h-4 w-4 ${loading || inqLoading ? "animate-spin" : ""}`} /> Refresh
            </Button>
            <Button onClick={openAddDialog} className="gap-2 bg-indigo-600 hover:bg-indigo-700">
              <Plus className="h-4 w-4" /> Add New Franchise
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="inline-flex rounded-lg border bg-muted/40 p-1 gap-1">
          <Button
            variant={activeTab === "franchises" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("franchises")}
            className="gap-2"
          >
            <Building2 className="h-4 w-4" /> Franchises
          </Button>
          <Button
            variant={activeTab === "inquiries" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("inquiries")}
            className="gap-2"
          >
            <Inbox className="h-4 w-4" /> Inquiries
            {newCount > 0 && (
              <span className="ml-1 rounded-full bg-blue-600 px-1.5 text-[10px] font-semibold text-white">{newCount}</span>
            )}
          </Button>
        </div>

        {/* ================= FRANCHISES TAB ================= */}
        {activeTab === "franchises" && (
          <>
            <Card className="backdrop-blur-sm bg-card/80 border-border/50">
              <CardContent className="p-4 flex flex-col lg:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, code, email or city..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2">
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[140px]"><Filter className="h-4 w-4 mr-2" /><SelectValue placeholder="Status" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="suspended">Suspended</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-border/50 shadow-xl">
              <CardHeader className="bg-muted/30 border-b">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <ListChecks className="h-5 w-5 text-indigo-500" />
                  All Franchises
                  <Badge variant="secondary">{filteredFranchises.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {loading ? (
                  <div className="p-8 space-y-4"><Skeleton className="h-10 w-full" /><Skeleton className="h-10 w-full" /></div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/20">
                          <TableHead>Franchise</TableHead>
                          <TableHead>Owner</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Contact</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredFranchises.map((franchise) => (
                          <TableRow key={franchise._id} className="group hover:bg-muted/30 transition-colors">
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <img src={franchise.profileImage} className="h-9 w-9 rounded-full object-cover ring-1 ring-border" />
                                <div>
                                  <p className="font-medium">{franchise.franchiseName}</p>
                                  <code className="text-[10px] bg-muted px-1.5 rounded">{franchise.franchiseCode}</code>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="text-sm">{franchise.fullName}</TableCell>
                            <TableCell>
                              <div className="flex flex-col">
                                <span className="text-sm font-medium">
                                  {franchise.managedCities && franchise.managedCities.length > 0
                                    ? franchise.managedCities.map((c) => c.name).join(", ")
                                    : "N/A"}
                                </span>
                                <span className="text-[10px] text-muted-foreground">{franchise.state?.name}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="text-[11px] space-y-0.5">
                                <p className="flex items-center gap-1"><Mail className="h-3 w-3" />{franchise.email}</p>
                                <p className="flex items-center gap-1"><Phone className="h-3 w-3" />{franchise.phone}</p>
                              </div>
                            </TableCell>
                            <TableCell>{getStatusBadge(franchise)}</TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-48">
                                  <DropdownMenuItem onClick={() => handleViewDetails(franchise)}><Eye className="h-4 w-4 mr-2" />View Details</DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleEditFranchise(franchise)}><Pencil className="h-4 w-4 mr-2" />Edit</DropdownMenuItem>
                                  <DropdownMenuSub>
                                    <DropdownMenuSubTrigger>
                                      <CheckCircle2 className="h-4 w-4 mr-2" />Update Status
                                    </DropdownMenuSubTrigger>
                                    <DropdownMenuSubContent>
                                      {FRANCHISE_STATUSES.map((st) => {
                                        const current = (franchise.isSuspended ? "suspended" : franchise.status) === st.value;
                                        return (
                                          <DropdownMenuItem
                                            key={st.value}
                                            disabled={current || franchise.isBlacklisted}
                                            onClick={() => handleQuickStatus(franchise, st.value)}
                                          >
                                            {st.label}
                                            {current && <span className="ml-auto pl-4 text-xs text-muted-foreground">Current</span>}
                                          </DropdownMenuItem>
                                        );
                                      })}
                                    </DropdownMenuSubContent>
                                  </DropdownMenuSub>
                                  {franchise.isBlacklisted && (
                                    <>
                                      <DropdownMenuSeparator />
                                      <DropdownMenuItem onClick={() => handleReactivate(franchise)} className="text-emerald-600">
                                        <UserCheck className="h-4 w-4 mr-2" />Reactivate
                                      </DropdownMenuItem>
                                    </>
                                  )}
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        )}

        {/* ================= INQUIRIES TAB ================= */}
        {activeTab === "inquiries" && (
          <>
            <Card className="backdrop-blur-sm bg-card/80 border-border/50">
              <CardContent className="p-4 flex flex-col lg:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, phone or email..."
                    value={inqSearch}
                    onChange={(e) => setInqSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={inqStatusFilter} onValueChange={(v) => { setInqStatusFilter(v); setPage(1); }}>
                  <SelectTrigger className="w-[170px]"><Filter className="h-4 w-4 mr-2" /><SelectValue placeholder="Status" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    {INQUIRY_STATUSES.map((s) => (
                      <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-border/50 shadow-xl">
              <CardHeader className="bg-muted/30 border-b">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <Inbox className="h-5 w-5 text-indigo-500" />
                  Franchise Inquiries
                  <Badge variant="secondary">{pagination.total}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {inqLoading ? (
                  <div className="p-8 space-y-4"><Skeleton className="h-10 w-full" /><Skeleton className="h-10 w-full" /><Skeleton className="h-10 w-full" /></div>
                ) : inquiries.length === 0 ? (
                  <div className="p-12 text-center text-muted-foreground">
                    <Inbox className="h-10 w-10 mx-auto mb-3 opacity-40" />
                    <p className="font-medium">No inquiries found</p>
                    <p className="text-sm">Try a different filter or search.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/20">
                          <TableHead>Applicant</TableHead>
                          <TableHead>Contact</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {inquiries.map((inq) => (
                          <TableRow key={inq._id} className="hover:bg-muted/30 transition-colors">
                            <TableCell>
                              <p className="font-medium">{inq.name}</p>
                              {inq.message && (
                                <p className="text-[11px] text-muted-foreground truncate max-w-[220px]">{inq.message}</p>
                              )}
                            </TableCell>
                            <TableCell>
                              <div className="text-[11px] space-y-0.5">
                                <p className="flex items-center gap-1"><Phone className="h-3 w-3" />{inq.phone}</p>
                                {inq.email && <p className="flex items-center gap-1"><Mail className="h-3 w-3" />{inq.email}</p>}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-col">
                                <span className="text-sm font-medium">{inq.city?.name || "N/A"}</span>
                                <span className="text-[10px] text-muted-foreground">{inq.state?.name}</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-sm">{formatDate(inq.createdAt)}</TableCell>
                            <TableCell>{getInquiryBadge(inq.status)}</TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-48">
                                  <DropdownMenuItem onClick={() => handleViewInquiry(inq)}><Eye className="h-4 w-4 mr-2" />View Details</DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleInquiryStatus(inq)}><Pencil className="h-4 w-4 mr-2" />Update Status / Notes</DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem onClick={() => handleInquiryDelete(inq)} className="text-red-600">
                                    <Trash2 className="h-4 w-4 mr-2" />Delete
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}

                {pagination.totalPages > 1 && (
                  <div className="flex items-center justify-between border-t p-4">
                    <p className="text-sm text-muted-foreground">
                      Page {page} of {pagination.totalPages}
                    </p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                        <ChevronLeft className="h-4 w-4" /> Prev
                      </Button>
                      <Button variant="outline" size="sm" disabled={page >= pagination.totalPages} onClick={() => setPage((p) => p + 1)}>
                        Next <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </div>

      {/* ================= ADD NEW FRANCHISE ================= */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="w-[95vw] max-w-4xl max-h-[92vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl">Add New Franchise</DialogTitle>
            <DialogDescription>Fields marked with * are required.</DialogDescription>
          </DialogHeader>

          {renderFormFields("add")}

          <DialogFooter className="pt-2">
            <Button variant="outline" onClick={() => setAddOpen(false)} disabled={submitting}>Cancel</Button>
            <Button onClick={submitFranchiseForm} disabled={submitting} className="bg-indigo-600 hover:bg-indigo-700">
              {submitting ? "Creating..." : "Create Franchise"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ================= FRANCHISE DIALOGS ================= */}
      {/* ===== View (simple details) / Edit (same form as Add) ===== */}
      <Dialog
        open={editModalOpen}
        onOpenChange={(o) => {
          setEditModalOpen(o);
          if (!o) setIsEditing(false);
        }}
      >
        <DialogContent className="w-[95vw] max-w-5xl max-h-[92vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center gap-3 pr-8">
              <div className="min-w-0 flex-1">
                <DialogTitle className="flex flex-wrap items-center gap-2 text-xl">
                  {isEditing ? "Edit Franchise" : "Franchise Details"}
                  {sf && getStatusBadge(sf)}
                </DialogTitle>
                <DialogDescription>
                  {isEditing
                    ? `Editing ${sf?.franchiseName}. Status is changed from "Update Status".`
                    : sf?.franchiseName}
                </DialogDescription>
              </div>
              {!isEditing && (
                <Button variant="outline" size="icon" onClick={() => setIsEditing(true)} title="Edit" aria-label="Edit franchise">
                  <Pencil className="h-4 w-4" />
                </Button>
              )}
            </div>
          </DialogHeader>

          {!isEditing && sf && (
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 border-t pt-5 sm:grid-cols-2 lg:grid-cols-4">
              <ViewItem label="Franchise Name" value={sf.franchiseName} />
              <ViewItem label="Franchise Code" value={sf.franchiseCode} />
              <ViewItem label="Owner Name" value={sf.fullName} />
              <ViewItem label="Phone" value={sf.phone} />

              <ViewItem label="Email" value={sf.email} />
              <ViewItem label="GSTIN" value={sf.gstNumber} />
              <ViewItem label="Working Hours" value={sf.workingHours} />
              <ViewItem label="Commission %" value={`${sf.commissionPercent ?? 0}%`} />

              <ViewItem label="Listings" value={`${sf.usedListings ?? 0} used of ${sf.listingLimit ?? 0}`} />
              <ViewItem label="Added On" value={formatDate(sf.createdAt)} />
              <ViewItem label="Bank Name" value={sf.bankName} />
              <ViewItem label="UPI ID" value={sf.upiId} />

              <ViewItem label="Account No." value={sf.bankAccountNumber} />
              <ViewItem label="IFSC Code" value={sf.ifscCode} />
              <ViewItem label="State" value={sf.state?.name} />
              <ViewItem label="City" value={sf.city?.name} />

              <ViewItem label="Address" value={sf.address} className="sm:col-span-2" />
              <ViewItem
                label="Managed Cities"
                value={sf.managedCities && sf.managedCities.length > 0 ? sf.managedCities.map((c) => c.name).join(", ") : ""}
                className="sm:col-span-2"
              />

              <ViewItem
                label="KYC Documents"
                className="sm:col-span-2 lg:col-span-4"
                value={
                  sf.kycDocuments && sf.kycDocuments.length > 0 ? (
                    <span className="flex flex-wrap gap-x-4 gap-y-1">
                      {sf.kycDocuments.map((doc, idx) => (
                        <a key={idx} href={doc} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline">
                          Document {idx + 1}
                        </a>
                      ))}
                    </span>
                  ) : (
                    ""
                  )
                }
              />
            </div>
          )}

          {isEditing && renderFormFields("edit")}

          <DialogFooter className="pt-2">
            {isEditing ? (
              <>
                <Button variant="outline" onClick={cancelEdit} disabled={savingEdit}>Cancel</Button>
                <Button onClick={saveEditForm} disabled={savingEdit} className="bg-indigo-600 hover:bg-indigo-700">
                  {savingEdit ? "Saving..." : "Save Changes"}
                </Button>
              </>
            ) : (
              <Button variant="outline" onClick={() => setEditModalOpen(false)}>Close</Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ================= INQUIRY DIALOGS ================= */}
      <Sheet open={inqViewOpen} onOpenChange={setInqViewOpen}>
        <SheetContent className="w-full sm:max-w-md overflow-y-auto">
          {selectedInquiry && (
            <div className="space-y-6">
              <SheetHeader className="border-b pb-4">
                <SheetTitle className="text-2xl">{selectedInquiry.name}</SheetTitle>
                <SheetDescription className="flex items-center gap-2">
                  {getInquiryBadge(selectedInquiry.status)} Received {formatDate(selectedInquiry.createdAt)}
                </SheetDescription>
              </SheetHeader>

              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-muted-foreground flex items-center gap-2"><User className="h-4 w-4" /> Contact</h4>
                <div className="grid gap-2 p-4 bg-muted/30 rounded-lg text-sm">
                  <div className="flex justify-between"><span>Phone</span><a href={`tel:${selectedInquiry.phone}`} className="font-medium">{selectedInquiry.phone}</a></div>
                  <div className="flex justify-between"><span>Email</span><span className="font-medium">{selectedInquiry.email || "-"}</span></div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-muted-foreground flex items-center gap-2"><MapPin className="h-4 w-4" /> Location</h4>
                <div className="grid grid-cols-2 gap-4 p-4 bg-muted/30 rounded-lg">
                  <div><p className="text-xs text-muted-foreground">State</p><p className="font-medium">{selectedInquiry.state?.name || "-"}</p></div>
                  <div><p className="text-xs text-muted-foreground">City</p><p className="font-medium">{selectedInquiry.city?.name || "-"}</p></div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-muted-foreground flex items-center gap-2"><MessageSquare className="h-4 w-4" /> Message</h4>
                <p className="p-4 bg-muted/30 rounded-lg text-sm whitespace-pre-wrap">{selectedInquiry.message || "No message"}</p>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-muted-foreground flex items-center gap-2"><FileText className="h-4 w-4" /> Admin Notes</h4>
                <p className="p-4 bg-muted/30 rounded-lg text-sm whitespace-pre-wrap">{selectedInquiry.notes || "No notes yet"}</p>
              </div>

              <Button className="w-full" onClick={() => { setInqViewOpen(false); handleInquiryStatus(selectedInquiry); }}>
                <Pencil className="h-4 w-4 mr-2" /> Update Status / Notes
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <Dialog open={inqStatusOpen} onOpenChange={setInqStatusOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Inquiry</DialogTitle>
            <DialogDescription>{selectedInquiry?.name} • {selectedInquiry?.phone}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={inqStatusForm.status} onValueChange={(v) => setInqStatusForm({ ...inqStatusForm, status: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {INQUIRY_STATUSES.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea
                value={inqStatusForm.notes}
                onChange={(e) => setInqStatusForm({ ...inqStatusForm, notes: e.target.value })}
                placeholder="Call summary, budget, next step..."
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setInqStatusOpen(false)}>Cancel</Button>
            <Button onClick={saveInquiryStatus}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={inqDeleteOpen} onOpenChange={setInqDeleteOpen}>
        <DialogContent>
          <DialogHeader className="text-red-600"><DialogTitle>Delete Inquiry?</DialogTitle></DialogHeader>
          <div className="py-4 text-sm text-muted-foreground">
            The inquiry from <strong>{selectedInquiry?.name}</strong> will be deleted permanently. This cannot be undone.
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setInqDeleteOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={confirmInquiryDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default FranchiseManagement;