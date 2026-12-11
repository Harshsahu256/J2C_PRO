// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Package } from "lucide-react";

// const PackageManagement = () => {
//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-bold">Package Management</h1>
//         <p className="text-muted-foreground mt-1">Manage subscription packages</p>
//       </div>

//       <Card>
//         <CardHeader>
//           <CardTitle className="flex items-center gap-2">
//             <Package className="h-5 w-5" />
//             All Packages
//           </CardTitle>
//         </CardHeader>
//         <CardContent>
//           <p className="text-muted-foreground">Package management interface coming soon</p>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default PackageManagement;



// import { useState } from "react";
// import {
//   Eye,
//   Pencil,
//   Trash2,
//   Plus,
//   Package,
//   Car,
//   Building2,
//   Megaphone,
//   Calendar,
//   DollarSign,
//   Percent,
//   LayoutGrid,
//   FileText,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
// } from "@/components/ui/alert-dialog";
// import { Textarea } from "@/components/ui/textarea";
// import { Label } from "@/components/ui/label";
// import { toast } from "@/hooks/use-toast";

// type PackageType = "CAR_LISTING" | "FRANCHISE" | "ADS";
// type CreatorRole = "admin" | "franchise";

// interface PackageData {
//   _id: string;
//   name: string;
//   price: number;
//   packageType: PackageType;
//   carListingLimit?: number;
//   validityDays?: number;
//   commissionPercent?: number;
//   adSlots?: number;
//   description?: string;
//   isActive: boolean;
//   creatorRole: CreatorRole;
//   createdAt: string;
// }

// interface PackageFormData {
//   name: string;
//   price: string;
//   packageType: PackageType | "";
//   carListingLimit: string;
//   validityDays: string;
//   commissionPercent: string;
//   adSlots: string;
//   description: string;
// }

// const initialFormData: PackageFormData = {
//   name: "",
//   price: "",
//   packageType: "",
//   carListingLimit: "",
//   validityDays: "",
//   commissionPercent: "",
//   adSlots: "",
//   description: "",
// };

// const dummyPackages: PackageData[] = [
//   {
//     _id: "1",
//     name: "Gold Car Listing",
//     price: 999,
//     packageType: "CAR_LISTING",
//     carListingLimit: 50,
//     validityDays: 30,
//     description: "Premium car listing package with extended visibility",
//     isActive: true,
//     creatorRole: "admin",
//     createdAt: "2024-01-15",
//   },
//   {
//     _id: "2",
//     name: "Silver Car Listing",
//     price: 499,
//     packageType: "CAR_LISTING",
//     carListingLimit: 20,
//     validityDays: 15,
//     description: "Standard car listing package for small dealers",
//     isActive: true,
//     creatorRole: "franchise",
//     createdAt: "2024-02-10",
//   },
//   {
//     _id: "3",
//     name: "Premium Franchise",
//     price: 4999,
//     packageType: "FRANCHISE",
//     commissionPercent: 15,
//     description: "Full franchise partnership with premium benefits",
//     isActive: true,
//     creatorRole: "admin",
//     createdAt: "2024-01-20",
//   },
//   {
//     _id: "4",
//     name: "Starter Franchise",
//     price: 1999,
//     packageType: "FRANCHISE",
//     commissionPercent: 25,
//     description: "Entry-level franchise package for new partners",
//     isActive: false,
//     creatorRole: "admin",
//     createdAt: "2024-03-05",
//   },
//   {
//     _id: "5",
//     name: "Mega Ads Bundle",
//     price: 299,
//     packageType: "ADS",
//     adSlots: 100,
//     description: "100 premium ad slots for maximum exposure",
//     isActive: true,
//     creatorRole: "franchise",
//     createdAt: "2024-02-28",
//   },
//   {
//     _id: "6",
//     name: "Basic Ads Pack",
//     price: 99,
//     packageType: "ADS",
//     adSlots: 25,
//     description: "25 ad slots for small businesses",
//     isActive: true,
//     creatorRole: "admin",
//     createdAt: "2024-03-10",
//   },
// ];

// const PackageManagement = () => {
//   const [packages, setPackages] = useState<PackageData[]>(dummyPackages);
//   const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
//   const [isViewModalOpen, setIsViewModalOpen] = useState(false);
//   const [isEditModalOpen, setIsEditModalOpen] = useState(false);
//   const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
//   const [selectedPackage, setSelectedPackage] = useState<PackageData | null>(null);
//   const [formData, setFormData] = useState<PackageFormData>(initialFormData);
//   const [formErrors, setFormErrors] = useState<Record<string, string>>({});

//   const validateForm = (): boolean => {
//     const errors: Record<string, string> = {};

//     if (!formData.name.trim()) {
//       errors.name = "Name is required";
//     }
//     if (!formData.packageType) {
//       errors.packageType = "Package type is required";
//     }
//     if (!formData.price || parseFloat(formData.price) < 0) {
//       errors.price = "Valid price is required";
//     }
//     if (formData.packageType === "FRANCHISE") {
//       const commission = parseFloat(formData.commissionPercent);
//       if (isNaN(commission) || commission < 0 || commission > 100) {
//         errors.commissionPercent = "Commission must be between 0 and 100";
//       }
//     }

//     setFormErrors(errors);
//     return Object.keys(errors).length === 0;
//   };

//   const handleInputChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     if (formErrors[name]) {
//       setFormErrors((prev) => ({ ...prev, [name]: "" }));
//     }
//   };

//   const handlePackageTypeChange = (value: PackageType) => {
//     setFormData((prev) => ({
//       ...prev,
//       packageType: value,
//       carListingLimit: "",
//       validityDays: "",
//       commissionPercent: "",
//       adSlots: "",
//     }));
//     if (formErrors.packageType) {
//       setFormErrors((prev) => ({ ...prev, packageType: "" }));
//     }
//   };

//   const openCreateModal = () => {
//     setFormData(initialFormData);
//     setFormErrors({});
//     setIsCreateModalOpen(true);
//   };

//   const openViewModal = (pkg: PackageData) => {
//     setSelectedPackage(pkg);
//     setIsViewModalOpen(true);
//   };

//   const openEditModal = (pkg: PackageData) => {
//     setSelectedPackage(pkg);
//     setFormData({
//       name: pkg.name,
//       price: pkg.price.toString(),
//       packageType: pkg.packageType,
//       carListingLimit: pkg.carListingLimit?.toString() || "",
//       validityDays: pkg.validityDays?.toString() || "",
//       commissionPercent: pkg.commissionPercent?.toString() || "",
//       adSlots: pkg.adSlots?.toString() || "",
//       description: pkg.description || "",
//     });
//     setFormErrors({});
//     setIsEditModalOpen(true);
//   };

//   const openDeleteDialog = (pkg: PackageData) => {
//     setSelectedPackage(pkg);
//     setIsDeleteDialogOpen(true);
//   };

//   const handleCreate = () => {
//     if (!validateForm()) return;

//     const newPackage: PackageData = {
//       _id: Date.now().toString(),
//       name: formData.name,
//       price: parseFloat(formData.price),
//       packageType: formData.packageType as PackageType,
//       carListingLimit: formData.carListingLimit ? parseInt(formData.carListingLimit) : undefined,
//       validityDays: formData.validityDays ? parseInt(formData.validityDays) : undefined,
//       commissionPercent: formData.commissionPercent ? parseFloat(formData.commissionPercent) : undefined,
//       adSlots: formData.adSlots ? parseInt(formData.adSlots) : undefined,
//       description: formData.description || undefined,
//       isActive: true,
//       creatorRole: "admin",
//       createdAt: new Date().toISOString().split("T")[0],
//     };

//     setPackages((prev) => [newPackage, ...prev]);
//     setIsCreateModalOpen(false);
//     setFormData(initialFormData);
//     toast({
//       title: "Success",
//       description: "Package created successfully",
//     });
//   };

//   const handleEdit = () => {
//     if (!validateForm() || !selectedPackage) return;

//     setPackages((prev) =>
//       prev.map((pkg) =>
//         pkg._id === selectedPackage._id
//           ? {
//               ...pkg,
//               name: formData.name,
//               price: parseFloat(formData.price),
//               packageType: formData.packageType as PackageType,
//               carListingLimit: formData.carListingLimit ? parseInt(formData.carListingLimit) : undefined,
//               validityDays: formData.validityDays ? parseInt(formData.validityDays) : undefined,
//               commissionPercent: formData.commissionPercent ? parseFloat(formData.commissionPercent) : undefined,
//               adSlots: formData.adSlots ? parseInt(formData.adSlots) : undefined,
//               description: formData.description || undefined,
//             }
//           : pkg
//       )
//     );
//     setIsEditModalOpen(false);
//     setSelectedPackage(null);
//     toast({
//       title: "Success",
//       description: "Package updated successfully",
//     });
//   };

//   const handleDelete = () => {
//     if (!selectedPackage) return;

//     setPackages((prev) => prev.filter((pkg) => pkg._id !== selectedPackage._id));
//     setIsDeleteDialogOpen(false);
//     setSelectedPackage(null);
//     toast({
//       title: "Success",
//       description: "Package deleted successfully",
//     });
//   };

//   const getPackageTypeIcon = (type: PackageType) => {
//     switch (type) {
//       case "CAR_LISTING":
//         return <Car className="h-3.5 w-3.5" />;
//       case "FRANCHISE":
//         return <Building2 className="h-3.5 w-3.5" />;
//       case "ADS":
//         return <Megaphone className="h-3.5 w-3.5" />;
//     }
//   };

//   const getPackageTypeBadge = (type: PackageType) => {
//     const config = {
//       CAR_LISTING: { label: "Car Listing", className: "bg-blue-100 text-blue-700 hover:bg-blue-100" },
//       FRANCHISE: { label: "Franchise", className: "bg-purple-100 text-purple-700 hover:bg-purple-100" },
//       ADS: { label: "Ads", className: "bg-orange-100 text-orange-700 hover:bg-orange-100" },
//     };
//     const { label, className } = config[type];
//     return (
//       <Badge variant="secondary" className={`gap-1.5 ${className}`}>
//         {getPackageTypeIcon(type)}
//         {label}
//       </Badge>
//     );
//   };

//   const getRoleBadge = (role: CreatorRole) => {
//     return (
//       <Badge
//         variant="outline"
//         className={
//           role === "admin"
//             ? "border-emerald-200 bg-emerald-50 text-emerald-700"
//             : "border-sky-200 bg-sky-50 text-sky-700"
//         }
//       >
//         {role === "admin" ? "Admin" : "Franchise"}
//       </Badge>
//     );
//   };

//   const getStatusBadge = (isActive: boolean) => {
//     return (
//       <Badge
//         className={
//           isActive
//             ? "bg-green-100 text-green-700 hover:bg-green-100"
//             : "bg-gray-100 text-gray-500 hover:bg-gray-100"
//         }
//       >
//         {isActive ? "Active" : "Inactive"}
//       </Badge>
//     );
//   };

//   const getPackageDetails = (pkg: PackageData) => {
//     switch (pkg.packageType) {
//       case "CAR_LISTING":
//         return (
//           <div className="flex flex-col gap-1 text-sm text-muted-foreground">
//             <span className="flex items-center gap-1.5">
//               <Car className="h-3.5 w-3.5" />
//               {pkg.carListingLimit} listings
//             </span>
//             <span className="flex items-center gap-1.5">
//               <Calendar className="h-3.5 w-3.5" />
//               {pkg.validityDays} days
//             </span>
//           </div>
//         );
//       case "FRANCHISE":
//         return (
//           <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
//             <Percent className="h-3.5 w-3.5" />
//             {pkg.commissionPercent}% commission
//           </span>
//         );
//       case "ADS":
//         return (
//           <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
//             <LayoutGrid className="h-3.5 w-3.5" />
//             {pkg.adSlots} ad slots
//           </span>
//         );
//     }
//   };

//   const renderFormFields = () => {
//     return (
//       <div className="grid gap-4">
//         <div className="grid gap-2">
//           <Label htmlFor="name">Package Name *</Label>
//           <Input
//             id="name"
//             name="name"
//             value={formData.name}
//             onChange={handleInputChange}
//             placeholder="Enter package name"
//             className={formErrors.name ? "border-destructive" : ""}
//           />
//           {formErrors.name && (
//             <p className="text-sm text-destructive">{formErrors.name}</p>
//           )}
//         </div>

//         <div className="grid grid-cols-2 gap-4">
//           <div className="grid gap-2">
//             <Label htmlFor="price">Price ($) *</Label>
//             <Input
//               id="price"
//               name="price"
//               type="number"
//               value={formData.price}
//               onChange={handleInputChange}
//               placeholder="0.00"
//               className={formErrors.price ? "border-destructive" : ""}
//             />
//             {formErrors.price && (
//               <p className="text-sm text-destructive">{formErrors.price}</p>
//             )}
//           </div>

//           <div className="grid gap-2">
//             <Label>Package Type *</Label>
//             <Select
//               value={formData.packageType}
//               onValueChange={(value) => handlePackageTypeChange(value as PackageType)}
//             >
//               <SelectTrigger className={formErrors.packageType ? "border-destructive" : ""}>
//                 <SelectValue placeholder="Select type" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="CAR_LISTING">
//                   <span className="flex items-center gap-2">
//                     <Car className="h-4 w-4" />
//                     Car Listing
//                   </span>
//                 </SelectItem>
//                 <SelectItem value="FRANCHISE">
//                   <span className="flex items-center gap-2">
//                     <Building2 className="h-4 w-4" />
//                     Franchise
//                   </span>
//                 </SelectItem>
//                 <SelectItem value="ADS">
//                   <span className="flex items-center gap-2">
//                     <Megaphone className="h-4 w-4" />
//                     Ads
//                   </span>
//                 </SelectItem>
//               </SelectContent>
//             </Select>
//             {formErrors.packageType && (
//               <p className="text-sm text-destructive">{formErrors.packageType}</p>
//             )}
//           </div>
//         </div>

//         {formData.packageType === "CAR_LISTING" && (
//           <div className="grid grid-cols-2 gap-4">
//             <div className="grid gap-2">
//               <Label htmlFor="carListingLimit">Car Listing Limit</Label>
//               <Input
//                 id="carListingLimit"
//                 name="carListingLimit"
//                 type="number"
//                 value={formData.carListingLimit}
//                 onChange={handleInputChange}
//                 placeholder="e.g. 50"
//               />
//             </div>
//             <div className="grid gap-2">
//               <Label htmlFor="validityDays">Validity Days</Label>
//               <Input
//                 id="validityDays"
//                 name="validityDays"
//                 type="number"
//                 value={formData.validityDays}
//                 onChange={handleInputChange}
//                 placeholder="e.g. 30"
//               />
//             </div>
//           </div>
//         )}

//         {formData.packageType === "FRANCHISE" && (
//           <div className="grid gap-2">
//             <Label htmlFor="commissionPercent">Commission Percent (0-100) *</Label>
//             <Input
//               id="commissionPercent"
//               name="commissionPercent"
//               type="number"
//               value={formData.commissionPercent}
//               onChange={handleInputChange}
//               placeholder="e.g. 15"
//               className={formErrors.commissionPercent ? "border-destructive" : ""}
//             />
//             {formErrors.commissionPercent && (
//               <p className="text-sm text-destructive">{formErrors.commissionPercent}</p>
//             )}
//           </div>
//         )}

//         {formData.packageType === "ADS" && (
//           <div className="grid gap-2">
//             <Label htmlFor="adSlots">Number of Ad Slots</Label>
//             <Input
//               id="adSlots"
//               name="adSlots"
//               type="number"
//               value={formData.adSlots}
//               onChange={handleInputChange}
//               placeholder="e.g. 100"
//             />
//           </div>
//         )}

//         <div className="grid gap-2">
//           <Label htmlFor="description">Description</Label>
//           <Textarea
//             id="description"
//             name="description"
//             value={formData.description}
//             onChange={handleInputChange}
//             placeholder="Enter package description..."
//             rows={3}
//           />
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 lg:p-8">
//       <div className="mx-auto max-w-7xl space-y-6">
//         {/* Header */}
//         <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div className="space-y-1">
//             <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-slate-900 lg:text-3xl">
//               <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg">
//                 <Package className="h-5 w-5" />
//               </div>
//               Package Management
//             </h1>
//             <p className="text-muted-foreground">
//               Create, update and manage subscription packages
//             </p>
//           </div>
//           <Button onClick={openCreateModal} className="gap-2 shadow-md">
//             <Plus className="h-4 w-4" />
//             Create Package
//           </Button>
//         </div>

//         {/* Package Table */}
//         <div className="rounded-xl border bg-white shadow-sm">
//           {packages.length === 0 ? (
//             <div className="flex flex-col items-center justify-center py-16 text-center">
//               <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
//                 <Package className="h-8 w-8 text-slate-400" />
//               </div>
//               <h3 className="mb-2 text-lg font-semibold text-slate-900">No packages found</h3>
//               <p className="mb-4 max-w-sm text-sm text-muted-foreground">
//                 Get started by creating your first subscription package.
//               </p>
//               <Button onClick={openCreateModal} className="gap-2">
//                 <Plus className="h-4 w-4" />
//                 Create Package
//               </Button>
//             </div>
//           ) : (
//             <Table>
//               <TableHeader>
//                 <TableRow className="bg-slate-50/50 hover:bg-slate-50/50">
//                   <TableHead className="font-semibold">Package Name</TableHead>
//                   <TableHead className="font-semibold">Type</TableHead>
//                   <TableHead className="font-semibold">Price</TableHead>
//                   <TableHead className="font-semibold">Details</TableHead>
//                   <TableHead className="font-semibold">Created By</TableHead>
//                   <TableHead className="font-semibold">Status</TableHead>
//                   <TableHead className="text-right font-semibold">Actions</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {packages.map((pkg) => (
//                   <TableRow key={pkg._id} className="group">
//                     <TableCell>
//                       <div className="flex flex-col">
//                         <span className="font-medium text-slate-900">{pkg.name}</span>
//                         {pkg.description && (
//                           <span className="line-clamp-1 text-sm text-muted-foreground">
//                             {pkg.description}
//                           </span>
//                         )}
//                       </div>
//                     </TableCell>
//                     <TableCell>{getPackageTypeBadge(pkg.packageType)}</TableCell>
//                     <TableCell>
//                       <span className="flex items-center gap-1 font-semibold text-slate-900">
//                         <DollarSign className="h-4 w-4 text-muted-foreground" />
//                         {pkg.price.toLocaleString()}
//                       </span>
//                     </TableCell>
//                     <TableCell>{getPackageDetails(pkg)}</TableCell>
//                     <TableCell>{getRoleBadge(pkg.creatorRole)}</TableCell>
//                     <TableCell>{getStatusBadge(pkg.isActive)}</TableCell>
//                     <TableCell>
//                       <div className="flex items-center justify-end gap-1">
//                         <Button
//                           variant="ghost"
//                           size="icon"
//                           onClick={() => openViewModal(pkg)}
//                           className="h-8 w-8 text-slate-500 hover:text-slate-900"
//                         >
//                           <Eye className="h-4 w-4" />
//                         </Button>
//                         <Button
//                           variant="ghost"
//                           size="icon"
//                           onClick={() => openEditModal(pkg)}
//                           className="h-8 w-8 text-slate-500 hover:text-blue-600"
//                         >
//                           <Pencil className="h-4 w-4" />
//                         </Button>
//                         <Button
//                           variant="ghost"
//                           size="icon"
//                           onClick={() => openDeleteDialog(pkg)}
//                           className="h-8 w-8 text-slate-500 hover:text-red-600"
//                         >
//                           <Trash2 className="h-4 w-4" />
//                         </Button>
//                       </div>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           )}
//         </div>

//         {/* Create Modal */}
//         <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
//           <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
//             <DialogHeader>
//               <DialogTitle className="flex items-center gap-2">
//                 <Plus className="h-5 w-5 text-primary" />
//                 Create New Package
//               </DialogTitle>
//               <DialogDescription>
//                 Fill in the details to create a new subscription package.
//               </DialogDescription>
//             </DialogHeader>
//             {renderFormFields()}
//             <DialogFooter className="gap-2 sm:gap-0">
//               <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
//                 Cancel
//               </Button>
//               <Button onClick={handleCreate}>Create Package</Button>
//             </DialogFooter>
//           </DialogContent>
//         </Dialog>

//         {/* Edit Modal */}
//         <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
//           <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
//             <DialogHeader>
//               <DialogTitle className="flex items-center gap-2">
//                 <Pencil className="h-5 w-5 text-primary" />
//                 Edit Package
//               </DialogTitle>
//               <DialogDescription>
//                 Update the package details below.
//               </DialogDescription>
//             </DialogHeader>
//             {renderFormFields()}
//             <DialogFooter className="gap-2 sm:gap-0">
//               <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
//                 Cancel
//               </Button>
//               <Button onClick={handleEdit}>Save Changes</Button>
//             </DialogFooter>
//           </DialogContent>
//         </Dialog>

//         {/* View Modal */}
//         <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
//           <DialogContent className="sm:max-w-lg">
//             <DialogHeader>
//               <DialogTitle className="flex items-center gap-2">
//                 <FileText className="h-5 w-5 text-primary" />
//                 Package Details
//               </DialogTitle>
//             </DialogHeader>
//             {selectedPackage && (
//               <div className="space-y-4">
//                 <div className="flex items-center justify-between">
//                   <h3 className="text-xl font-semibold">{selectedPackage.name}</h3>
//                   {getStatusBadge(selectedPackage.isActive)}
//                 </div>
                
//                 <div className="flex flex-wrap gap-2">
//                   {getPackageTypeBadge(selectedPackage.packageType)}
//                   {getRoleBadge(selectedPackage.creatorRole)}
//                 </div>

//                 <div className="grid gap-3 rounded-lg bg-slate-50 p-4">
//                   <div className="flex items-center justify-between">
//                     <span className="text-muted-foreground">Price</span>
//                     <span className="font-semibold">${selectedPackage.price.toLocaleString()}</span>
//                   </div>
                  
//                   {selectedPackage.packageType === "CAR_LISTING" && (
//                     <>
//                       <div className="flex items-center justify-between">
//                         <span className="text-muted-foreground">Car Listing Limit</span>
//                         <span className="font-medium">{selectedPackage.carListingLimit}</span>
//                       </div>
//                       <div className="flex items-center justify-between">
//                         <span className="text-muted-foreground">Validity Days</span>
//                         <span className="font-medium">{selectedPackage.validityDays}</span>
//                       </div>
//                     </>
//                   )}
                  
//                   {selectedPackage.packageType === "FRANCHISE" && (
//                     <div className="flex items-center justify-between">
//                       <span className="text-muted-foreground">Commission</span>
//                       <span className="font-medium">{selectedPackage.commissionPercent}%</span>
//                     </div>
//                   )}
                  
//                   {selectedPackage.packageType === "ADS" && (
//                     <div className="flex items-center justify-between">
//                       <span className="text-muted-foreground">Ad Slots</span>
//                       <span className="font-medium">{selectedPackage.adSlots}</span>
//                     </div>
//                   )}
                  
//                   <div className="flex items-center justify-between">
//                     <span className="text-muted-foreground">Created</span>
//                     <span className="font-medium">{selectedPackage.createdAt}</span>
//                   </div>
//                 </div>

//                 {selectedPackage.description && (
//                   <div className="space-y-1">
//                     <Label className="text-muted-foreground">Description</Label>
//                     <p className="text-sm">{selectedPackage.description}</p>
//                   </div>
//                 )}
//               </div>
//             )}
//             <DialogFooter>
//               <Button variant="outline" onClick={() => setIsViewModalOpen(false)}>
//                 Close
//               </Button>
//             </DialogFooter>
//           </DialogContent>
//         </Dialog>

//         {/* Delete Confirmation Dialog */}
//         <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
//           <AlertDialogContent>
//             <AlertDialogHeader>
//               <AlertDialogTitle>Delete Package</AlertDialogTitle>
//               <AlertDialogDescription>
//                 Are you sure you want to delete "{selectedPackage?.name}"? This action cannot be undone.
//               </AlertDialogDescription>
//             </AlertDialogHeader>
//             <AlertDialogFooter>
//               <AlertDialogCancel>Cancel</AlertDialogCancel>
//               <AlertDialogAction
//                 onClick={handleDelete}
//                 className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
//               >
//                 Delete
//               </AlertDialogAction>
//             </AlertDialogFooter>
//           </AlertDialogContent>
//         </AlertDialog>
//       </div>
//     </div>
//   );
// };

// export default PackageManagement;


// import { useState, useEffect, useCallback } from "react";
// import {
//   Eye,
//   Pencil,
//   Trash2,
//   Plus,
//   Package,
//   Car,
//   Building2,
//   Megaphone,
//   Calendar,
//   DollarSign,
//   Percent,
//   LayoutGrid,
//   FileText,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
// } from "@/components/ui/alert-dialog";
// import { Textarea } from "@/components/ui/textarea";
// import { Label } from "@/components/ui/label";
// import { toast } from "@/hooks/use-toast";

// // Import API Services
// import {
//   getAllPackages,
//   createPackage,
//   updatePackage,
//   deletePackage,
// } from "../../services/adminService"; // Adjust path as needed

// type PackageType = "CAR_LISTING" | "FRANCHISE" | "ADS";
// type CreatorRole = "admin" | "franchise";

// interface PackageData {
//   _id: string;
//   name: string;
//   price: number;
//   packageType: PackageType;
//   carListingLimit?: number;
//   validityDays?: number;
//   commissionPercent?: number;
//   adSlots?: number;
//   description?: string;
//   isActive: boolean;
//   creatorRole: CreatorRole;
//   createdAt: string;
// }

// interface PackageFormData {
//   name: string;
//   price: string;
//   packageType: PackageType | "";
//   carListingLimit: string;
//   validityDays: string;
//   commissionPercent: string;
//   adSlots: string;
//   description: string;
// }

// const initialFormData: PackageFormData = {
//   name: "",
//   price: "",
//   packageType: "",
//   carListingLimit: "",
//   validityDays: "",
//   commissionPercent: "",
//   adSlots: "",
//   description: "",
// };

// const PackageManagement = () => {
//   // Removed Dummy Data, initialized with empty array
//   const [packages, setPackages] = useState<PackageData[]>([]);
//   const [loading, setLoading] = useState(true);
  
//   const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
//   const [isViewModalOpen, setIsViewModalOpen] = useState(false);
//   const [isEditModalOpen, setIsEditModalOpen] = useState(false);
//   const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
//   const [selectedPackage, setSelectedPackage] = useState<PackageData | null>(null);
//   const [formData, setFormData] = useState<PackageFormData>(initialFormData);
//   const [formErrors, setFormErrors] = useState<Record<string, string>>({});

//   // 1️⃣ FETCH DATA ON MOUNT
//   const fetchPackages = useCallback(async () => {
//     setLoading(true);
//     try {
//       const response = await getAllPackages();
//       // Adjust: response.data or response depending on your API structure
//       setPackages(response.data || response || []); 
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Failed to fetch packages.",
//         variant: "destructive",
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchPackages();
//   }, [fetchPackages]);

//   const validateForm = (): boolean => {
//     const errors: Record<string, string> = {};

//     if (!formData.name.trim()) {
//       errors.name = "Name is required";
//     }
//     if (!formData.packageType) {
//       errors.packageType = "Package type is required";
//     }
//     if (!formData.price || parseFloat(formData.price) < 0) {
//       errors.price = "Valid price is required";
//     }
//     if (formData.packageType === "FRANCHISE") {
//       const commission = parseFloat(formData.commissionPercent);
//       if (isNaN(commission) || commission < 0 || commission > 100) {
//         errors.commissionPercent = "Commission must be between 0 and 100";
//       }
//     }

//     setFormErrors(errors);
//     return Object.keys(errors).length === 0;
//   };

//   const handleInputChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     if (formErrors[name]) {
//       setFormErrors((prev) => ({ ...prev, [name]: "" }));
//     }
//   };

//   const handlePackageTypeChange = (value: PackageType) => {
//     setFormData((prev) => ({
//       ...prev,
//       packageType: value,
//       carListingLimit: "",
//       validityDays: "",
//       commissionPercent: "",
//       adSlots: "",
//     }));
//     if (formErrors.packageType) {
//       setFormErrors((prev) => ({ ...prev, packageType: "" }));
//     }
//   };

//   const openCreateModal = () => {
//     setFormData(initialFormData);
//     setFormErrors({});
//     setIsCreateModalOpen(true);
//   };

//   const openViewModal = (pkg: PackageData) => {
//     setSelectedPackage(pkg);
//     setIsViewModalOpen(true);
//   };

//   const openEditModal = (pkg: PackageData) => {
//     setSelectedPackage(pkg);
//     setFormData({
//       name: pkg.name,
//       price: pkg.price.toString(),
//       packageType: pkg.packageType,
//       carListingLimit: pkg.carListingLimit?.toString() || "",
//       validityDays: pkg.validityDays?.toString() || "",
//       commissionPercent: pkg.commissionPercent?.toString() || "",
//       adSlots: pkg.adSlots?.toString() || "",
//       description: pkg.description || "",
//     });
//     setFormErrors({});
//     setIsEditModalOpen(true);
//   };

//   const openDeleteDialog = (pkg: PackageData) => {
//     setSelectedPackage(pkg);
//     setIsDeleteDialogOpen(true);
//   };

//   // 2️⃣ CREATE HANDLER
//   const handleCreate = async () => {
//     if (!validateForm()) return;

//     try {
//       const payload = {
//         name: formData.name,
//         price: parseFloat(formData.price),
//         packageType: formData.packageType as PackageType,
//         carListingLimit: formData.carListingLimit ? parseInt(formData.carListingLimit) : undefined,
//         validityDays: formData.validityDays ? parseInt(formData.validityDays) : undefined,
//         commissionPercent: formData.commissionPercent ? parseFloat(formData.commissionPercent) : undefined,
//         adSlots: formData.adSlots ? parseInt(formData.adSlots) : undefined,
//         description: formData.description || undefined,
//         isActive: true, // Default active on create
//       };

//       await createPackage(payload);
      
//       toast({
//         title: "Success",
//         description: "Package created successfully",
//       });
      
//       setIsCreateModalOpen(false);
//       setFormData(initialFormData);
//       fetchPackages(); // Refresh List
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Failed to create package.",
//         variant: "destructive",
//       });
//     }
//   };

//   // 3️⃣ UPDATE HANDLER
//   const handleEdit = async () => {
//     if (!validateForm() || !selectedPackage) return;

//     try {
//       const payload = {
//         name: formData.name,
//         price: parseFloat(formData.price),
//         packageType: formData.packageType as PackageType,
//         carListingLimit: formData.carListingLimit ? parseInt(formData.carListingLimit) : undefined,
//         validityDays: formData.validityDays ? parseInt(formData.validityDays) : undefined,
//         commissionPercent: formData.commissionPercent ? parseFloat(formData.commissionPercent) : undefined,
//         adSlots: formData.adSlots ? parseInt(formData.adSlots) : undefined,
//         description: formData.description || undefined,
//       };

//       await updatePackage(selectedPackage._id, payload);

//       toast({
//         title: "Success",
//         description: "Package updated successfully",
//       });

//       setIsEditModalOpen(false);
//       setSelectedPackage(null);
//       fetchPackages(); // Refresh List
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Failed to update package.",
//         variant: "destructive",
//       });
//     }
//   };

//   // 4️⃣ DELETE HANDLER
//   const handleDelete = async () => {
//     if (!selectedPackage) return;

//     try {
//       await deletePackage(selectedPackage._id);
      
//       toast({
//         title: "Success",
//         description: "Package deleted successfully",
//       });

//       setIsDeleteDialogOpen(false);
//       setSelectedPackage(null);
//       fetchPackages(); // Refresh List
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Failed to delete package.",
//         variant: "destructive",
//       });
//     }
//   };

//   const getPackageTypeIcon = (type: PackageType) => {
//     switch (type) {
//       case "CAR_LISTING":
//         return <Car className="h-3.5 w-3.5" />;
//       case "FRANCHISE":
//         return <Building2 className="h-3.5 w-3.5" />;
//       case "ADS":
//         return <Megaphone className="h-3.5 w-3.5" />;
//     }
//   };

//   const getPackageTypeBadge = (type: PackageType) => {
//     const config = {
//       CAR_LISTING: { label: "Car Listing", className: "bg-blue-100 text-blue-700 hover:bg-blue-100" },
//       FRANCHISE: { label: "Franchise", className: "bg-purple-100 text-purple-700 hover:bg-purple-100" },
//       ADS: { label: "Ads", className: "bg-orange-100 text-orange-700 hover:bg-orange-100" },
//     };
//     const { label, className } = config[type];
//     return (
//       <Badge variant="secondary" className={`gap-1.5 ${className}`}>
//         {getPackageTypeIcon(type)}
//         {label}
//       </Badge>
//     );
//   };

//   const getRoleBadge = (role: CreatorRole) => {
//     return (
//       <Badge
//         variant="outline"
//         className={
//           role === "admin"
//             ? "border-emerald-200 bg-emerald-50 text-emerald-700"
//             : "border-sky-200 bg-sky-50 text-sky-700"
//         }
//       >
//         {role === "admin" ? "Admin" : "Franchise"}
//       </Badge>
//     );
//   };

//   const getStatusBadge = (isActive: boolean) => {
//     return (
//       <Badge
//         className={
//           isActive
//             ? "bg-green-100 text-green-700 hover:bg-green-100"
//             : "bg-gray-100 text-gray-500 hover:bg-gray-100"
//         }
//       >
//         {isActive ? "Active" : "Inactive"}
//       </Badge>
//     );
//   };

//   const getPackageDetails = (pkg: PackageData) => {
//     switch (pkg.packageType) {
//       case "CAR_LISTING":
//         return (
//           <div className="flex flex-col gap-1 text-sm text-muted-foreground">
//             <span className="flex items-center gap-1.5">
//               <Car className="h-3.5 w-3.5" />
//               {pkg.carListingLimit} listings
//             </span>
//             <span className="flex items-center gap-1.5">
//               <Calendar className="h-3.5 w-3.5" />
//               {pkg.validityDays} days
//             </span>
//           </div>
//         );
//       case "FRANCHISE":
//         return (
//           <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
//             <Percent className="h-3.5 w-3.5" />
//             {pkg.commissionPercent}% commission
//           </span>
//         );
//       case "ADS":
//         return (
//           <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
//             <LayoutGrid className="h-3.5 w-3.5" />
//             {pkg.adSlots} ad slots
//           </span>
//         );
//     }
//   };

//   const renderFormFields = () => {
//     return (
//       <div className="grid gap-4">
//         <div className="grid gap-2">
//           <Label htmlFor="name">Package Name *</Label>
//           <Input
//             id="name"
//             name="name"
//             value={formData.name}
//             onChange={handleInputChange}
//             placeholder="Enter package name"
//             className={formErrors.name ? "border-destructive" : ""}
//           />
//           {formErrors.name && (
//             <p className="text-sm text-destructive">{formErrors.name}</p>
//           )}
//         </div>

//         <div className="grid grid-cols-2 gap-4">
//           <div className="grid gap-2">
//             <Label htmlFor="price">Price ($) *</Label>
//             <Input
//               id="price"
//               name="price"
//               type="number"
//               value={formData.price}
//               onChange={handleInputChange}
//               placeholder="0.00"
//               className={formErrors.price ? "border-destructive" : ""}
//             />
//             {formErrors.price && (
//               <p className="text-sm text-destructive">{formErrors.price}</p>
//             )}
//           </div>

//           <div className="grid gap-2">
//             <Label>Package Type *</Label>
//             <Select
//               value={formData.packageType}
//               onValueChange={(value) => handlePackageTypeChange(value as PackageType)}
//             >
//               <SelectTrigger className={formErrors.packageType ? "border-destructive" : ""}>
//                 <SelectValue placeholder="Select type" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="CAR_LISTING">
//                   <span className="flex items-center gap-2">
//                     <Car className="h-4 w-4" />
//                     Car Listing
//                   </span>
//                 </SelectItem>
//                 <SelectItem value="FRANCHISE">
//                   <span className="flex items-center gap-2">
//                     <Building2 className="h-4 w-4" />
//                     Franchise
//                   </span>
//                 </SelectItem>
//                 <SelectItem value="ADS">
//                   <span className="flex items-center gap-2">
//                     <Megaphone className="h-4 w-4" />
//                     Ads
//                   </span>
//                 </SelectItem>
//               </SelectContent>
//             </Select>
//             {formErrors.packageType && (
//               <p className="text-sm text-destructive">{formErrors.packageType}</p>
//             )}
//           </div>
//         </div>

//         {formData.packageType === "CAR_LISTING" && (
//           <div className="grid grid-cols-2 gap-4">
//             <div className="grid gap-2">
//               <Label htmlFor="carListingLimit">Car Listing Limit</Label>
//               <Input
//                 id="carListingLimit"
//                 name="carListingLimit"
//                 type="number"
//                 value={formData.carListingLimit}
//                 onChange={handleInputChange}
//                 placeholder="e.g. 50"
//               />
//             </div>
//             <div className="grid gap-2">
//               <Label htmlFor="validityDays">Validity Days</Label>
//               <Input
//                 id="validityDays"
//                 name="validityDays"
//                 type="number"
//                 value={formData.validityDays}
//                 onChange={handleInputChange}
//                 placeholder="e.g. 30"
//               />
//             </div>
//           </div>
//         )}

//         {formData.packageType === "FRANCHISE" && (
//           <div className="grid gap-2">
//             <Label htmlFor="commissionPercent">Commission Percent (0-100) *</Label>
//             <Input
//               id="commissionPercent"
//               name="commissionPercent"
//               type="number"
//               value={formData.commissionPercent}
//               onChange={handleInputChange}
//               placeholder="e.g. 15"
//               className={formErrors.commissionPercent ? "border-destructive" : ""}
//             />
//             {formErrors.commissionPercent && (
//               <p className="text-sm text-destructive">{formErrors.commissionPercent}</p>
//             )}
//           </div>
//         )}

//         {formData.packageType === "ADS" && (
//           <div className="grid gap-2">
//             <Label htmlFor="adSlots">Number of Ad Slots</Label>
//             <Input
//               id="adSlots"
//               name="adSlots"
//               type="number"
//               value={formData.adSlots}
//               onChange={handleInputChange}
//               placeholder="e.g. 100"
//             />
//           </div>
//         )}

//         <div className="grid gap-2">
//           <Label htmlFor="description">Description</Label>
//           <Textarea
//             id="description"
//             name="description"
//             value={formData.description}
//             onChange={handleInputChange}
//             placeholder="Enter package description..."
//             rows={3}
//           />
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 lg:p-8">
//       <div className="mx-auto max-w-7xl space-y-6">
//         {/* Header */}
//         <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div className="space-y-1">
//             <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-slate-900 lg:text-3xl">
//               <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg">
//                 <Package className="h-5 w-5" />
//               </div>
//               Package Management
//             </h1>
//             <p className="text-muted-foreground">
//               Create, update and manage subscription packages
//             </p>
//           </div>
//           <Button onClick={openCreateModal} className="gap-2 shadow-md">
//             <Plus className="h-4 w-4" />
//             Create Package
//           </Button>
//         </div>

//         {/* Package Table */}
//         <div className="rounded-xl border bg-white shadow-sm">
//           {loading ? (
//             <div className="flex flex-col items-center justify-center py-16 text-center">
//               <p className="text-muted-foreground animate-pulse">Loading packages...</p>
//             </div>
//           ) : packages.length === 0 ? (
//             <div className="flex flex-col items-center justify-center py-16 text-center">
//               <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
//                 <Package className="h-8 w-8 text-slate-400" />
//               </div>
//               <h3 className="mb-2 text-lg font-semibold text-slate-900">No packages found</h3>
//               <p className="mb-4 max-w-sm text-sm text-muted-foreground">
//                 Get started by creating your first subscription package.
//               </p>
//               <Button onClick={openCreateModal} className="gap-2">
//                 <Plus className="h-4 w-4" />
//                 Create Package
//               </Button>
//             </div>
//           ) : (
//             <Table>
//               <TableHeader>
//                 <TableRow className="bg-slate-50/50 hover:bg-slate-50/50">
//                   <TableHead className="font-semibold">Package Name</TableHead>
//                   <TableHead className="font-semibold">Type</TableHead>
//                   <TableHead className="font-semibold">Price</TableHead>
//                   <TableHead className="font-semibold">Details</TableHead>
//                   <TableHead className="font-semibold">Created By</TableHead>
//                   <TableHead className="font-semibold">Status</TableHead>
                 
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {packages.map((pkg) => (
//                   <TableRow key={pkg._id} className="group">
//                     <TableCell>
//                       <div className="flex flex-col">
//                         <span className="font-medium text-slate-900">{pkg.name}</span>
//                         {pkg.description && (
//                           <span className="line-clamp-1 text-sm text-muted-foreground">
//                             {pkg.description}
//                           </span>
//                         )}
//                       </div>
//                     </TableCell>
//                     <TableCell>{getPackageTypeBadge(pkg.packageType)}</TableCell>
//                     <TableCell>
//                       <span className="flex items-center gap-1 font-semibold text-slate-900">
//                         <DollarSign className="h-4 w-4 text-muted-foreground" />
//                         {pkg.price.toLocaleString()}
//                       </span>
//                     </TableCell>
//                     <TableCell>{getPackageDetails(pkg)}</TableCell>
//                     <TableCell>{getRoleBadge(pkg.creatorRole)}</TableCell>
//                     <TableCell>{getStatusBadge(pkg.isActive)}</TableCell>
//                     <TableCell>
//                       <div className="flex items-center justify-end gap-1">
//                         <Button
//                           variant="ghost"
//                           size="icon"
//                           onClick={() => openViewModal(pkg)}
//                           className="h-8 w-8 text-slate-500 hover:text-slate-900"
//                         >
//                           <Eye className="h-4 w-4" />
//                         </Button>
//                         <Button
//                           variant="ghost"
//                           size="icon"
//                           onClick={() => openEditModal(pkg)}
//                           className="h-8 w-8 text-slate-500 hover:text-blue-600"
//                         >
//                           <Pencil className="h-4 w-4" />
//                         </Button>
//                         <Button
//                           variant="ghost"
//                           size="icon"
//                           onClick={() => openDeleteDialog(pkg)}
//                           className="h-8 w-8 text-slate-500 hover:text-red-600"
//                         >
//                           <Trash2 className="h-4 w-4" />
//                         </Button>
//                       </div>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           )}
//         </div>

//         {/* Create Modal */}
//         <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
//           <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
//             <DialogHeader>
//               <DialogTitle className="flex items-center gap-2">
//                 <Plus className="h-5 w-5 text-primary" />
//                 Create New Package
//               </DialogTitle>
//               <DialogDescription>
//                 Fill in the details to create a new subscription package.
//               </DialogDescription>
//             </DialogHeader>
//             {renderFormFields()}
//             <DialogFooter className="gap-2 sm:gap-0">
//               <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
//                 Cancel
//               </Button>
//               <Button onClick={handleCreate}>Create Package</Button>
//             </DialogFooter>
//           </DialogContent>
//         </Dialog>

//         {/* Edit Modal */}
//         <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
//           <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
//             <DialogHeader>
//               <DialogTitle className="flex items-center gap-2">
//                 <Pencil className="h-5 w-5 text-primary" />
//                 Edit Package
//               </DialogTitle>
//               <DialogDescription>
//                 Update the package details below.
//               </DialogDescription>
//             </DialogHeader>
//             {renderFormFields()}
//             <DialogFooter className="gap-2 sm:gap-0">
//               <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
//                 Cancel
//               </Button>
//               <Button onClick={handleEdit}>Save Changes</Button>
//             </DialogFooter>
//           </DialogContent>
//         </Dialog>

//         {/* View Modal */}
//         <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
//           <DialogContent className="sm:max-w-lg">
//             <DialogHeader>
//               <DialogTitle className="flex items-center gap-2">
//                 <FileText className="h-5 w-5 text-primary" />
//                 Package Details
//               </DialogTitle>
//             </DialogHeader>
//             {selectedPackage && (
//               <div className="space-y-4">
//                 <div className="flex items-center justify-between">
//                   <h3 className="text-xl font-semibold">{selectedPackage.name}</h3>
//                   {getStatusBadge(selectedPackage.isActive)}
//                 </div>
                
//                 <div className="flex flex-wrap gap-2">
//                   {getPackageTypeBadge(selectedPackage.packageType)}
//                   {getRoleBadge(selectedPackage.creatorRole)}
//                 </div>

//                 <div className="grid gap-3 rounded-lg bg-slate-50 p-4">
//                   <div className="flex items-center justify-between">
//                     <span className="text-muted-foreground">Price</span>
//                     <span className="font-semibold">${selectedPackage.price.toLocaleString()}</span>
//                   </div>
                  
//                   {selectedPackage.packageType === "CAR_LISTING" && (
//                     <>
//                       <div className="flex items-center justify-between">
//                         <span className="text-muted-foreground">Car Listing Limit</span>
//                         <span className="font-medium">{selectedPackage.carListingLimit}</span>
//                       </div>
//                       <div className="flex items-center justify-between">
//                         <span className="text-muted-foreground">Validity Days</span>
//                         <span className="font-medium">{selectedPackage.validityDays}</span>
//                       </div>
//                     </>
//                   )}
                  
//                   {selectedPackage.packageType === "FRANCHISE" && (
//                     <div className="flex items-center justify-between">
//                       <span className="text-muted-foreground">Commission</span>
//                       <span className="font-medium">{selectedPackage.commissionPercent}%</span>
//                     </div>
//                   )}
                  
//                   {selectedPackage.packageType === "ADS" && (
//                     <div className="flex items-center justify-between">
//                       <span className="text-muted-foreground">Ad Slots</span>
//                       <span className="font-medium">{selectedPackage.adSlots}</span>
//                     </div>
//                   )}
                  
//                   <div className="flex items-center justify-between">
//                     <span className="text-muted-foreground">Created</span>
//                     <span className="font-medium">{new Date(selectedPackage.createdAt).toLocaleDateString()}</span>
//                   </div>
//                 </div>

//                 {selectedPackage.description && (
//                   <div className="space-y-1">
//                     <Label className="text-muted-foreground">Description</Label>
//                     <p className="text-sm">{selectedPackage.description}</p>
//                   </div>
//                 )}
//               </div>
//             )}
//             <DialogFooter>
//               <Button variant="outline" onClick={() => setIsViewModalOpen(false)}>
//                 Close
//               </Button>
//             </DialogFooter>
//           </DialogContent>
//         </Dialog>

//         {/* Delete Confirmation Dialog */}
//         <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
//           <AlertDialogContent>
//             <AlertDialogHeader>
//               <AlertDialogTitle>Delete Package</AlertDialogTitle>
//               <AlertDialogDescription>
//                 Are you sure you want to delete "{selectedPackage?.name}"? This action cannot be undone.
//               </AlertDialogDescription>
//             </AlertDialogHeader>
//             <AlertDialogFooter>
//               <AlertDialogCancel>Cancel</AlertDialogCancel>
//               <AlertDialogAction
//                 onClick={handleDelete}
//                 className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
//               >
//                 Delete
//               </AlertDialogAction>
//             </AlertDialogFooter>
//           </AlertDialogContent>
//         </AlertDialog>
//       </div>
//     </div>
//   );
// };

// export default PackageManagement;



import { useState, useEffect, useCallback } from "react";
import {
  Eye,
  Pencil,
  Trash2,
  Plus,
  Package,
  Car,
  Building2,
  Megaphone,
  Calendar,
  Percent,
  LayoutGrid,
  FileText,
  Wallet,
} from "lucide-react";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

// Import API Services
import {
  getAllPackages,
  createPackage,
  updatePackage,
  deletePackage,
} from "../../services/adminService"; // Adjust path as needed

type PackageType = "CAR_LISTING" | "FRANCHISE" | "ADS" | "DEALER_WALLET";
type CreatorRole = "admin" | "franchise";
type Category = "franchise" | "dealer";

interface PackageData {
  _id: string;
  name: string;
  price: number;
  packageType: PackageType;
  carListingLimit?: number;
  validityDays?: number;
  commissionPercent?: number;
  adSlots?: number;
  walletCredit?: number;
  description?: string;
  isActive: boolean;
  creatorRole: CreatorRole;
  createdAt: string;
}

interface PackageFormData {
  name: string;
  price: string;
  packageType: PackageType | "";
  carListingLimit: string;
  validityDays: string;
  commissionPercent: string;
  adSlots: string;
  walletCredit: string;
  description: string;
}

const initialFormData: PackageFormData = {
  name: "",
  price: "",
  packageType: "",
  carListingLimit: "",
  validityDays: "",
  commissionPercent: "",
  adSlots: "",
  walletCredit: "",
  description: "",
};

const PackageManagement = () => {
  // 🔥 Tab: franchise packages ya dealer packages
  const [category, setCategory] = useState<Category>("franchise");
  const isDealer = category === "dealer";

  const [packages, setPackages] = useState<PackageData[]>([]);
  const [loading, setLoading] = useState(true);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<PackageData | null>(null);
  const [formData, setFormData] = useState<PackageFormData>(initialFormData);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // 1️⃣ FETCH DATA (category change hone par dobara fetch)
  const fetchPackages = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getAllPackages(category);
      setPackages(response.data || response || []);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch packages.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [category]);

  useEffect(() => {
    fetchPackages();
  }, [fetchPackages]);

const validateForm = (): boolean => {
  const errors: Record<string, string> = {};
  const price = parseFloat(formData.price);

  if (!formData.name.trim()) {
    errors.name = "Name is required";
  }

  if (isDealer) {
    if (isNaN(price) || price <= 0) {
      errors.price = "Price must be greater than 0";
    }
  } else {
    if (!formData.packageType) {
      errors.packageType = "Package type is required";
    }
    if (!formData.price || price < 0) {
      errors.price = "Valid price is required";
    }
    if (formData.packageType === "FRANCHISE") {
      const commission = parseFloat(formData.commissionPercent);
      if (isNaN(commission) || commission < 0 || commission > 100) {
        errors.commissionPercent = "Commission must be between 0 and 100";
      }
    }
  }

  setFormErrors(errors);
  return Object.keys(errors).length === 0;
};

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handlePackageTypeChange = (value: PackageType) => {
    setFormData((prev) => ({
      ...prev,
      packageType: value,
      carListingLimit: "",
      validityDays: "",
      commissionPercent: "",
      adSlots: "",
      walletCredit: "",
    }));
    if (formErrors.packageType) {
      setFormErrors((prev) => ({ ...prev, packageType: "" }));
    }
  };

  const openCreateModal = () => {
    setFormData({
      ...initialFormData,
      packageType: isDealer ? "DEALER_WALLET" : "",
    });
    setFormErrors({});
    setIsCreateModalOpen(true);
  };

  const openViewModal = (pkg: PackageData) => {
    setSelectedPackage(pkg);
    setIsViewModalOpen(true);
  };

  const openEditModal = (pkg: PackageData) => {
    setSelectedPackage(pkg);
    setFormData({
      name: pkg.name,
      price: pkg.price.toString(),
      packageType: pkg.packageType,
      carListingLimit: pkg.carListingLimit?.toString() || "",
      validityDays: pkg.validityDays?.toString() || "",
      commissionPercent: pkg.commissionPercent?.toString() || "",
      adSlots: pkg.adSlots?.toString() || "",
      walletCredit: pkg.walletCredit?.toString() || "",
      description: pkg.description || "",
    });
    setFormErrors({});
    setIsEditModalOpen(true);
  };

  const openDeleteDialog = (pkg: PackageData) => {
    setSelectedPackage(pkg);
    setIsDeleteDialogOpen(true);
  };

  const buildPayload = () => {
    const price = parseFloat(formData.price);
    return {
      name: formData.name,
      price,
      packageType: (isDealer ? "DEALER_WALLET" : formData.packageType) as PackageType,
      carListingLimit: formData.carListingLimit ? parseInt(formData.carListingLimit) : undefined,
      validityDays: formData.validityDays ? parseInt(formData.validityDays) : undefined,
      commissionPercent: formData.commissionPercent ? parseFloat(formData.commissionPercent) : undefined,
      adSlots: formData.adSlots ? parseInt(formData.adSlots) : undefined,
    
    };
  };

  // 2️⃣ CREATE HANDLER
  const handleCreate = async () => {
    if (!validateForm()) return;

    try {
      await createPackage(buildPayload());

      toast({
        title: "Success",
        description: "Package created successfully",
      });

      setIsCreateModalOpen(false);
      setFormData(initialFormData);
      fetchPackages();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.response?.data?.message || "Failed to create package.",
        variant: "destructive",
      });
    }
  };

  // 3️⃣ UPDATE HANDLER
  const handleEdit = async () => {
    if (!validateForm() || !selectedPackage) return;

    try {
      await updatePackage(selectedPackage._id, buildPayload());

      toast({
        title: "Success",
        description: "Package updated successfully",
      });

      setIsEditModalOpen(false);
      setSelectedPackage(null);
      fetchPackages();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.response?.data?.message || "Failed to update package.",
        variant: "destructive",
      });
    }
  };

  // 4️⃣ DELETE HANDLER
  const handleDelete = async () => {
    if (!selectedPackage) return;

    try {
      await deletePackage(selectedPackage._id);

      toast({
        title: "Success",
        description: "Package deleted successfully",
      });

      setIsDeleteDialogOpen(false);
      setSelectedPackage(null);
      fetchPackages();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete package.",
        variant: "destructive",
      });
    }
  };

  const currencyOf = (type: PackageType) => (type === "DEALER_WALLET" ? "₹" : "$");

  const getPackageTypeIcon = (type: PackageType) => {
    switch (type) {
      case "CAR_LISTING":
        return <Car className="h-3.5 w-3.5" />;
      case "FRANCHISE":
        return <Building2 className="h-3.5 w-3.5" />;
      case "ADS":
        return <Megaphone className="h-3.5 w-3.5" />;
      case "DEALER_WALLET":
        return <Wallet className="h-3.5 w-3.5" />;
    }
  };

  const getPackageTypeBadge = (type: PackageType) => {
    const config = {
      CAR_LISTING: { label: "Car Listing", className: "bg-blue-100 text-blue-700 hover:bg-blue-100" },
      FRANCHISE: { label: "Franchise", className: "bg-purple-100 text-purple-700 hover:bg-purple-100" },
      ADS: { label: "Ads", className: "bg-orange-100 text-orange-700 hover:bg-orange-100" },
      DEALER_WALLET: { label: "Dealer Wallet", className: "bg-amber-100 text-amber-700 hover:bg-amber-100" },
    };
    const { label, className } = config[type];
    return (
      <Badge variant="secondary" className={`gap-1.5 ${className}`}>
        {getPackageTypeIcon(type)}
        {label}
      </Badge>
    );
  };

  const getRoleBadge = (role: CreatorRole) => {
    return (
      <Badge
        variant="outline"
        className={
          role === "admin"
            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
            : "border-sky-200 bg-sky-50 text-sky-700"
        }
      >
        {role === "admin" ? "Admin" : "Franchise"}
      </Badge>
    );
  };

  const getStatusBadge = (isActive: boolean) => {
    return (
      <Badge
        className={
          isActive
            ? "bg-green-100 text-green-700 hover:bg-green-100"
            : "bg-gray-100 text-gray-500 hover:bg-gray-100"
        }
      >
        {isActive ? "Active" : "Inactive"}
      </Badge>
    );
  };

  const getPackageDetails = (pkg: PackageData) => {
    switch (pkg.packageType) {
      case "CAR_LISTING":
        return (
          <div className="flex flex-col gap-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Car className="h-3.5 w-3.5" />
              {pkg.carListingLimit} listings
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {pkg.validityDays} days
            </span>
          </div>
        );
      case "FRANCHISE":
        return (
          <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Percent className="h-3.5 w-3.5" />
            {pkg.commissionPercent}% commission
          </span>
        );
      case "ADS":
        return (
          <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <LayoutGrid className="h-3.5 w-3.5" />
            {pkg.adSlots} ad slots
          </span>
        );
      case "DEALER_WALLET": {
        const credit = pkg.walletCredit || 0;
        const bonus = credit - pkg.price;
        return (
          <div className="flex flex-col gap-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Wallet className="h-3.5 w-3.5" />
              ₹{credit.toLocaleString()} wallet credit
            </span>
            {bonus > 0 && (
              <span className="text-xs font-medium text-green-600">
                +₹{bonus.toLocaleString()} bonus
              </span>
            )}
          </div>
        );
      }
    }
  };

  const renderFormFields = () => {
    return (
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="name">Package Name *</Label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder={isDealer ? "e.g. Silver, Silver Premium" : "Enter package name"}
            className={formErrors.name ? "border-destructive" : ""}
          />
          {formErrors.name && (
            <p className="text-sm text-destructive">{formErrors.name}</p>
          )}
        </div>

        <div className={isDealer ? "grid gap-4" : "grid grid-cols-2 gap-4"}>
          <div className="grid gap-2">
            <Label htmlFor="price">
              {isDealer ? "Price" : "Price ($) *"}
            </Label>
            <Input
              id="price"
              name="price"
              type="number"
              value={formData.price}
              onChange={handleInputChange}
              placeholder={isDealer ? "e.g. 3000" : "0.00"}
              className={formErrors.price ? "border-destructive" : ""}
            />
            {formErrors.price && (
              <p className="text-sm text-destructive">{formErrors.price}</p>
            )}
          </div>

          {/* Dealer tab me type fixed hai (DEALER_WALLET), dropdown sirf franchise tab me */}
          {!isDealer && (
            <div className="grid gap-2">
              <Label>Package Type *</Label>
              <Select
                value={formData.packageType}
                onValueChange={(value) => handlePackageTypeChange(value as PackageType)}
              >
                <SelectTrigger className={formErrors.packageType ? "border-destructive" : ""}>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CAR_LISTING">
                    <span className="flex items-center gap-2">
                      <Car className="h-4 w-4" />
                      Car Listing
                    </span>
                  </SelectItem>
                  <SelectItem value="FRANCHISE">
                    <span className="flex items-center gap-2">
                      <Building2 className="h-4 w-4" />
                      Franchise
                    </span>
                  </SelectItem>
                  <SelectItem value="ADS">
                    <span className="flex items-center gap-2">
                      <Megaphone className="h-4 w-4" />
                      Ads
                    </span>
                  </SelectItem>
                </SelectContent>
              </Select>
              {formErrors.packageType && (
                <p className="text-sm text-destructive">{formErrors.packageType}</p>
              )}
            </div>
          )}
        </div>

    

        {formData.packageType === "CAR_LISTING" && (
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="carListingLimit">Car Listing Limit</Label>
              <Input
                id="carListingLimit"
                name="carListingLimit"
                type="number"
                value={formData.carListingLimit}
                onChange={handleInputChange}
                placeholder="e.g. 50"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="validityDays">Validity Days</Label>
              <Input
                id="validityDays"
                name="validityDays"
                type="number"
                value={formData.validityDays}
                onChange={handleInputChange}
                placeholder="e.g. 30"
              />
            </div>
          </div>
        )}

        {formData.packageType === "FRANCHISE" && (
          <div className="grid gap-2">
            <Label htmlFor="commissionPercent">Commission Percent (0-100) *</Label>
            <Input
              id="commissionPercent"
              name="commissionPercent"
              type="number"
              value={formData.commissionPercent}
              onChange={handleInputChange}
              placeholder="e.g. 15"
              className={formErrors.commissionPercent ? "border-destructive" : ""}
            />
            {formErrors.commissionPercent && (
              <p className="text-sm text-destructive">{formErrors.commissionPercent}</p>
            )}
          </div>
        )}

        {formData.packageType === "ADS" && (
          <div className="grid gap-2">
            <Label htmlFor="adSlots">Number of Ad Slots</Label>
            <Input
              id="adSlots"
              name="adSlots"
              type="number"
              value={formData.adSlots}
              onChange={handleInputChange}
              placeholder="e.g. 100"
            />
          </div>
        )}

        <div className="grid gap-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Enter package description..."
            rows={3}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-slate-900 lg:text-3xl">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg">
                {isDealer ? <Wallet className="h-5 w-5" /> : <Package className="h-5 w-5" />}
              </div>
              Package Management
            </h1>
            <p className="text-muted-foreground">
              {isDealer
                ? "Dealers sirf in packages ko purchase karke wallet recharge kar sakte hain"
                : "Create, update and manage subscription packages"}
            </p>
          </div>
          <Button onClick={openCreateModal} className="gap-2 shadow-md">
            <Plus className="h-4 w-4" />
            {isDealer ? "Create Dealer Package" : "Create Package"}
          </Button>
        </div>

        {/* 🔥 Category Tabs */}
        <div className="inline-flex rounded-lg border bg-white p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setCategory("franchise")}
            className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition ${
              !isDealer
                ? "bg-slate-900 text-white shadow"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Building2 className="h-4 w-4" />
            Franchise Packages
          </button>
          <button
            type="button"
            onClick={() => setCategory("dealer")}
            className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition ${
              isDealer
                ? "bg-slate-900 text-white shadow"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Wallet className="h-4 w-4" />
            Dealer Packages
          </button>
        </div>

        {/* Package Table */}
        <div className="rounded-xl border bg-white shadow-sm">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <p className="animate-pulse text-muted-foreground">Loading packages...</p>
            </div>
          ) : packages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
                <Package className="h-8 w-8 text-slate-400" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">No packages found</h3>
              <p className="mb-4 max-w-sm text-sm text-muted-foreground">
                Get started by creating your first package.
              </p>
              <Button onClick={openCreateModal} className="gap-2">
                <Plus className="h-4 w-4" />
                Create Package
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50/50 hover:bg-slate-50/50">
                  <TableHead className="font-semibold">Package Name</TableHead>
                  <TableHead className="font-semibold">Type</TableHead>
                  <TableHead className="font-semibold">Price</TableHead>
                  <TableHead className="font-semibold">Details</TableHead>
                  <TableHead className="font-semibold">Created By</TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="text-right font-semibold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {packages.map((pkg) => (
                  <TableRow key={pkg._id} className="group">
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-slate-900">{pkg.name}</span>
                        {pkg.description && (
                          <span className="line-clamp-1 text-sm text-muted-foreground">
                            {pkg.description}
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>{getPackageTypeBadge(pkg.packageType)}</TableCell>
                    <TableCell>
                      <span className="font-semibold text-slate-900">
                        {currencyOf(pkg.packageType)}
                        {pkg.price.toLocaleString()}
                      </span>
                    </TableCell>
                    <TableCell>{getPackageDetails(pkg)}</TableCell>
                    <TableCell>{getRoleBadge(pkg.creatorRole)}</TableCell>
                    <TableCell>{getStatusBadge(pkg.isActive)}</TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openViewModal(pkg)}
                          className="h-8 w-8 text-slate-500 hover:text-slate-900"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEditModal(pkg)}
                          className="h-8 w-8 text-slate-500 hover:text-blue-600"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openDeleteDialog(pkg)}
                          className="h-8 w-8 text-slate-500 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>

        {/* Create Modal */}
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-primary" />
                {isDealer ? "Create Dealer Package" : "Create New Package"}
              </DialogTitle>
              <DialogDescription>
                {isDealer
                  ? "Dealer wallet recharge ke liye package banayein."
                  : "Fill in the details to create a new subscription package."}
              </DialogDescription>
            </DialogHeader>
            {renderFormFields()}
            <DialogFooter className="gap-2 sm:gap-0">
              <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreate}>Create Package</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Modal */}
        <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Pencil className="h-5 w-5 text-primary" />
                Edit Package
              </DialogTitle>
              <DialogDescription>
                Update the package details below.
              </DialogDescription>
            </DialogHeader>
            {renderFormFields()}
            <DialogFooter className="gap-2 sm:gap-0">
              <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleEdit}>Save Changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* View Modal */}
        <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Package Details
              </DialogTitle>
            </DialogHeader>
            {selectedPackage && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">{selectedPackage.name}</h3>
                  {getStatusBadge(selectedPackage.isActive)}
                </div>

                <div className="flex flex-wrap gap-2">
                  {getPackageTypeBadge(selectedPackage.packageType)}
                  {getRoleBadge(selectedPackage.creatorRole)}
                </div>

                <div className="grid gap-3 rounded-lg bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Price</span>
                    <span className="font-semibold">
                      {currencyOf(selectedPackage.packageType)}
                      {selectedPackage.price.toLocaleString()}
                    </span>
                  </div>

                  {selectedPackage.packageType === "DEALER_WALLET" && (
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Wallet Credit</span>
                      <span className="font-medium">
                        ₹{(selectedPackage.walletCredit || 0).toLocaleString()}
                      </span>
                    </div>
                  )}

                  {selectedPackage.packageType === "CAR_LISTING" && (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Car Listing Limit</span>
                        <span className="font-medium">{selectedPackage.carListingLimit}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Validity Days</span>
                        <span className="font-medium">{selectedPackage.validityDays}</span>
                      </div>
                    </>
                  )}

                  {selectedPackage.packageType === "FRANCHISE" && (
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Commission</span>
                      <span className="font-medium">{selectedPackage.commissionPercent}%</span>
                    </div>
                  )}

                  {selectedPackage.packageType === "ADS" && (
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Ad Slots</span>
                      <span className="font-medium">{selectedPackage.adSlots}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Created</span>
                    <span className="font-medium">
                      {new Date(selectedPackage.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {selectedPackage.description && (
                  <div className="space-y-1">
                    <Label className="text-muted-foreground">Description</Label>
                    <p className="text-sm">{selectedPackage.description}</p>
                  </div>
                )}
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsViewModalOpen(false)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Package</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete "{selectedPackage?.name}"?
                {selectedPackage?.packageType === "DEALER_WALLET"
                  ? " Ye package dealers ko dikhna band ho jayega."
                  : ""}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
};

export default PackageManagement;