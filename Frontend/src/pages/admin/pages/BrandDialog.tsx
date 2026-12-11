// // import React, { useState, useEffect } from "react";
// // import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { Label } from "@/components/ui/label";
// // import { Loader2, Upload, ImageIcon, X } from "lucide-react";
// // import { createBrand, updateBrand } from "../../../services/adminService"; // Fix path
// // import { useToast } from "@/hooks/use-toast";
// // import { Brand } from "@/types/brand.types";
 
// // interface BrandDialogProps {
// //   open: boolean;
// //   setOpen: (open: boolean) => void;
// //   isEditing: boolean;
// //   brandData: Brand | null;
// //   onSuccess: () => void;
// // }
 
// // export const BrandDialog: React.FC<BrandDialogProps> = ({ open, setOpen, isEditing, brandData, onSuccess }) => {
// //   const { toast } = useToast();
// //   const [submitting, setSubmitting] = useState(false);
// //   const [name, setName] = useState("");
// //   const [imageFile, setImageFile] = useState<File | null>(null);
// //   const [imagePreview, setImagePreview] = useState<string | null>(null);
 
// //   useEffect(() => {
// //     if (open) {
// //       setName(brandData?.name || "");
// //       setImagePreview(brandData?.image || null);
// //       setImageFile(null);
// //     }
// //   }, [open, brandData]);
 
// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     setSubmitting(true);
// //     try {
// //       const formData = new FormData();
// //       formData.append("name", name);
// //       if (imageFile) formData.append("image", imageFile);
 
// //       if (isEditing && brandData) await updateBrand(brandData._id, formData);
// //       else await createBrand(formData);
 
// //       toast({ title: "Success", description: "Operation successful" });
// //       onSuccess();
// //       setOpen(false);
// //     } catch (error: any) {
// //       toast({ title: "Error", description: "Failed to save brand", variant: "destructive" });
// //     } finally { setSubmitting(false); }
// //   };
 
// //   return (
// //     <Dialog open={open} onOpenChange={setOpen}>
// //       <DialogContent>
// //         <DialogHeader><DialogTitle>{isEditing ? "Edit Brand" : "Add Brand"}</DialogTitle></DialogHeader>
// //         <form onSubmit={handleSubmit} className="space-y-4">
// //           <div className="flex flex-col items-center gap-4">
// //              <label className="relative w-32 h-32 border-2 border-dashed rounded-xl flex items-center justify-center cursor-pointer overflow-hidden">
// //                 {imagePreview ? <img src={imagePreview} className="object-contain w-full h-full" /> : <Upload />}
// //                 <input type="file" className="hidden" onChange={(e) => {
// //                   const file = e.target.files?.[0];
// //                   if(file) { setImageFile(file); setImagePreview(URL.createObjectURL(file)); }
// //                 }} />
// //              </label>
// //           </div>
// //           <div className="space-y-2">
// //             <Label>Brand Name</Label>
// //             <Input value={name} onChange={(e) => setName(e.target.value)} required />
// //           </div>
// //           <DialogFooter>
// //             <Button type="submit" disabled={submitting}>{submitting ? "Saving..." : "Save"}</Button>
// //           </DialogFooter>
// //         </form>
// //       </DialogContent>
// //     </Dialog>
// //   );
// // };
// import React, { useState, useEffect } from "react";
// import { 
//   Dialog, DialogContent, DialogHeader, DialogTitle, 
//   DialogFooter, DialogDescription 
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { 
//   Loader2, UploadCloud, ImageIcon, X, 
//   Car, Fingerprint, Sparkles, CheckCircle2 
// } from "lucide-react";
// import { createBrand, updateBrand } from "../../../services/adminService";
// import { useToast } from "@/hooks/use-toast";
// import { Brand } from "@/types/brand.types";
// import { motion, AnimatePresence } from "framer-motion";

// interface BrandDialogProps {
//   open: boolean;
//   setOpen: (open: boolean) => void;
//   isEditing: boolean;
//   brandData: Brand | null;
//   onSuccess: () => void;
// }

// export const BrandDialog: React.FC<BrandDialogProps> = ({ open, setOpen, isEditing, brandData, onSuccess }) => {
//   const { toast } = useToast();
//   const [submitting, setSubmitting] = useState(false);
//   const [name, setName] = useState("");
//   const [imageFile, setImageFile] = useState<File | null>(null);
//   const [imagePreview, setImagePreview] = useState<string | null>(null);

//   useEffect(() => {
//     if (open) {
//       setName(brandData?.name || "");
//       setImagePreview(brandData?.image || null);
//       setImageFile(null);
//     }
//   }, [open, brandData]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!name) return toast({ title: "Name is required", variant: "destructive" });
    
//     setSubmitting(true);
//     try {
//       const formData = new FormData();
//       formData.append("name", name);
//       if (imageFile) formData.append("image", imageFile);

//       if (isEditing && brandData) await updateBrand(brandData._id, formData);
//       else await createBrand(formData);

//       toast({ 
//         title: "Successfully Saved", 
//         description: `${name} has been ${isEditing ? 'updated' : 'added'} to the registry.`,
//       });
//       onSuccess();
//       setOpen(false);
//     } catch (error: any) {
//       toast({ title: "Operation Failed", description: "Internal server error occurred.", variant: "destructive" });
//     } finally { setSubmitting(false); }
//   };

//   const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       setImageFile(file);
//       setImagePreview(URL.createObjectURL(file));
//     }
//   };

//   const removeImage = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     setImageFile(null);
//     setImagePreview(null);
//   };

//   return (
//     <Dialog open={open} onOpenChange={setOpen}>
//       <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-none rounded-[2rem] shadow-2xl">
        
//         {/* Top Decorative Header */}
//         <div className="bg-slate-900 px-8 py-10 text-white relative overflow-hidden">
//             <div className="relative z-10 flex items-center gap-4">
//                 <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
//                     <Car className="h-6 w-6 text-primary" />
//                 </div>
//                 <div>
//                     <DialogTitle className="text-2xl font-black tracking-tight uppercase italic">
//                         {isEditing ? "Modify_Brand" : "New_Brand"}
//                     </DialogTitle>
//                     <DialogDescription className="text-slate-400 font-medium">
//                         Configure manufacturer identity and assets.
//                     </DialogDescription>
//                 </div>
//             </div>
//             {/* Background Abstract Shape */}
//             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[60px] rounded-full translate-x-10 -translate-y-10" />
//         </div>

//         <form onSubmit={handleSubmit} className="p-8 space-y-8 bg-white">
          
//           {/* Advanced Image Upload Dropzone */}
//           <div className="space-y-3">
//             <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Brand Identity / Logo</Label>
//             <div 
//                 className={`relative group h-44 rounded-[1.5rem] border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center overflow-hidden cursor-pointer
//                     ${imagePreview ? 'border-primary/20 bg-slate-50' : 'border-slate-200 hover:border-primary/40 bg-slate-50/50 hover:bg-slate-50'}`}
//                 onClick={() => document.getElementById('brandLogoInput')?.click()}
//             >
//               <AnimatePresence mode="wait">
//                 {imagePreview ? (
//                   <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative w-full h-full p-6">
//                     <img src={imagePreview} className="w-full h-full object-contain drop-shadow-md" alt="Preview" />
//                     <Button 
//                         type="button" 
//                         variant="destructive" 
//                         size="icon" 
//                         className="absolute top-3 right-3 h-8 w-8 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
//                         onClick={removeImage}
//                     >
//                         <X className="h-4 w-4" />
//                     </Button>
//                   </motion.div>
//                 ) : (
//                   <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex flex-col items-center text-slate-400">
//                     <div className="p-4 bg-white rounded-2xl shadow-sm mb-3 group-hover:scale-110 transition-transform duration-500">
//                         <UploadCloud className="h-8 w-8 text-primary/60 stroke-[1.5]" />
//                     </div>
//                     <p className="text-sm font-bold text-slate-600">Browse manufacturer logo</p>
//                     <p className="text-[10px] font-medium opacity-60">PNG or SVG with transparent background</p>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//               <input id="brandLogoInput" type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
//             </div>
//           </div>

//           {/* Form Fields Section */}
//           <div className="space-y-6">
//             <div className="space-y-3 group">
//               <Label htmlFor="brandName" className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1 group-focus-within:text-primary transition-colors flex items-center gap-2">
//                 <Fingerprint className="h-3.5 w-3.5" /> Manufacturer Name
//               </Label>
//               <Input 
//                 id="brandName"
//                 value={name} 
//                 onChange={(e) => setName(e.target.value)} 
//                 required 
//                 placeholder="e.g. Mercedes-Benz"
//                 className="h-14 rounded-2xl border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all font-bold text-lg px-5 border-none shadow-inner"
//               />
//             </div>
//           </div>

//           <DialogFooter className="pt-6 border-t border-slate-100 flex items-center gap-3">
//             <Button 
//                 type="button" 
//                 variant="ghost" 
//                 onClick={() => setOpen(false)}
//                 className="rounded-xl h-12 px-6 font-bold text-slate-400 hover:text-slate-900 transition-all"
//             >
//                 Discard
//             </Button>
//             <Button 
//                 type="submit" 
//                 disabled={submitting || !name} 
//                 className="flex-1 h-12 rounded-xl bg-slate-900 hover:bg-primary text-white font-black text-sm uppercase tracking-widest shadow-xl shadow-slate-200 transition-all active:scale-95 flex items-center justify-center gap-2"
//             >
//               {submitting ? (
//                 <>
//                     <Loader2 className="h-4 w-4 animate-spin" />
//                     <span>Processing...</span>
//                 </>
//               ) : (
//                 <>
//                     <CheckCircle2 className="h-4 w-4" />
//                     <span>{isEditing ? "Update Registry" : "Save Brand"}</span>
//                 </>
//               )}
//             </Button>
//           </DialogFooter>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// };

import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Upload, ImageIcon, X } from "lucide-react";
import { createBrand, updateBrand } from "../../../services/adminService"; // Fix path
import { useToast } from "@/hooks/use-toast";
import { Brand } from "@/types/brand.types";

interface BrandDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  isEditing: boolean;
  brandData: Brand | null;
  onSuccess: () => void;
}

export const BrandDialog: React.FC<BrandDialogProps> = ({ open, setOpen, isEditing, brandData, onSuccess }) => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setName(brandData?.name || "");
      setImagePreview(brandData?.image || null);
      setImageFile(null);
    }
  }, [open, brandData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      if (imageFile) formData.append("image", imageFile);

      if (isEditing && brandData) await updateBrand(brandData._id, formData);
      else await createBrand(formData);

      toast({ title: "Success", description: "Operation successful" });
      onSuccess();
      setOpen(false);
    } catch (error: any) {
      toast({ title: "Error", description: "Failed to save brand", variant: "destructive" });
    } finally { setSubmitting(false); }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader><DialogTitle>{isEditing ? "Edit Brand" : "Add Brand"}</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col items-center gap-4">
             <label className="relative w-32 h-32 border-2 border-dashed rounded-xl flex items-center justify-center cursor-pointer overflow-hidden">
                {imagePreview ? <img src={imagePreview} className="object-contain w-full h-full" /> : <Upload />}
                <input type="file" className="hidden" onChange={(e) => {
                  const file = e.target.files?.[0];
                  if(file) { setImageFile(file); setImagePreview(URL.createObjectURL(file)); }
                }} />
             </label>
          </div>
          <div className="space-y-2">
            <Label>Brand Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={submitting}>{submitting ? "Saving..." : "Save"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};