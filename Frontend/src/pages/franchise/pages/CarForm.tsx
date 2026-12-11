
 
// import { useState, useEffect } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";
// import { Badge } from "@/components/ui/badge";
// import { Switch } from "@/components/ui/switch";
// import { DialogFooter } from "@/components/ui/dialog";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Gauge,
//   IndianRupee,
//   Settings2,
//   X,
//   Upload,
//   Loader2,
//   ImageIcon,
//   FileText,
//   ShieldCheck,
// } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import { createFranchiseCar, editFranchiseCar, getBrands, getModels } from "@/services/franchiseService";
 
// interface CarFormProps {
//   editData?: any;
//   onSuccess: () => void;
//   onCancel: () => void;
// }
 
// export const CarForm = ({ editData, onSuccess, onCancel }: CarFormProps) => {
//   const { toast } = useToast();
 
//   // States for API Data
//   const [brands, setBrands] = useState<any[]>([]);
//   const [models, setModels] = useState<any[]>([]);
 
//   // Loading States
//   const [loadingModels, setLoadingModels] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
 
//   const [formData, setFormData] = useState({
//     sellerType: "franchise",
//     brand: "",
//     model: "",
//     variant: "",
//     color: "",
//     year: "",
//     noOfOwners: "1",
//     kmDriven: "",
//     fuelType: "",
//     transmission: "",
//     registrationCity: "",
//     registrationState: "",
//     registrationNumber: "",
//     city: "",
//     pincode: "",
//     expectedPrice: "",
//     negotiable: false,
//     description: "",
//     rcAvailable: true,
//     insuranceType: "Expired",
//     insuranceExpiry: "",
//     duplicateKey: false,
//     roadTaxPaid: "Paid",
//     cngLpgFitmentInRC: false,
//   });
 
//   const [imageFiles, setImageFiles] = useState<File[]>([]);
//   const [documentFiles, setDocumentFiles] = useState<File[]>([]);
 
//   // EK HI EFFECT MEIN SAB KUCH SEQUENCE MEIN LOAD KARENGE
//   useEffect(() => {
//     const loadAllData = async () => {
//       try {
//         // 1. Pehle hamesha Brands load karo
//         const brandRes = await getBrands();
//         let fetchedBrands = [];
//         if (brandRes.success) {
//           setBrands(brandRes.data);
//           fetchedBrands = brandRes.data;
//         }
 
//         // 2. Agar Edit Mode hai, toh Models load karo
//         if (editData) {
//           const brandId = editData.brand?._id || editData.brand || "";
//           const modelId = editData.model?._id || editData.model || "";
 
//           if (brandId) {
//             setLoadingModels(true);
//             const modelRes = await getModels(brandId);
//             if (modelRes.success) {
//               setModels(modelRes.data);
//             }
//             setLoadingModels(false);
//           }
 
//           // Date Formatting
//           const formattedDate = editData.insuranceExpiry
//             ? editData.insuranceExpiry.split('T')[0]
//             : "";
 
//           // Ab saara state ek saath update karo jab arrays load ho chuke hain
//           setFormData({
//             ...editData,
//             brand: brandId,
//             model: modelId,
//             year: editData.year?.toString() || "",
//             noOfOwners: editData.noOfOwners?.toString() || "1",
//             kmDriven: editData.kmDriven?.toString() || "",
//             expectedPrice: editData.expectedPrice?.toString() || "",
//             insuranceExpiry: formattedDate,
//           });
//         }
//       } catch (err) {
//         console.error("Error in loading data", err);
//         toast({ title: "Error", description: "Data load nahi ho paya", variant: "destructive" });
//       }
//     };
 
//     loadAllData();
//   }, [editData]);
 
//   // Handle manual Brand Change
//   const handleBrandChange = async (brandId: string) => {
//     setFormData((prev) => ({ ...prev, brand: brandId, model: "" }));
//     setModels([]);
//     try {
//       setLoadingModels(true);
//       const res = await getModels(brandId);
//       if (res.success) setModels(res.data);
//     } catch (err) {
//       toast({ title: "Failed to load models", variant: "destructive" });
//     } finally {
//       setLoadingModels(false);
//     }
//   };
 
//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };
 
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitting(true);
 
//     const data = new FormData();
//     Object.entries(formData).forEach(([k, v]) => {
//       data.append(k, String(v));
//     });
 
//     imageFiles.forEach(file => data.append("images", file));
//     documentFiles.forEach(file => data.append("documents", file));
 
//     try {
//       if (editData?._id) await editFranchiseCar(editData._id, data);
//       else await createFranchiseCar(data);
     
//       toast({ title: "Success!", description: "Car listing saved successfully." });
//       onSuccess();
//     } catch (error: any) {
//       toast({
//         title: "Error",
//         description: error.response?.data?.message || "Something went wrong",
//         variant: "destructive"
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };
 
//   return (
//     <form onSubmit={handleSubmit} className="space-y-8 py-4 max-h-[80vh] overflow-y-auto px-2">
     
//       {/* SECTION: Basic Info */}
//       <div className="space-y-4">
//         <h3 className="font-bold text-lg flex items-center gap-2 border-b pb-2 text-[#1a1f2c]">
//           <Settings2 className="h-5 w-5 text-[#0052cc]" /> Basic Information
//         </h3>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
         
//           {/* BRAND DROP DOWN */}
//           <div className="space-y-1">
//             <Label>Brand</Label>
//             {/* Key attribute forces re-render when default value arrives */}
//             <Select key={formData.brand} value={formData.brand} onValueChange={handleBrandChange}>
//               <SelectTrigger>
//                 <SelectValue placeholder="Select Brand" />
//               </SelectTrigger>
//               <SelectContent>
//                 {brands.map((b) => (
//                   <SelectItem key={b._id} value={b._id}>{b.name}</SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           </div>
 
//           {/* MODEL DROP DOWN */}
//           <div className="space-y-1">
//             <Label>Model</Label>
//             <Select
//               key={formData.model}
//               value={formData.model}
//               onValueChange={(v) => setFormData(p => ({ ...p, model: v }))}
//               disabled={!formData.brand || loadingModels}
//             >
//               <SelectTrigger>
//                 <SelectValue placeholder={loadingModels ? "Loading..." : "Select Model"} />
//               </SelectTrigger>
//               <SelectContent>
//                 {models.map((m) => (
//                   <SelectItem key={m._id} value={m._id}>{m.name}</SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           </div>
 
//           <div className="space-y-1"><Label>Variant</Label><Input name="variant" value={formData.variant} placeholder="e.g. VXI, LXI" onChange={handleInputChange} /></div>
//           <div className="space-y-1"><Label>Year</Label><Input name="year" type="number" value={formData.year} onChange={handleInputChange} required /></div>
//           <div className="space-y-1">
//             <Label>Fuel Type</Label>
//             <Select value={formData.fuelType} onValueChange={(v) => setFormData(p => ({ ...p, fuelType: v }))}>
//               <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
//               <SelectContent>
//                 {["Petrol", "Diesel", "Electric", "CNG", "LPG", "Petrol + CNG"].map(f => (
//                   <SelectItem key={f} value={f}>{f}</SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           </div>
//           <div className="space-y-1"><Label>Color</Label><Input name="color" value={formData.color} placeholder="Color" onChange={handleInputChange} /></div>
//         </div>
//       </div>
 
//       {/* SECTION: Vehicle Details */}
//       <div className="space-y-4">
//         <h3 className="font-bold text-lg flex items-center gap-2 border-b pb-2 text-[#1a1f2c]">
//           <Gauge className="h-5 w-5 text-[#0052cc]" /> Vehicle Details
//         </h3>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//           <div className="space-y-1"><Label>KM Driven</Label><Input name="kmDriven" type="number" value={formData.kmDriven} onChange={handleInputChange} required /></div>
//           <div className="space-y-1"><Label>No. Of Owner(S)</Label><Input name="noOfOwners" type="number" value={formData.noOfOwners} onChange={handleInputChange} /></div>
//           <div className="space-y-1">
//             <Label>Transmission</Label>
//             <Select value={formData.transmission} onValueChange={(v) => setFormData(p => ({ ...p, transmission: v }))}>
//               <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="Manual">Manual</SelectItem>
//                 <SelectItem value="Automatic">Automatic</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>
//           <div className="space-y-1"><Label>Registration City</Label><Input name="registrationCity" value={formData.registrationCity} onChange={handleInputChange} required /></div>
//         </div>
//       </div>
 
//       {/* SECTION: Legal & Insurance */}
//       <div className="space-y-4">
//         <h3 className="font-bold text-lg flex items-center gap-2 border-b pb-2 text-[#1a1f2c]">
//           <ShieldCheck className="h-5 w-5 text-[#0052cc]" /> Registration & Insurance
//         </h3>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           <div className="space-y-1"><Label>Reg. Number</Label><Input name="registrationNumber" value={formData.registrationNumber} placeholder="DL01AB1234" onChange={handleInputChange} /></div>
//           <div className="space-y-1">
//             <Label>Insurance Type</Label>
//             <Select value={formData.insuranceType} onValueChange={(v) => setFormData(p => ({ ...p, insuranceType: v }))}>
//               <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="Comprehensive">Comprehensive</SelectItem>
//                 <SelectItem value="Third Party">Third Party</SelectItem>
//                 <SelectItem value="Expired">Expired</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>
//           <div className="space-y-1"><Label>Insurance Expiry</Label><Input type="date" name="insuranceExpiry" value={formData.insuranceExpiry} onChange={handleInputChange} /></div>
//         </div>
 
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <div className="flex items-center justify-between border rounded-lg p-3 bg-slate-50/50">
//                 <Label className="text-sm">RC Available?</Label>
//                 <Switch checked={formData.rcAvailable} onCheckedChange={(v) => setFormData(p => ({ ...p, rcAvailable: v }))} />
//             </div>
//             <div className="flex items-center justify-between border rounded-lg p-3 bg-slate-50/50">
//                 <Label className="text-sm">Duplicate Key?</Label>
//                 <Switch checked={formData.duplicateKey} onCheckedChange={(v) => setFormData(p => ({ ...p, duplicateKey: v }))} />
//             </div>
//             <div className="flex items-center justify-between border rounded-lg p-3 bg-slate-50/50">
//                 <Label className="text-sm">CNG in RC?</Label>
//                 <Switch checked={formData.cngLpgFitmentInRC} onCheckedChange={(v) => setFormData(p => ({ ...p, cngLpgFitmentInRC: v }))} />
//             </div>
//         </div>
//       </div>
 
//       {/* Pricing */}
//       <div className="space-y-4">
//         <h3 className="font-bold text-lg flex items-center gap-2 border-b pb-2 text-[#1a1f2c]">
//           <IndianRupee className="h-5 w-5 text-[#0052cc]" /> Pricing
//         </h3>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div className="space-y-1"><Label>Expected Price (₹)</Label><Input name="expectedPrice" type="number" value={formData.expectedPrice} onChange={handleInputChange} required /></div>
//           <div className="flex items-center justify-between p-3 border rounded-lg h-10 mt-6">
//             <Label className="text-sm">Negotiable?</Label>
//             <Switch checked={formData.negotiable} onCheckedChange={(v) => setFormData(p => ({ ...p, negotiable: v }))} />
//           </div>
//         </div>
//         <div className="space-y-1"><Label>Description</Label><Textarea name="description" value={formData.description} placeholder="Car condition etc." onChange={handleInputChange} rows={3} /></div>
//       </div>
 
//       {/* Uploads */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div className="space-y-2">
//           <Label className="flex items-center gap-2"><ImageIcon className="h-4 w-4"/> Photos</Label>
//           <div className="border-2 border-dashed rounded-xl p-4 text-center relative hover:bg-gray-50">
//             <input type="file" multiple accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => e.target.files && setImageFiles(Array.from(e.target.files))} />
//             <Upload className="mx-auto h-6 w-6 text-gray-400" />
//             <p className="text-[10px] text-gray-400 mt-1">Upload Images</p>
//           </div>
//           <div className="flex flex-wrap gap-1">
//             {imageFiles.map((f, i) => (
//               <Badge key={i} variant="secondary" className="text-[9px] py-0">
//                 {f.name.substring(0,10)}... <X className="h-3 w-3 ml-1 cursor-pointer" onClick={() => setImageFiles(prev => prev.filter((_, idx) => idx !== i))} />
//               </Badge>
//             ))}
//           </div>
//         </div>
 
//         <div className="space-y-2">
//           <Label className="flex items-center gap-2"><FileText className="h-4 w-4"/> Documents</Label>
//           <div className="border-2 border-dashed rounded-xl p-4 text-center relative hover:bg-gray-50">
//             <input type="file" multiple className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => e.target.files && setDocumentFiles(Array.from(e.target.files))} />
//             <Upload className="mx-auto h-6 w-6 text-gray-400" />
//             <p className="text-[10px] text-gray-400 mt-1">Upload RC/Insurance</p>
//           </div>
//           <div className="flex flex-wrap gap-1">
//             {documentFiles.map((f, i) => (
//               <Badge key={i} variant="secondary" className="text-[9px] py-0">
//                 {f.name.substring(0,10)}... <X className="h-3 w-3 ml-1 cursor-pointer" onClick={() => setDocumentFiles(prev => prev.filter((_, idx) => idx !== i))} />
//               </Badge>
//             ))}
//           </div>
//         </div>
//       </div>
 
//       <DialogFooter className="mt-8">
//         <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
//         <Button type="submit" disabled={isSubmitting} className="bg-[#0052cc] hover:bg-[#0041a3]">
//           {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : (editData ? "Update" : "Publish")}
//         </Button>
//       </DialogFooter>
//     </form>
//   );
// };
 

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { DialogFooter } from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Gauge,
  IndianRupee,
  Settings2,
  X,
  Upload,
  Loader2,
  ImageIcon,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { createFranchiseCar, editFranchiseCar, getBrands, getModels } from "@/services/franchiseService";
 
interface CarFormProps {
  editData?: any;
  onSuccess: () => void;
  onCancel: () => void;
}
 
export const CarForm = ({ editData, onSuccess, onCancel }: CarFormProps) => {
  const { toast } = useToast();
 
  // States for API Data
  const [brands, setBrands] = useState<any[]>([]);
  const [models, setModels] = useState<any[]>([]);
 
  // Loading States
  const [loadingModels, setLoadingModels] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
 
  const [formData, setFormData] = useState({
    sellerType: "franchise",
    brand: "",
    model: "",
    variant: "",
    color: "",
    year: "",
    noOfOwners: "1",
    kmDriven: "",
    fuelType: "",
    transmission: "",
    registrationCity: "",
    registrationState: "",
    registrationNumber: "",
    city: "",
    pincode: "",
    expectedPrice: "",
    negotiable: false,
    description: "",
    rcAvailable: true,
    insuranceType: "Expired",
    insuranceExpiry: "",
    duplicateKey: false,
    roadTaxPaid: "Paid",
    cngLpgFitmentInRC: false,
  });
 
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [documentFiles, setDocumentFiles] = useState<File[]>([]);

  // Insurance Expiry sirf tab dikhega jab insurance valid type ho
  const showInsuranceExpiry =
    formData.insuranceType === "Comprehensive" ||
    formData.insuranceType === "Third Party";
 
  // EK HI EFFECT MEIN SAB KUCH SEQUENCE MEIN LOAD KARENGE
  useEffect(() => {
    const loadAllData = async () => {
      try {
        // 1. Pehle hamesha Brands load karo
        const brandRes = await getBrands();
        let fetchedBrands = [];
        if (brandRes.success) {
          setBrands(brandRes.data);
          fetchedBrands = brandRes.data;
        }
 
        // 2. Agar Edit Mode hai, toh Models load karo
        if (editData) {
          const brandId = editData.brand?._id || editData.brand || "";
          const modelId = editData.model?._id || editData.model || "";
 
          if (brandId) {
            setLoadingModels(true);
            const modelRes = await getModels(brandId);
            if (modelRes.success) {
              setModels(modelRes.data);
            }
            setLoadingModels(false);
          }
 
          // Date Formatting
          const formattedDate = editData.insuranceExpiry
            ? editData.insuranceExpiry.split('T')[0]
            : "";
 
          // Ab saara state ek saath update karo jab arrays load ho chuke hain
          setFormData({
            ...editData,
            brand: brandId,
            model: modelId,
            year: editData.year?.toString() || "",
            noOfOwners: editData.noOfOwners?.toString() || "1",
            kmDriven: editData.kmDriven?.toString() || "",
            expectedPrice: editData.expectedPrice?.toString() || "",
            insuranceExpiry: formattedDate,
          });
        }
      } catch (err) {
        console.error("Error in loading data", err);
        toast({ title: "Error", description: "Data load nahi ho paya", variant: "destructive" });
      }
    };
 
    loadAllData();
  }, [editData]);
 
  // Handle manual Brand Change
  const handleBrandChange = async (brandId: string) => {
    setFormData((prev) => ({ ...prev, brand: brandId, model: "" }));
    setModels([]);
    try {
      setLoadingModels(true);
      const res = await getModels(brandId);
      if (res.success) setModels(res.data);
    } catch (err) {
      toast({ title: "Failed to load models", variant: "destructive" });
    } finally {
      setLoadingModels(false);
    }
  };
 
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Insurance Type change: Expired select hone par expiry date clear kar do
  const handleInsuranceTypeChange = (v: string) => {
    setFormData((p) => ({
      ...p,
      insuranceType: v,
      insuranceExpiry: v === "Expired" ? "" : p.insuranceExpiry,
    }));
  };
 
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
 
    const data = new FormData();
    Object.entries(formData).forEach(([k, v]) => {
      data.append(k, String(v));
    });
 
    imageFiles.forEach(file => data.append("images", file));
    documentFiles.forEach(file => data.append("documents", file));
 
    try {
      if (editData?._id) await editFranchiseCar(editData._id, data);
      else await createFranchiseCar(data);
     
      toast({ title: "Success!", description: "Car listing saved successfully." });
      onSuccess();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data?.message || "Something went wrong",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
 
  return (
    <form onSubmit={handleSubmit} className="space-y-8 py-4 max-h-[80vh] overflow-y-auto px-2">
     
      {/* SECTION: Basic Info */}
      <div className="space-y-4">
        <h3 className="font-bold text-lg flex items-center gap-2 border-b pb-2 text-[#1a1f2c]">
          <Settings2 className="h-5 w-5 text-[#0052cc]" /> Basic Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
         
          {/* BRAND DROP DOWN */}
          <div className="space-y-1">
            <Label>Brand</Label>
            {/* Key attribute forces re-render when default value arrives */}
            <Select key={formData.brand} value={formData.brand} onValueChange={handleBrandChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select Brand" />
              </SelectTrigger>
              <SelectContent>
                {brands.map((b) => (
                  <SelectItem key={b._id} value={b._id}>{b.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
 
          {/* MODEL DROP DOWN */}
          <div className="space-y-1">
            <Label>Model</Label>
            <Select
              key={formData.model}
              value={formData.model}
              onValueChange={(v) => setFormData(p => ({ ...p, model: v }))}
              disabled={!formData.brand || loadingModels}
            >
              <SelectTrigger>
                <SelectValue placeholder={loadingModels ? "Loading..." : "Select Model"} />
              </SelectTrigger>
              <SelectContent>
                {models.map((m) => (
                  <SelectItem key={m._id} value={m._id}>{m.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
 
          <div className="space-y-1"><Label>Variant</Label><Input name="variant" value={formData.variant} placeholder="e.g. VXI, LXI" onChange={handleInputChange} /></div>
          <div className="space-y-1"><Label>Year</Label><Input name="year" type="number" value={formData.year} onChange={handleInputChange} required /></div>
          <div className="space-y-1">
            <Label>Fuel Type</Label>
            <Select value={formData.fuelType} onValueChange={(v) => setFormData(p => ({ ...p, fuelType: v }))}>
              <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
              <SelectContent>
                {["Petrol", "Diesel", "Electric", "CNG", "LPG", "Petrol + CNG"].map(f => (
                  <SelectItem key={f} value={f}>{f}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1"><Label>Color</Label><Input name="color" value={formData.color} placeholder="Color" onChange={handleInputChange} /></div>
        </div>
      </div>
 
      {/* SECTION: Vehicle Details */}
      <div className="space-y-4">
        <h3 className="font-bold text-lg flex items-center gap-2 border-b pb-2 text-[#1a1f2c]">
          <Gauge className="h-5 w-5 text-[#0052cc]" /> Vehicle Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1"><Label>KM Driven</Label><Input name="kmDriven" type="number" value={formData.kmDriven} onChange={handleInputChange} required /></div>
          <div className="space-y-1"><Label>No. Of Owner(S)</Label><Input name="noOfOwners" type="number" value={formData.noOfOwners} onChange={handleInputChange} /></div>
          <div className="space-y-1">
            <Label>Transmission</Label>
            <Select value={formData.transmission} onValueChange={(v) => setFormData(p => ({ ...p, transmission: v }))}>
              <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Manual">Manual</SelectItem>
                <SelectItem value="Automatic">Automatic</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1"><Label>Registration City</Label><Input name="registrationCity" value={formData.registrationCity} onChange={handleInputChange} required /></div>
        </div>
      </div>
 
      {/* SECTION: Legal & Insurance */}
      <div className="space-y-4">
        <h3 className="font-bold text-lg flex items-center gap-2 border-b pb-2 text-[#1a1f2c]">
          <ShieldCheck className="h-5 w-5 text-[#0052cc]" /> Registration & Insurance
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-1"><Label>Reg. Number</Label><Input name="registrationNumber" value={formData.registrationNumber} placeholder="DL01AB1234" className="uppercase" onChange={(e) => setFormData(p => ({ ...p, registrationNumber: e.target.value.toUpperCase() }))} /></div>
          <div className="space-y-1">
            <Label>Insurance Type</Label>
            <Select value={formData.insuranceType} onValueChange={handleInsuranceTypeChange}>
              <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Comprehensive">Comprehensive</SelectItem>
                <SelectItem value="Third Party">Third Party</SelectItem>
                <SelectItem value="Expired">Expired</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {/* Sirf Comprehensive / Third Party par dikhega */}
          {showInsuranceExpiry && (
            <div className="space-y-1">
              <Label>Insurance Expiry</Label>
              <Input type="date" name="insuranceExpiry" value={formData.insuranceExpiry} onChange={handleInputChange} />
            </div>
          )}
        </div>
 
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center justify-between border rounded-lg p-3 bg-slate-50/50">
                <Label className="text-sm">RC Available?</Label>
                <Switch checked={formData.rcAvailable} onCheckedChange={(v) => setFormData(p => ({ ...p, rcAvailable: v }))} />
            </div>
            <div className="flex items-center justify-between border rounded-lg p-3 bg-slate-50/50">
                <Label className="text-sm">Duplicate Key?</Label>
                <Switch checked={formData.duplicateKey} onCheckedChange={(v) => setFormData(p => ({ ...p, duplicateKey: v }))} />
            </div>
            <div className="flex items-center justify-between border rounded-lg p-3 bg-slate-50/50">
                <Label className="text-sm">CNG in RC?</Label>
                <Switch checked={formData.cngLpgFitmentInRC} onCheckedChange={(v) => setFormData(p => ({ ...p, cngLpgFitmentInRC: v }))} />
            </div>
        </div>
      </div>
 
      {/* Pricing */}
      <div className="space-y-4">
        <h3 className="font-bold text-lg flex items-center gap-2 border-b pb-2 text-[#1a1f2c]">
          <IndianRupee className="h-5 w-5 text-[#0052cc]" /> Pricing
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1"><Label>Expected Price (₹)</Label><Input name="expectedPrice" type="number" value={formData.expectedPrice} onChange={handleInputChange} required /></div>
          <div className="flex items-center justify-between p-3 border rounded-lg h-10 mt-6">
            <Label className="text-sm">Negotiable?</Label>
            <Switch checked={formData.negotiable} onCheckedChange={(v) => setFormData(p => ({ ...p, negotiable: v }))} />
          </div>
        </div>
        <div className="space-y-1"><Label>Description</Label><Textarea name="description" value={formData.description} placeholder="Car condition etc." onChange={handleInputChange} rows={3} /></div>
      </div>
 
      {/* Uploads */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label className="flex items-center gap-2"><ImageIcon className="h-4 w-4"/> Photos</Label>
          <div className="border-2 border-dashed rounded-xl p-4 text-center relative hover:bg-gray-50">
            <input type="file" multiple accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => e.target.files && setImageFiles(Array.from(e.target.files))} />
            <Upload className="mx-auto h-6 w-6 text-gray-400" />
            <p className="text-[10px] text-gray-400 mt-1">Upload Images</p>
          </div>
          <div className="flex flex-wrap gap-1">
            {imageFiles.map((f, i) => (
              <Badge key={i} variant="secondary" className="text-[9px] py-0">
                {f.name.substring(0,10)}... <X className="h-3 w-3 ml-1 cursor-pointer" onClick={() => setImageFiles(prev => prev.filter((_, idx) => idx !== i))} />
              </Badge>
            ))}
          </div>
        </div>
 
        <div className="space-y-2">
          <Label className="flex items-center gap-2"><FileText className="h-4 w-4"/> Documents</Label>
          <div className="border-2 border-dashed rounded-xl p-4 text-center relative hover:bg-gray-50">
            <input type="file" multiple className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => e.target.files && setDocumentFiles(Array.from(e.target.files))} />
            <Upload className="mx-auto h-6 w-6 text-gray-400" />
            <p className="text-[10px] text-gray-400 mt-1">Upload RC/Insurance</p>
          </div>
          <div className="flex flex-wrap gap-1">
            {documentFiles.map((f, i) => (
              <Badge key={i} variant="secondary" className="text-[9px] py-0">
                {f.name.substring(0,10)}... <X className="h-3 w-3 ml-1 cursor-pointer" onClick={() => setDocumentFiles(prev => prev.filter((_, idx) => idx !== i))} />
              </Badge>
            ))}
          </div>
        </div>
      </div>
 
      <DialogFooter className="mt-8">
        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={isSubmitting} className="bg-[#0052cc] hover:bg-[#0041a3]">
          {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : (editData ? "Update" : "Publish")}
        </Button>
      </DialogFooter>
    </form>
  );
};