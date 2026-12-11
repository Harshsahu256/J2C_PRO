// import React from "react";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Switch } from "@/components/ui/switch";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Loader2, Upload, User, Mail, Phone, MapPin, Lock } from "lucide-react";
 
// export const DealerForm = ({
//   open,
//   setOpen,
//   isEditing,
//   formData,
//   setFormData,
//   imagePreview,
//   setImageFile,
//   setImagePreview,
//   handleSubmit,
//   submitting
// }) => {
 
//   // Image Change Handler
//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setImageFile(file);
//       setImagePreview(URL.createObjectURL(file)); // Preview dikhane ke liye
//     }
//   };
 
//   return (
//     <Dialog open={open} onOpenChange={setOpen}>
//       <DialogContent className="sm:max-w-[500px] overflow-y-auto max-h-[90vh]">
//         <DialogHeader>
//           <DialogTitle className="text-2xl font-bold flex items-center gap-2">
//             {isEditing ? "Update Dealer Profile" : "Register New Dealer"}
//           </DialogTitle>
//         </DialogHeader>
 
//         <form onSubmit={handleSubmit} className="space-y-6 pt-4">
         
//           {/* --- Image Upload Section --- */}
//           <div className="flex flex-col items-center justify-center space-y-3">
//             <div className="relative group">
//               <div className="w-24 h-24 rounded-full border-2 border-dashed border-primary/30 flex items-center justify-center overflow-hidden bg-muted">
//                 {imagePreview ? (
//                   <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
//                 ) : (
//                   <User className="w-10 h-10 text-muted-foreground" />
//                 )}
//               </div>
//               <label
//                 htmlFor="dealerImage"
//                 className="absolute bottom-0 right-0 p-1.5 bg-primary text-white rounded-full cursor-pointer shadow-lg hover:scale-110 transition-transform"
//               >
//                 <Upload className="w-4 h-4" />
//               </label>
//               <input
//                 id="dealerImage"
//                 type="file"
//                 accept="image/*"
//                 className="hidden"
//                 onChange={handleFileChange}
//               />
//             </div>
//             <p className="text-xs text-muted-foreground">Upload Profile Picture (Optional)</p>
//           </div>
 
//           {/* --- Form Fields --- */}
//           <div className="grid grid-cols-1 gap-4">
           
//             <div className="space-y-2">
//               <Label className="flex items-center gap-2"><User className="w-4 h-4" /> Full Name</Label>
//               <Input
//                 placeholder="Rahul Sharma"
//                 value={formData.fullName}
//                 onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
//                 required
//               />
//             </div>
//             {isEditing && (
//   <div className="flex items-center justify-between border rounded-lg p-3">
   
//     <div>
//       <Label className="text-sm font-medium">
//         Dealer Status
//       </Label>
//       <p className="text-xs text-muted-foreground">
//         Enable or disable dealer access
//       </p>
//     </div>
 
//     <Switch
//       checked={formData.isActive}
//       onCheckedChange={(checked) =>
//         setFormData({ ...formData, isActive: checked })
//       }
//     />
   
//   </div>
// )}
 
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label className="flex items-center gap-2"><Mail className="w-4 h-4" /> Email</Label>
//                 <Input
//                   type="email"
//                   placeholder="rahul@example.com"
//                   value={formData.email}
//                   disabled={isEditing} // Email change nahi karne dena chahiye security ke liye
//                   onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label className="flex items-center gap-2"><Phone className="w-4 h-4" /> Phone</Label>
//                 <Input
//                   placeholder="9876543210"
//                   value={formData.phone}
//                   onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
//                   required
//                 />
//               </div>
//             </div>
 
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             
             
//               {/* Password sirf tab dikhega jab naya dealer create ho raha ho */}
//               {!isEditing && (
//                 <div className="space-y-2">
//                   <Label className="flex items-center gap-2"><Lock className="w-4 h-4" /> Password</Label>
//                   <Input
//                     type="password"
//                     placeholder="******"
//                     value={formData.password}
//                     onChange={(e) => setFormData({ ...formData, password: e.target.value })}
//                     required={!isEditing}
//                   />
//                 </div>
//               )}
//             </div>
//           </div>
 
//           <DialogFooter className="pt-4">
//             <Button
//               type="button"
//               variant="outline"
//               onClick={() => setOpen(false)}
//               disabled={submitting}
//             >
//               Cancel
//             </Button>
//             <Button type="submit" disabled={submitting} className="min-w-[120px]">
//               {submitting ? (
//                 <>
//                   <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                   Please wait
//                 </>
//               ) : (
//                 isEditing ? "Update Dealer" : "Register Dealer"
//               )}
//             </Button>
//           </DialogFooter>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// };


import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";
import {
  Loader2, Upload, User, Mail, Phone, MapPin, Lock,
  Building2, Landmark, CreditCard, Map, Wallet, Edit2
} from "lucide-react";
import { getStates, getCities } from "@/services/franchiseService";

const toArray = (res) => {
  if (Array.isArray(res)) return res;
  const d = res?.data;
  if (Array.isArray(d)) return d;
  return res?.states || res?.cities || d?.states || d?.cities || [];
};

const nameOf = (x) => x?.name || x?.stateName || x?.cityName || x?.title || "";

const SectionTitle = ({ children }) => (
  <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest border-b pb-2">
    {children}
  </h4>
);

export const DealerForm = ({
  open,
  setOpen,
  isEditing,
  viewMode = false,          // true = read-only view
  onEditClick,               // view se edit mode mein jane ke liye
  walletBalance = 0,         // sirf view mein dikhega
  formData,
  setFormData,
  imagePreview,
  setImageFile,
  setImagePreview,
  handleSubmit,
  submitting
}) => {
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);
  const [unlocked, setUnlocked] = useState(false); // autofill rokne ke liye

  useEffect(() => {
    if (open) setUnlocked(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    (async () => {
      try {
        setLoadingStates(true);
        const res = await getStates();
        setStates(toArray(res));
      } catch (err) {
        console.error("getStates failed:", err.response?.status, err.response?.data || err.message);
        setStates([]);
      } finally {
        setLoadingStates(false);
      }
    })();
  }, [open]);

  useEffect(() => {
    if (!open || !formData.state) {
      setCities([]);
      return;
    }
    (async () => {
      try {
        setLoadingCities(true);
        const res = await getCities(formData.state);
        setCities(toArray(res));
      } catch (err) {
        setCities([]);
      } finally {
        setLoadingCities(false);
      }
    })();
  }, [open, formData.state]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleChange = (field) => (e) =>
    setFormData({ ...formData, [field]: e.target.value });

  const handleStateChange = (stateId) => {
    const st = states.find((s) => s._id === stateId);
    setFormData({
      ...formData,
      state: stateId,
      stateName: nameOf(st),
      city: "",
      cityName: ""
    });
  };

  const handleCityChange = (cityId) => {
    const ct = cities.find((c) => c._id === cityId);
    setFormData({ ...formData, city: cityId, cityName: nameOf(ct) });
  };

  const title = viewMode
    ? "Dealer Details"
    : isEditing
    ? "Update Dealer Profile"
    : "Register New Dealer";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[980px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{title}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} autoComplete="off" className="space-y-5 pt-2">
          {/* viewMode mein poora form disabled (read-only) */}
          <fieldset
            disabled={viewMode}
            className="min-w-0 border-0 p-0 m-0 [&_input:disabled]:opacity-100 [&_textarea:disabled]:opacity-100 [&_button:disabled]:opacity-100 [&_input:disabled]:cursor-default [&_textarea:disabled]:cursor-default [&_input:disabled]:text-foreground [&_textarea:disabled]:text-foreground"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              {/* ===== Column 1: Basic Information ===== */}
              <div className="space-y-4">
                <SectionTitle>Basic Information</SectionTitle>

                <div className="flex items-center gap-4">
                  <div className="relative shrink-0">
                    <div className="w-16 h-16 rounded-full border-2 border-dashed border-primary/30 flex items-center justify-center overflow-hidden bg-muted">
                      {imagePreview ? (
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <User className="w-7 h-7 text-muted-foreground" />
                      )}
                    </div>
                    {!viewMode && (
                      <>
                        <label
                          htmlFor="dealerImage"
                          className="absolute -bottom-1 -right-1 p-1 bg-primary text-white rounded-full cursor-pointer shadow hover:scale-110 transition-transform"
                        >
                          <Upload className="w-3.5 h-3.5" />
                        </label>
                        <input
                          id="dealerImage"
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleFileChange}
                        />
                      </>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {viewMode ? "Profile Picture" : "Profile Picture (Optional)"}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <Label className="flex items-center gap-2"><User className="w-4 h-4" /> Full Name</Label>
                  <Input
                    name="dealer-full-name"
                    autoComplete="off"
                    placeholder="Rahul Sharma"
                    value={formData.fullName}
                    onChange={handleChange("fullName")}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="flex items-center gap-2"><Mail className="w-4 h-4" /> Email</Label>
                  <Input
                    type="email"
                    name="dealer-email-field"
                    autoComplete="off"
                    placeholder="rahul@example.com"
                    value={formData.email}
                    disabled={isEditing}
                    readOnly={!isEditing && !unlocked}
                    onFocus={() => setUnlocked(true)}
                    onChange={handleChange("email")}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="flex items-center gap-2"><Phone className="w-4 h-4" /> Phone</Label>
                  <Input
                    name="dealer-phone"
                    autoComplete="off"
                    placeholder="9876543210"
                    value={formData.phone}
                    onChange={handleChange("phone")}
                    required
                  />
                </div>

                {!isEditing && (
                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-2"><Lock className="w-4 h-4" /> Password</Label>
                    <Input
                      type="password"
                      name="dealer-new-password"
                      autoComplete="new-password"
                      placeholder="******"
                      value={formData.password}
                      readOnly={!unlocked}
                      onFocus={() => setUnlocked(true)}
                      onChange={handleChange("password")}
                      required
                    />
                  </div>
                )}

                {isEditing && (
                  <div className="flex items-center justify-between border rounded-lg p-3">
                    <div>
                      <Label className="text-sm font-medium">Dealer Status</Label>
                      <p className="text-xs text-muted-foreground">
                        {formData.isActive ? "Active" : "Inactive"}
                      </p>
                    </div>
                    <Switch
                      checked={formData.isActive}
                      onCheckedChange={(checked) =>
                        setFormData({ ...formData, isActive: checked })
                      }
                    />
                  </div>
                )}
              </div>

              {/* ===== Column 2: Address Details ===== */}
              <div className="space-y-4">
                <SectionTitle>Address Details</SectionTitle>

                <div className="space-y-1.5">
                  <Label className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Address</Label>
                  <Textarea
                    name="dealer-address"
                    autoComplete="off"
                    placeholder="House no., street, area, landmark"
                    value={formData.address}
                    onChange={handleChange("address")}
                    rows={3}
                    className="resize-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="flex items-center gap-2"><Map className="w-4 h-4" /> State</Label>
                  <Select value={formData.state || ""} onValueChange={handleStateChange}>
                    <SelectTrigger>
                      <SelectValue placeholder={loadingStates ? "Loading..." : "Select State"} />
                    </SelectTrigger>
                    <SelectContent className="max-h-60">
                      {states.map((s) => (
                        <SelectItem key={s._id} value={s._id}>{nameOf(s)}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="flex items-center gap-2"><Building2 className="w-4 h-4" /> City</Label>
                  <Select
                    value={formData.city || ""}
                    onValueChange={handleCityChange}
                    disabled={!formData.state || loadingCities}
                  >
                    <SelectTrigger>
                      <SelectValue
                        placeholder={
                          !formData.state ? "Select state first"
                          : loadingCities ? "Loading..."
                          : "Select City"
                        }
                      />
                    </SelectTrigger>
                    <SelectContent className="max-h-60">
                      {cities.map((c) => (
                        <SelectItem key={c._id} value={c._id}>{nameOf(c)}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Pincode</Label>
                  <Input
                    name="dealer-pincode"
                    autoComplete="off"
                    placeholder="492001"
                    inputMode="numeric"
                    maxLength={6}
                    value={formData.pincode}
                    onChange={(e) =>
                      setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, "") })
                    }
                  />
                </div>
              </div>

              {/* ===== Column 3: Bank Details ===== */}
              <div className="space-y-4">
                <SectionTitle>Bank Details</SectionTitle>

                <div className="space-y-1.5">
                  <Label className="flex items-center gap-2"><Landmark className="w-4 h-4" /> Bank Name</Label>
                  <Input
                    name="dealer-bank-name"
                    autoComplete="off"
                    placeholder="State Bank of India"
                    value={formData.bankName}
                    onChange={handleChange("bankName")}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="flex items-center gap-2"><CreditCard className="w-4 h-4" /> Account Number</Label>
                  <Input
                    name="dealer-account-number"
                    autoComplete="off"
                    placeholder="123456789012"
                    inputMode="numeric"
                    value={formData.accountNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, accountNumber: e.target.value.replace(/\D/g, "") })
                    }
                  />
                </div>

                {/* Wallet sirf view mein */}
                {viewMode && (
                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-2"><Wallet className="w-4 h-4" /> Wallet Balance</Label>
                    <div className="h-10 rounded-md border bg-slate-900 text-white px-3 flex items-center font-bold">
                      ₹{Number(walletBalance || 0).toLocaleString("en-IN")}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </fieldset>

          <DialogFooter className="pt-2">
            {viewMode ? (
              <>
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  Close
                </Button>
                <Button type="button" onClick={onEditClick} className="gap-2">
                  <Edit2 className="h-4 w-4" /> Edit Profile
                </Button>
              </>
            ) : (
              <>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen(false)}
                  disabled={submitting}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={submitting} className="min-w-[120px]">
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Please wait
                    </>
                  ) : (
                    isEditing ? "Update Dealer" : "Register Dealer"
                  )}
                </Button>
              </>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};