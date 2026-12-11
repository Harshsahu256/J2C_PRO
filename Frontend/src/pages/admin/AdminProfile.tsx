
import React, { useState, useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { 
  User, Mail, Phone, Camera, Save, Lock, Trash2, 
  AlertTriangle, Loader2, Eye, EyeOff, Edit3, X,
  Building2, CreditCard, Upload, FileText, Clock
} from 'lucide-react';

// ✅ ADMIN API SERVICES
import { 
  getAdminProfile, 
  updateAdminProfile, 
  changeAdminPassword, 
  deleteAdminProfile 
} from '@/services/adminService';

// Interface matching Admin & Franchise Data
interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  role: string;
  profileImage: string | null;
  franchiseName?: string;
  address?: string;
  pincode?: string;
  workingHours?: string;
  bankDetails?: {
    accountNumber: string;
    ifscCode: string;
    bankName: string;
    upiId: string;
  };
}

const AdminProfile: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [selectedDocs, setSelectedDocs] = useState<FileList | null>(null); 
  const [isEditing, setIsEditing] = useState(false);
  
  const [showcurrentPassword, setShowcurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // ✅ Form State (Backend Keys mapping)
  const [editForm, setEditForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    franchiseName: '', // Mandatory for Backend
    address: '',       // Mandatory for Backend
    workingHours: '',
    pincode: '',    
    bankAccountNumber: '',
    ifscCode: '',
    bankName: '',
    upiId: ''
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await getAdminProfile();
      
      // Handle nested data from your API Response
      const userData = res?.data?.user || res?.user || res; 
      const franchiseData = res?.data?.franchise || {};

      const mergedData = { ...userData, ...franchiseData };
      setProfile(mergedData);
      setImagePreview(mergedData.profileImage || null);

      setEditForm({
        fullName: mergedData.fullName || '',
        email: mergedData.email || '',
        phone: mergedData.phone || '',
        franchiseName: mergedData.franchiseName || mergedData.fullName || '',
        address: mergedData.address || '',
        workingHours: mergedData.workingHours || '',
        pincode: mergedData.pincode?.trim() || '',
        bankAccountNumber: mergedData.bankDetails?.accountNumber || mergedData.bankAccountNumber || '',
        ifscCode: mergedData.bankDetails?.ifscCode || mergedData.ifscCode || '',
        bankName: mergedData.bankDetails?.bankName || mergedData.bankName || '',
        upiId: mergedData.bankDetails?.upiId || mergedData.upiId || ''
      });

    } catch (err: any) {
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation for Mandatory Fields (As per your backend error)
    if (!editForm.address.trim()) {
        toast.error("Address is mandatory");
        return;
    }

    try {
      setSaving(true);
      const formData = new FormData();

      // Backend expects these specific keys
      formData.append('fullName', editForm.fullName);
      formData.append('email', editForm.email);
      formData.append('phone', editForm.phone);
      formData.append('franchiseName', editForm.franchiseName);
      formData.append('address', editForm.address);
      formData.append('workingHours', editForm.workingHours);
      formData.append('bankAccountNumber', editForm.bankAccountNumber);
      formData.append('bankName', editForm.bankName);
      formData.append('ifscCode', editForm.ifscCode);
      formData.append('upiId', editForm.upiId);
      
      if (selectedImage) formData.append('profileImage', selectedImage);
      if (selectedDocs) {
         Array.from(selectedDocs).forEach(file => formData.append('documents', file));
      }

      await updateAdminProfile(formData);
      
      toast.success('Profile updated successfully!');
      setIsEditing(false);
      fetchProfile(); // Refresh data
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmNewPassword) {
      toast.error('Passwords do not match'); return;
    }
    try {
      setChangingPassword(true);
      await changeAdminPassword(passwordForm);
      toast.success('Password updated!');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Failed to change password');
    } finally {
      setChangingPassword(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <Loader2 className="w-12 h-12 text-primary animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground mb-2">Admin Settings</h1>
          <p className="text-muted-foreground">Manage your administrative profile and office details</p>
        </div>

        {/* 1. PROFILE SECTION */}
        <section className="glass-card animate-slide-up mb-6 overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-border/50">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <User className="w-5 h-5 text-primary" /> Profile Information
            </h3>
            {!isEditing ? (
              <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-all">
                <Edit3 className="w-4 h-4" /> Edit Details
              </button>
            ) : (
              <button onClick={() => setIsEditing(false)} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary rounded-lg transition-all">
                <X className="w-4 h-4" /> Cancel
              </button>
            )}
          </div>

          <div className="p-6">
            {/* Header Image */}
            <div className="flex flex-col sm:flex-row gap-6 items-start mb-8">
              <div className="relative group shrink-0">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary/20 shadow-lg bg-secondary">
                  {imagePreview ? <img src={imagePreview} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center"><User className="w-12 h-12 text-muted-foreground" /></div>}
                </div>
                {isEditing && (
                  <button onClick={() => fileInputRef.current?.click()} className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full shadow-lg hover:scale-105 transition-transform">
                    <Camera className="w-4 h-4" />
                  </button>
                )}
                <input ref={fileInputRef} type="file" accept="image/*" onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                        setSelectedImage(file);
                        const reader = new FileReader();
                        reader.onloadend = () => setImagePreview(reader.result as string);
                        reader.readAsDataURL(file);
                    }
                }} className="hidden" />
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h2 className="text-xl font-bold text-foreground">{profile?.fullName}</h2>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary text-white capitalize">
                    {profile?.role || 'Admin'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                   <span className="flex items-center gap-1"><Mail className="w-4 h-4"/> {profile?.email}</span>
                   <span className="flex items-center gap-1"><Phone className="w-4 h-4"/> {profile?.phone}</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleProfileUpdate} className="space-y-8">
              {/* --- PERSONAL DETAILS --- */}
              <div>
                <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-4 flex items-center gap-2">
                  <User className="w-4 h-4" /> Personal Details
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Full Name *</label>
                    <input disabled={!isEditing} value={editForm.fullName} onChange={(e) => setEditForm({...editForm, fullName: e.target.value})} className="w-full px-3 py-2 bg-secondary/30 border border-border/50 rounded-md focus:ring-1 focus:ring-primary outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Email *</label>
                    <input disabled={!isEditing} value={editForm.email} onChange={(e) => setEditForm({...editForm, email: e.target.value})} className="w-full px-3 py-2 bg-secondary/30 border border-border/50 rounded-md focus:ring-1 focus:ring-primary outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Phone *</label>
                    <input disabled={!isEditing} value={editForm.phone} onChange={(e) => setEditForm({...editForm, phone: e.target.value})} className="w-full px-3 py-2 bg-secondary/30 border border-border/50 rounded-md focus:ring-1 focus:ring-primary outline-none" />
                  </div>
                </div>
              </div>

              {/* --- OFFICE / FRANCHISE DETAILS --- */}
              <div>
                <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Building2 className="w-4 h-4" /> Office & Location
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Franchise/Office Name *</label>
                    <input disabled={!isEditing} value={editForm.franchiseName} onChange={(e) => setEditForm({...editForm, franchiseName: e.target.value})} placeholder="e.g. Admin HQ" className="w-full px-3 py-2 bg-secondary/30 border border-border/50 rounded-md focus:ring-1 focus:ring-primary outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Working Hours</label>
                    <div className="relative">
                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                        <input disabled={!isEditing} value={editForm.workingHours} onChange={(e) => setEditForm({...editForm, workingHours: e.target.value})} placeholder="10 AM - 6 PM" className="w-full pl-9 pr-3 py-2 bg-secondary/30 border border-border/50 rounded-md focus:ring-1 focus:ring-primary outline-none" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Pincode</label>
                    <input disabled value={editForm.pincode} className="w-full px-3 py-2 bg-secondary/10 border border-border/50 rounded-md cursor-not-allowed opacity-60" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Full Address *</label>
                    <textarea disabled={!isEditing} value={editForm.address} onChange={(e) => setEditForm({...editForm, address: e.target.value})} className="w-full px-3 py-2 bg-secondary/30 border border-border/50 rounded-md min-h-[42px] focus:ring-1 focus:ring-primary outline-none" placeholder="Enter complete office address" />
                  </div>
                </div>
              </div>

              {/* --- BANK INFORMATION --- */}
              <div>
                <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-4 flex items-center gap-2">
                  <CreditCard className="w-4 h-4" /> Bank Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Bank Name</label>
                    <input disabled={!isEditing} value={editForm.bankName} onChange={(e) => setEditForm({...editForm, bankName: e.target.value})} className="w-full px-3 py-2 bg-secondary/30 border border-border/50 rounded-md outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Account Number</label>
                    <input disabled={!isEditing} value={editForm.bankAccountNumber} onChange={(e) => setEditForm({...editForm, bankAccountNumber: e.target.value})} className="w-full px-3 py-2 bg-secondary/30 border border-border/50 rounded-md outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">IFSC Code</label>
                    <input disabled={!isEditing} value={editForm.ifscCode} onChange={(e) => setEditForm({...editForm, ifscCode: e.target.value})} className="w-full px-3 py-2 bg-secondary/30 border border-border/50 rounded-md outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">UPI ID</label>
                    <input disabled={!isEditing} value={editForm.upiId} onChange={(e) => setEditForm({...editForm, upiId: e.target.value})} className="w-full px-3 py-2 bg-secondary/30 border border-border/50 rounded-md outline-none" />
                  </div>
                </div>
              </div>

              {/* --- DOCUMENTS --- */}
              {isEditing && (
                <div className="animate-fade-in">
                  <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Upload className="w-4 h-4" /> KYC Documents
                  </h4>
                  <div className="border-2 border-dashed border-border/50 rounded-xl p-8 text-center hover:bg-secondary/20 transition-all cursor-pointer">
                    <input type="file" multiple className="hidden" id="docs" onChange={(e) => setSelectedDocs(e.target.files)} />
                    <label htmlFor="docs" className="cursor-pointer flex flex-col items-center">
                      <FileText className="w-10 h-10 text-muted-foreground mb-3" />
                      <p className="text-sm font-medium">Click to upload files</p>
                      <p className="text-xs text-muted-foreground mt-1">{selectedDocs ? `${selectedDocs.length} files selected` : "PDF, JPG, PNG (Max 5MB)"}</p>
                    </label>
                  </div>
                </div>
              )}

              {/* SAVE BUTTON */}
              {isEditing && (
                <div className="flex justify-end pt-6 border-t border-border/50">
                  <button type="submit" disabled={saving} className="flex items-center gap-2 px-10 py-3 bg-primary text-white rounded-lg font-bold shadow-lg shadow-primary/20 hover:opacity-90 transition-all disabled:opacity-50">
                    {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />} 
                    Save Changes
                  </button>
                </div>
              )}
            </form>
          </div>
        </section>

        {/* 2. PASSWORD SECTION */}
        <section className="glass-card mb-6 overflow-hidden">
          <div className="p-6 border-b border-border/50">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" /> Security
            </h3>
          </div>
          <form onSubmit={handlePasswordChange} className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Current Password</label>
                <div className="relative">
                  <input type={showcurrentPassword ? 'text' : 'password'} value={passwordForm.currentPassword} onChange={(e) => setPasswordForm({...passwordForm, currentPassword: e.target.value})} className="w-full px-4 py-2 bg-secondary/30 border border-border rounded-lg outline-none focus:ring-1 focus:ring-primary" />
                  <button type="button" onClick={() => setShowcurrentPassword(!showcurrentPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    {showcurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">New Password</label>
                <div className="relative">
                  <input type={showNewPassword ? 'text' : 'password'} value={passwordForm.newPassword} onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})} className="w-full px-4 py-2 bg-secondary/30 border border-border rounded-lg outline-none focus:ring-1 focus:ring-primary" />
                  <button type="button" onClick={() => setShowNewPassword(!showNewPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Confirm New Password</label>
                <input type="password" value={passwordForm.confirmNewPassword} onChange={(e) => setPasswordForm({...passwordForm, confirmNewPassword: e.target.value})} className="w-full px-4 py-2 bg-secondary/30 border border-border rounded-lg outline-none focus:ring-1 focus:ring-primary" />
              </div>
            </div>
            <div className="flex justify-end">
              <button type="submit" disabled={changingPassword} className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-all disabled:opacity-50">
                {changingPassword ? "Updating..." : "Update Password"}
              </button>
            </div>
          </form>
        </section>

        {/* 3. DELETE SECTION */}
        <section className="glass-card border border-destructive/20 p-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="text-lg font-bold text-destructive flex items-center gap-2"><AlertTriangle className="w-5 h-5" /> Danger Zone</h3>
            <p className="text-sm text-muted-foreground">Permanently delete your admin account and all associated data.</p>
          </div>
          <button onClick={() => setShowDeleteModal(true)} className="px-6 py-2.5 bg-destructive text-white rounded-lg font-bold hover:bg-destructive/90 transition-all">
            Delete Account
          </button>
        </section>
      </div>

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <div className="glass-card max-w-md w-full p-8 text-center animate-scale-in">
            <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-8 h-8 text-destructive" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Are you absolutely sure?</h3>
            <p className="text-muted-foreground mb-8">This action cannot be undone. This will permanently delete your account and remove your data from our servers.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowDeleteModal(false)} className="flex-1 px-4 py-2 bg-secondary rounded-lg font-medium">Cancel</button>
              <button onClick={async () => {
                 try {
                    setDeleting(true);
                    await deleteAdminProfile();
                    toast.success("Account Deleted");
                    window.location.href = "/login";
                 } catch (err) { toast.error("Failed to delete"); setDeleting(false); }
              }} disabled={deleting} className="flex-1 px-4 py-2 bg-destructive text-white rounded-lg font-medium">
                {deleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProfile;