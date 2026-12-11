
import { useState, useEffect, useMemo, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import {
  Users,
  Search,
  MoreHorizontal,
  Eye,
  Edit,
  Lock,
  Unlock,
  Ban,
  ShieldOff,
  KeyRound,
  Trash2,
  RefreshCw,
  MapPin,
  Phone,
  Mail,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Filter,
  UserCircle,
} from "lucide-react";

// ============ API IMPORTS ============
import {
  getUsersByRole,
  updateUserStatus,
  updateUserByAdmin,
  deleteUserByAdmin,
  resetUserPasswordByAdmin,
  blacklistUser,
} from "../../services/adminService";

// ============ HELPER: safely extract string from populated field or ID string ============
/**
 * Backend sometimes returns a populated object { _id, name }
 * and sometimes a raw ObjectId string, and sometimes null.
 * This normalises all cases to a plain string for safe rendering.
 */
const resolveField = (
  value: { _id?: string; name?: string } | string | null | undefined,
  fallback = "N/A"
): string => {
  if (!value) return fallback;
  if (typeof value === "string") return value || fallback;
  if (typeof value === "object" && value.name) return value.name;
  return fallback;
};

// ============ TYPES ============
interface User {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  role: "user";
  isActive: boolean;
  isBlacklisted?: boolean;
  blacklistReason?: string;
  // All location fields stored as plain strings after mapping
  country: string;
  state: string;
  city: string;
  pincode: string;
  profileImage?: string;
  createdAt: string;
}

type StatusFilter = "all" | "active" | "blocked";
type BlacklistFilter = "all" | "yes" | "no";

// ============ MAIN COMPONENT ============
const UserManagement = () => {
  const { toast } = useToast();

  // States
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // Filters
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [blacklistFilter, setBlacklistFilter] = useState<BlacklistFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Selected user & modals
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [resetPasswordModalOpen, setResetPasswordModalOpen] = useState(false);
  const [blacklistModalOpen, setBlacklistModalOpen] = useState(false);

  // Edit form
  const [editForm, setEditForm] = useState<Partial<User>>({});
  const [blacklistReason, setBlacklistReason] = useState("");

  // ============ DEBOUNCED SEARCH ============
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // ============ FETCH USERS ============
  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getUsersByRole("user");
      const rawUsers = response.data || response.users || [];

      const mappedUsers: User[] = rawUsers.map((u: any) => ({
        _id: u._id,
        fullName: u.fullName || u.name || "Unknown User",
        email: u.email || "",
        phone: u.phone || "N/A",
        role: "user",
        isActive: u.isActive !== undefined ? u.isActive : u.status === "active",
        isBlacklisted: u.isBlacklisted || false,
        blacklistReason: u.blacklistReason || "",

        // ✅ FIX: Always resolve to plain string — handles object, ID string, or null
        country: resolveField(u.country),
        state: resolveField(u.state),
        city: resolveField(u.city),   // city can be { _id, name } → becomes "Indore"
        pincode: u.pincode || "N/A",

        profileImage: u.profileImage || "",
        createdAt: u.createdAt || new Date().toISOString(),
      }));

      setUsers(mappedUsers);
    } catch (error: any) {
      console.error("Fetch error:", error);
      toast({
        title: "Failed to fetch users",
        description: error.message || "Server Error",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // ============ FILTERED USERS ============
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      if (debouncedSearch) {
        const query = debouncedSearch.toLowerCase();
        const matchesSearch =
          user.fullName.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query) ||
          user.phone.includes(query);
        if (!matchesSearch) return false;
      }

      if (statusFilter === "active" && !user.isActive) return false;
      if (statusFilter === "blocked" && user.isActive) return false;

      if (blacklistFilter === "yes" && !user.isBlacklisted) return false;
      if (blacklistFilter === "no" && user.isBlacklisted) return false;

      return true;
    });
  }, [users, debouncedSearch, statusFilter, blacklistFilter]);

  // ============ ACTIONS ============

  // 1. Block / Unblock
  const handleBlockUnblock = async (user: User) => {
    setActionLoading(user._id);
    try {
      const newStatus = !user.isActive;
      await updateUserStatus(user._id, newStatus);
      setUsers((prev) =>
        prev.map((u) => (u._id === user._id ? { ...u, isActive: newStatus } : u))
      );
      toast({
        title: newStatus ? "User unblocked" : "User blocked",
        description: `${user.fullName} has been ${newStatus ? "unblocked" : "blocked"} successfully.`,
      });
    } catch (error: any) {
      toast({ title: "Action failed", description: error.message, variant: "destructive" });
    } finally {
      setActionLoading(null);
    }
  };

  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setViewModalOpen(true);
  };

  const handleEditOpen = (user: User) => {
    setSelectedUser(user);
    // ✅ FIX: editForm fields are already plain strings after mapping — safe to set directly
    setEditForm({
      fullName: user.fullName,
      phone: user.phone,
      country: user.country,
      state: user.state,
      city: user.city,
      pincode: user.pincode,
    });
    setEditModalOpen(true);
  };

  // 2. Save Edit
  const handleEditSave = async () => {
    if (!selectedUser) return;
    setActionLoading(selectedUser._id);
    try {
      const payload = {
        fullName: editForm.fullName,
        name: editForm.fullName,
        phone: editForm.phone,
        country: editForm.country,
        state: editForm.state,
        city: editForm.city,
        pincode: editForm.pincode,
      };
      await updateUserByAdmin(selectedUser._id, payload);
      setUsers((prev) =>
        prev.map((u) => (u._id === selectedUser._id ? { ...u, ...editForm } : u))
      );
      toast({ title: "User updated successfully" });
      setEditModalOpen(false);
    } catch (error: any) {
      toast({ title: "Update failed", description: error.message, variant: "destructive" });
    } finally {
      setActionLoading(null);
    }
  };

  // 3. Delete User
  const handleDeleteUser = async () => {
    if (!selectedUser) return;
    setActionLoading(selectedUser._id);
    try {
      await deleteUserByAdmin(selectedUser._id);
      setUsers((prev) => prev.filter((u) => u._id !== selectedUser._id));
      toast({ title: "User deleted successfully" });
      setDeleteModalOpen(false);
    } catch (error: any) {
      toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    } finally {
      setActionLoading(null);
    }
  };

  // 4. Reset Password
  const handleResetPassword = async () => {
    if (!selectedUser) return;
    setActionLoading(selectedUser._id);
    try {
      const tempPassword = Math.random().toString(36).slice(-8);
      await resetUserPasswordByAdmin(selectedUser._id, tempPassword);
      toast({
        title: "Password reset successful",
        description: `New password: ${tempPassword}`,
      });
      setResetPasswordModalOpen(false);
    } catch (error: any) {
      toast({ title: "Password reset failed", description: error.message, variant: "destructive" });
    } finally {
      setActionLoading(null);
    }
  };

  // 5. Blacklist / Unblacklist
  const handleBlacklist = async () => {
    if (!selectedUser) return;
    setActionLoading(selectedUser._id);
    try {
      const willBlacklist = !selectedUser.isBlacklisted;
      await blacklistUser(selectedUser._id, willBlacklist);
      setUsers((prev) =>
        prev.map((u) =>
          u._id === selectedUser._id
            ? {
                ...u,
                isBlacklisted: willBlacklist,
                blacklistReason: willBlacklist ? blacklistReason : undefined,
              }
            : u
        )
      );
      toast({
        title: willBlacklist ? "User blacklisted" : "User removed from blacklist",
        description: `${selectedUser.fullName} has been ${willBlacklist ? "blacklisted" : "removed from blacklist"}.`,
      });
      setBlacklistModalOpen(false);
      setBlacklistReason("");
    } catch (error: any) {
      toast({ title: "Action failed", description: error.message, variant: "destructive" });
    } finally {
      setActionLoading(null);
    }
  };

  const openBlacklistModal = (user: User) => {
    setSelectedUser(user);
    setBlacklistReason(user.blacklistReason || "");
    setBlacklistModalOpen(true);
  };

  const openDeleteModal = (user: User) => {
    setSelectedUser(user);
    setDeleteModalOpen(true);
  };

  const openResetPasswordModal = (user: User) => {
    setSelectedUser(user);
    setResetPasswordModalOpen(true);
  };

  // ============ RENDER ============
  return (
    <div className="min-h-screen bg-background p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-primary/10">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">User Management</h1>
              <p className="text-muted-foreground text-sm">Manage all registered users</p>
            </div>
          </div>
          <Button onClick={fetchUsers} variant="outline" className="gap-2 self-start sm:self-auto">
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>

        {/* Filters Card */}
        <Card className="animate-slide-up shadow-sm">
          <CardContent className="p-4 md:p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, email, or phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex flex-wrap gap-3">
                <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as StatusFilter)}>
                  <SelectTrigger className="w-[140px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="blocked">Blocked</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={blacklistFilter} onValueChange={(v) => setBlacklistFilter(v as BlacklistFilter)}>
                  <SelectTrigger className="w-[160px]">
                    <Ban className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Blacklisted" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Users</SelectItem>
                    <SelectItem value="yes">Blacklisted</SelectItem>
                    <SelectItem value="no">Not Blacklisted</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Users Table */}
        <Card className="animate-slide-up shadow-sm" style={{ animationDelay: "0.1s" }}>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <UserCircle className="h-5 w-5 text-muted-foreground" />
              Users ({filteredUsers.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="w-full">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30 hover:bg-muted/30">
                    <TableHead className="min-w-[200px]">User</TableHead>
                    <TableHead className="min-w-[180px]">Contact</TableHead>
                    <TableHead className="min-w-[150px]">Location</TableHead>
                    <TableHead className="min-w-[120px]">Status</TableHead>
                    <TableHead className="min-w-[110px]">Joined</TableHead>
                    <TableHead className="text-right min-w-[80px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    Array.from({ length: 6 }).map((_, i) => (
                      <TableRow key={i}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Skeleton className="h-10 w-10 rounded-full" />
                            <Skeleton className="h-4 w-28" />
                          </div>
                        </TableCell>
                        <TableCell><Skeleton className="h-4 w-36" /></TableCell>
                        <TableCell><Skeleton className="h-4 w-28" /></TableCell>
                        <TableCell><Skeleton className="h-6 w-16 rounded-full" /></TableCell>
                        <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                        <TableCell><Skeleton className="h-8 w-8 ml-auto rounded" /></TableCell>
                      </TableRow>
                    ))
                  ) : filteredUsers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="h-48 text-center">
                        <div className="flex flex-col items-center justify-center gap-3 text-muted-foreground">
                          <div className="p-4 rounded-full bg-muted/50">
                            <Users className="h-10 w-10 opacity-50" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">No users found</p>
                            <p className="text-sm">Try adjusting your search or filters</p>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredUsers.map((user, index) => (
                      <TableRow
                        key={user._id}
                        className="animate-fade-in group hover:bg-muted/30 transition-colors"
                        style={{ animationDelay: `${index * 0.02}s` }}
                      >
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10 border-2 border-background shadow-sm">
                              <AvatarImage src={user.profileImage} alt={user.fullName} />
                              <AvatarFallback className="bg-primary/10 text-primary font-medium">
                                {user.fullName.split(" ").map((n) => n[0]).join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-foreground">{user.fullName}</p>
                              <Badge variant="outline" className="text-xs bg-slate-50 text-slate-600 border-slate-200 mt-0.5">
                                User
                              </Badge>
                            </div>
                          </div>
                        </TableCell>

                        <TableCell>
                          <div className="space-y-1">
                            <p className="text-sm flex items-center gap-1.5">
                              <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                              <span className="truncate max-w-[180px]">{user.email}</span>
                            </p>
                            <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                              <Phone className="h-3.5 w-3.5" />
                              {user.phone}
                            </p>
                          </div>
                        </TableCell>

                        <TableCell>
                          {/* ✅ FIX: user.city is now always a plain string */}
                          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <MapPin className="h-3.5 w-3.5" />
                            <span>{user.city}</span>
                          </div>
                        </TableCell>

                        <TableCell>
                          <div className="flex flex-col gap-1">
                            <Badge
                              variant="outline"
                              className={
                                user.isActive
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200 w-fit"
                                  : "bg-red-50 text-red-700 border-red-200 w-fit"
                              }
                            >
                              {user.isActive ? (
                                <><CheckCircle2 className="h-3 w-3 mr-1" /> Active</>
                              ) : (
                                <><XCircle className="h-3 w-3 mr-1" /> Blocked</>
                              )}
                            </Badge>
                            {user.isBlacklisted && (
                              <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200 w-fit">
                                <Ban className="h-3 w-3 mr-1" /> Blacklisted
                              </Badge>
                            )}
                          </div>
                        </TableCell>

                        <TableCell className="text-sm text-muted-foreground">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5" />
                            {new Date(user.createdAt).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })}
                          </div>
                        </TableCell>

                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                                disabled={actionLoading === user._id}
                              >
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48 bg-popover">
                              <DropdownMenuItem onClick={() => handleViewUser(user)}>
                                <Eye className="h-4 w-4 mr-2" /> View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleEditOpen(user)}>
                                <Edit className="h-4 w-4 mr-2" /> Edit User
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem onClick={() => handleBlockUnblock(user)}>
                                {user.isActive ? (
                                  <><Lock className="h-4 w-4 mr-2" /> Block User</>
                                ) : (
                                  <><Unlock className="h-4 w-4 mr-2" /> Unblock User</>
                                )}
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => openBlacklistModal(user)}>
                                {user.isBlacklisted ? (
                                  <><ShieldOff className="h-4 w-4 mr-2" /> Remove Blacklist</>
                                ) : (
                                  <><Ban className="h-4 w-4 mr-2" /> Blacklist User</>
                                )}
                              </DropdownMenuItem>
                              {/* <DropdownMenuItem onClick={() => openResetPasswordModal(user)}>
                                <KeyRound className="h-4 w-4 mr-2" /> Reset Password
                              </DropdownMenuItem> */}
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                onClick={() => openDeleteModal(user)}
                                className="text-destructive focus:text-destructive"
                              >
                                <Trash2 className="h-4 w-4 mr-2" /> Delete User
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* ============ VIEW USER MODAL ============ */}
        <Dialog open={viewModalOpen} onOpenChange={setViewModalOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-primary" />
                User Details
              </DialogTitle>
            </DialogHeader>
            {selectedUser && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16 border-4 border-background shadow-lg">
                    <AvatarImage src={selectedUser.profileImage} alt={selectedUser.fullName} />
                    <AvatarFallback className="bg-primary/10 text-primary text-xl font-bold">
                      {selectedUser.fullName.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold">{selectedUser.fullName}</h3>
                    <div className="flex flex-wrap gap-2 mt-1">
                      <Badge variant="outline" className="bg-slate-50 text-slate-600 border-slate-200">
                        User
                      </Badge>
                      <Badge
                        variant="outline"
                        className={
                          selectedUser.isActive
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-red-50 text-red-700 border-red-200"
                        }
                      >
                        {selectedUser.isActive ? "Active" : "Blocked"}
                      </Badge>
                      {selectedUser.isBlacklisted && (
                        <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                          Blacklisted
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{selectedUser.email}</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{selectedUser.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    {/* ✅ FIX: All location fields are plain strings — safe to render */}
                    <span className="text-sm">
                      {[selectedUser.city, selectedUser.state, selectedUser.country, selectedUser.pincode]
                        .filter((v) => v && v !== "N/A")
                        .join(", ") || "N/A"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">
                      Joined:{" "}
                      {new Date(selectedUser.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>

                {selectedUser.isBlacklisted && selectedUser.blacklistReason && (
                  <div className="p-4 rounded-lg border bg-orange-50 border-orange-200">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-orange-600" />
                      <span className="font-medium text-orange-700">Blacklist Reason</span>
                    </div>
                    <p className="text-sm text-orange-600">{selectedUser.blacklistReason}</p>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* ============ EDIT USER MODAL ============ */}
        <Dialog open={editModalOpen} onOpenChange={setEditModalOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Edit className="h-5 w-5 text-primary" />
                Edit User
              </DialogTitle>
              <DialogDescription>
                Update user information. Role cannot be changed.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  value={editForm.fullName || ""}
                  onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={editForm.phone || ""}
                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  {/* ✅ FIX: editForm.country is a plain string — no object rendering issue */}
                  <Input
                    id="country"
                    value={editForm.country || ""}
                    onChange={(e) => setEditForm({ ...editForm, country: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    value={editForm.state || ""}
                    onChange={(e) => setEditForm({ ...editForm, state: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={editForm.city || ""}
                    onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pincode">Pincode</Label>
                  <Input
                    id="pincode"
                    value={editForm.pincode || ""}
                    onChange={(e) => setEditForm({ ...editForm, pincode: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <DialogFooter className="mt-6">
              <Button variant="outline" onClick={() => setEditModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleEditSave} disabled={actionLoading === selectedUser?._id}>
                {actionLoading === selectedUser?._id ? "Saving..." : "Save Changes"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* ============ DELETE CONFIRMATION MODAL ============ */}
        <Dialog open={deleteModalOpen} onOpenChange={setDeleteModalOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-destructive">
                <Trash2 className="h-5 w-5" />
                Delete User
              </DialogTitle>
              <DialogDescription className="pt-2">
                Are you sure you want to delete <strong>{selectedUser?.fullName}</strong>? This action cannot be undone
                and all associated data will be permanently removed.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="mt-4">
              <Button variant="outline" onClick={() => setDeleteModalOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleDeleteUser}
                disabled={actionLoading === selectedUser?._id}
              >
                {actionLoading === selectedUser?._id ? "Deleting..." : "Delete User"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* ============ RESET PASSWORD MODAL ============ */}
        <Dialog open={resetPasswordModalOpen} onOpenChange={setResetPasswordModalOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <KeyRound className="h-5 w-5 text-primary" />
                Reset Password
              </DialogTitle>
              <DialogDescription className="pt-2">
                This will send a new password to <strong>{selectedUser?.email}</strong>. The user will need to change
                it upon next login.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="mt-4">
              <Button variant="outline" onClick={() => setResetPasswordModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleResetPassword} disabled={actionLoading === selectedUser?._id}>
                {actionLoading === selectedUser?._id ? "Resetting..." : "Reset Password"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* ============ BLACKLIST MODAL ============ */}
        <Dialog open={blacklistModalOpen} onOpenChange={setBlacklistModalOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {selectedUser?.isBlacklisted ? (
                  <><ShieldOff className="h-5 w-5 text-emerald-600" /> Remove from Blacklist</>
                ) : (
                  <><Ban className="h-5 w-5 text-orange-600" /> Blacklist User</>
                )}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                {selectedUser?.isBlacklisted
                  ? `Remove ${selectedUser?.fullName} from the blacklist? They will regain full access to the platform.`
                  : `Add ${selectedUser?.fullName} to the blacklist? They will be restricted from using the platform.`}
              </p>
              {!selectedUser?.isBlacklisted && (
                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for blacklisting</Label>
                  <Textarea
                    id="reason"
                    placeholder="Enter the reason for blacklisting this user..."
                    value={blacklistReason}
                    onChange={(e) => setBlacklistReason(e.target.value)}
                    rows={3}
                  />
                </div>
              )}
            </div>
            <DialogFooter className="mt-4">
              <Button variant="outline" onClick={() => setBlacklistModalOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleBlacklist}
                variant={selectedUser?.isBlacklisted ? "default" : "destructive"}
                disabled={
                  actionLoading === selectedUser?._id ||
                  (!selectedUser?.isBlacklisted && !blacklistReason.trim())
                }
              >
                {actionLoading === selectedUser?._id
                  ? "Processing..."
                  : selectedUser?.isBlacklisted
                  ? "Remove from Blacklist"
                  : "Blacklist User"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

      </div>
    </div>
  );
};

export default UserManagement;