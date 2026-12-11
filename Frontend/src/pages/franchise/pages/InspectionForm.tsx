// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Button } from "@/components/ui/button";
// import { Camera, Lock, Loader2, Pencil, UserPlus, Plus } from "lucide-react";

// export const InspectionForm = ({ 
//   open, setOpen, isEditing, formData, setFormData, 
//   imagePreview, fileInputRef, handleImageChange, handleSubmit, submitting 
// }: any) => (
//   <Dialog open={open} onOpenChange={setOpen}>
//     <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
//       <DialogHeader>
//         <DialogTitle>{isEditing ? "Edit inspection" : "Add New inspection"}</DialogTitle>
//       </DialogHeader>
      
//       <form onSubmit={handleSubmit} className="space-y-6 pt-2">
//         <div className="flex justify-center">
//           <div onClick={() => fileInputRef.current?.click()} className="relative cursor-pointer group">
//             <div className="h-24 w-24 rounded-full bg-secondary border-2 border-dashed flex items-center justify-center overflow-hidden">
//               {imagePreview ? <img src={imagePreview} className="h-full w-full object-cover" /> : <Camera className="h-8 w-8 text-muted-foreground" />}
//             </div>
//             <div className="absolute -bottom-1 -right-1 h-7 w-7 bg-primary rounded-full flex items-center justify-center shadow-md">
//               <Plus className="h-4 w-4 text-white" />
//             </div>
//             <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
//           </div>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//           <div className="sm:col-span-2 space-y-2">
//             <Label>Full Name *</Label>
//             <Input value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
//           </div>
//           <div className="space-y-2">
//             <Label>Email *</Label>
//             <Input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
//           </div>
//           <div className="space-y-2">
//             <Label>Phone *</Label>
//             <Input value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
//           </div>
//           <div className="space-y-2">
//             <Label>Pincode *</Label>
//             <Input value={formData.pincode} onChange={(e) => setFormData({...formData, pincode: e.target.value})} />
//           </div>
//           <div className="space-y-2 sm:col-span-2">
//             <Label>{isEditing ? "New Password (Optional)" : "Password *"}</Label>
//             <div className="relative">
//               <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//               <Input type="password" className="pl-10" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
//             </div>
//           </div>
//         </div>

//         <Button type="submit" className="w-full h-11" disabled={submitting}>
//           {submitting ? <Loader2 className="animate-spin mr-2" /> : (isEditing ? <Pencil className="mr-2" /> : <UserPlus className="mr-2" />)}
//           {isEditing ? "Update inspection" : "Add inspection"}
//         </Button>
//       </form>
//     </DialogContent>
//   </Dialog>
// );

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Camera, Lock, Loader2, Pencil, UserPlus, Plus,
  Mail, Phone, MapPin, Building2, Map, Home, Calendar, ShieldCheck,
} from "lucide-react";
import { getStates, getCities } from "@/services/franchiseService";

const toList = (res: any): any[] =>
  Array.isArray(res) ? res : res?.data || res?.states || res?.cities || [];

const selectClass =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-60";

const InfoItem = ({ icon, label, value, className = "" }: any) => (
  <div className={`flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 ${className}`}>
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
      {icon}
    </div>
    <div className="min-w-0">
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</p>
      <p className="break-words text-sm font-semibold text-slate-800">{value || "N/A"}</p>
    </div>
  </div>
);

const SectionTitle = ({ children }: any) => (
  <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">{children}</p>
);

export const InspectionForm = ({
  open, setOpen, mode, setMode, formData, setFormData, meta,
  imagePreview, fileInputRef, handleImageChange, handleSubmit, submitting,
}: any) => {
  const [states, setStates] = useState<any[]>([]);
  const [cities, setCities] = useState<any[]>([]);
  const [loadingCities, setLoadingCities] = useState(false);

  const isView = mode === "view";
  const isEdit = mode === "edit";
  const title = isView ? "Inspector Profile" : isEdit ? "Edit Inspector" : "Add New Inspector";

  useEffect(() => {
    if (!open) return;
    getStates().then((r: any) => setStates(toList(r))).catch(() => setStates([]));
  }, [open]);

  useEffect(() => {
    if (!open || !formData.state) { setCities([]); return; }
    setLoadingCities(true);
    getCities(formData.state)
      .then((r: any) => setCities(toList(r)))
      .catch(() => setCities([]))
      .finally(() => setLoadingCities(false));
  }, [open, formData.state]);

  const set = (key: string) => (e: any) => setFormData({ ...formData, [key]: e.target.value });

  const stateName = states.find((s: any) => s._id === formData.state)?.name;
  const cityName = cities.find((c: any) => c._id === formData.city)?.name;
  const registeredOn = meta?.createdAt ? new Date(meta.createdAt).toLocaleDateString() : null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[95vh] overflow-y-auto border-none p-0 sm:max-w-4xl sm:rounded-3xl">
        <form onSubmit={handleSubmit} className="grid sm:grid-cols-[250px_1fr]">
          {/* ===== Left profile panel ===== */}
          <div className="flex flex-col items-center gap-4 bg-gradient-to-b from-slate-900 to-slate-800 px-6 py-8 text-center text-white sm:rounded-l-3xl">
            <div
              onClick={() => !isView && fileInputRef.current?.click()}
              className={`relative ${!isView ? "cursor-pointer" : ""}`}
            >
              <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-3xl border-4 border-white/20 bg-white/10 shadow-xl">
                {imagePreview
                  ? <img src={imagePreview} className="h-full w-full object-cover" />
                  : <Camera className="h-9 w-9 text-white/60" />}
              </div>
              {!isView && (
                <div className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 shadow-lg">
                  <Plus className="h-4 w-4 text-white" />
                </div>
              )}
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </div>

            <div className="min-w-0 max-w-full">
              <p className="truncate text-lg font-bold">{formData.fullName || "New Inspector"}</p>
              <p className="truncate text-xs text-white/60">{formData.email || "email@example.com"}</p>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> Technical Inspector
            </span>

            {isView && registeredOn && (
              <p className="mt-auto text-[11px] text-white/50">Registered on {registeredOn}</p>
            )}
            {!isView && <p className="mt-auto text-[11px] text-white/50">Click photo to upload</p>}
          </div>

          {/* ===== Right content ===== */}
          <div className="space-y-5 p-6 sm:p-8">
            <div className="flex items-center justify-between pr-8">
              <DialogTitle className="text-xl font-bold text-slate-900">{title}</DialogTitle>
              {isView && (
                <Button type="button" variant="outline" size="icon" title="Edit"
                  className="h-9 w-9 rounded-full" onClick={() => setMode("edit")}>
                  <Pencil className="h-4 w-4 text-blue-600" />
                </Button>
              )}
            </div>

            {isView ? (
              /* ---------- VIEW (read-only cards) ---------- */
              <div className="space-y-5">
                <div>
                  <SectionTitle>Contact</SectionTitle>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <InfoItem icon={<Mail className="h-4 w-4" />} label="Email" value={formData.email} />
                    <InfoItem icon={<Phone className="h-4 w-4" />} label="Phone" value={formData.phone} />
                  </div>
                </div>
                <div>
                  <SectionTitle>Location</SectionTitle>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <InfoItem icon={<Map className="h-4 w-4" />} label="State" value={stateName} />
                    <InfoItem icon={<Building2 className="h-4 w-4" />} label="City" value={cityName} />
                    <InfoItem icon={<MapPin className="h-4 w-4" />} label="Pincode" value={formData.pincode} />
                    <InfoItem icon={<Calendar className="h-4 w-4" />} label="Registered On" value={registeredOn} />
                    <InfoItem icon={<Home className="h-4 w-4" />} label="Address" value={formData.address} className="sm:col-span-2" />
                  </div>
                </div>
                <div className="flex gap-3 pt-1">
                  <Button type="button" className="h-11 flex-1 rounded-xl" onClick={() => setMode("edit")}>
                    <Pencil className="mr-2 h-4 w-4" /> Edit Details
                  </Button>
                  <Button type="button" variant="outline" className="h-11 flex-1 rounded-xl" onClick={() => setOpen(false)}>
                    Close
                  </Button>
                </div>
              </div>
            ) : (
              /* ---------- CREATE / EDIT (inputs) ---------- */
              <div className="space-y-5">
                <div>
                  <SectionTitle>Personal Info</SectionTitle>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label>Full Name *</Label>
                      <Input value={formData.fullName} onChange={set("fullName")} required placeholder="Rahul Sharma" />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Email *</Label>
                      <Input type="email" value={formData.email} onChange={set("email")} required placeholder="rahul@example.com" />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Phone *</Label>
                      <Input value={formData.phone} onChange={set("phone")} required placeholder="91XXXXXXXXXX" />
                    </div>
                  </div>
                </div>

                <div>
                  <SectionTitle>Location</SectionTitle>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="space-y-1.5">
                      <Label>State *</Label>
                      <select
                        className={selectClass} required value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value, city: "" })}
                      >
                        <option value="">Select state</option>
                        {states.map((s: any) => <option key={s._id} value={s._id}>{s.name}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <Label>City *</Label>
                      <select
                        className={selectClass} required value={formData.city} onChange={set("city")}
                        disabled={!formData.state || loadingCities}
                      >
                        <option value="">
                          {!formData.state ? "Select state first" : loadingCities ? "Loading..." : "Select city"}
                        </option>
                        {cities.map((c: any) => <option key={c._id} value={c._id}>{c.name}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <Label>Pincode *</Label>
                      <Input value={formData.pincode} onChange={set("pincode")} required placeholder="452001" />
                    </div>
                    <div className="space-y-1.5 sm:col-span-3">
                      <Label>Address</Label>
                      <Input value={formData.address} onChange={set("address")} placeholder="House no, street, area" />
                    </div>
                  </div>
                </div>

                <div>
                  <SectionTitle>Account</SectionTitle>
                  <div className="space-y-1.5">
                    <Label>{isEdit ? "New Password (Optional)" : "Password *"}</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input type="password" className="pl-10" value={formData.password}
                        onChange={set("password")} required={!isEdit}
                        placeholder={isEdit ? "Leave blank to keep same" : "Temporary password"} />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-1">
                  <Button type="button" variant="outline" className="h-11 flex-1 rounded-xl"
                    onClick={() => (isEdit ? setMode("view") : setOpen(false))}>
                    Cancel
                  </Button>
                  <Button type="submit" className="h-11 flex-1 rounded-xl" disabled={submitting}>
                    {submitting
                      ? <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      : isEdit ? <Pencil className="mr-2 h-4 w-4" /> : <UserPlus className="mr-2 h-4 w-4" />}
                    {isEdit ? "Update Inspector" : "Add Inspector"}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};