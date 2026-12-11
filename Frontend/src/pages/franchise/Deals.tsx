
import React, { useState, useEffect, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Eye, Loader2, MapPin, Fuel, Cog, Gauge, Calendar, IndianRupee, 
  MessageSquareText, Pencil, Trash2, Phone, User, CarFront, CheckCircle2, XCircle
} from "lucide-react";

// Service Import
import {
  getMyFranchiseListings,
  editFranchiseListing,
  getCarInquiries,
} from "@/services/franchiseService";

const DealTracking = () => {
  const { toast } = useToast();

  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCar, setSelectedCar] = useState<any | null>(null);

  // Modal States
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [inquiriesOpen, setInquiriesOpen] = useState(false);

  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    make: "", model: "", variant: "", year: 0, kmDriven: 0, expectedPrice: 0
  });
  const [carInquiries, setCarInquiries] = useState<any[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);

const [searchText, setSearchText] = useState("");
const [filterMake, setFilterMake] = useState("");
const [filterYear, setFilterYear] = useState("");
const [filterFuel, setFilterFuel] = useState("");
const [filterTransmission, setFilterTransmission] = useState("");






const statusConfig: any = {
  live: {
    text: "Live",
    color: "bg-green-500/20 border-green-500/50 text-green-700",
    dot: "bg-green-600 animate-pulse"
  },
  pending: {
    text: "Pending",
    color: "bg-yellow-500/20 border-yellow-500/50 text-yellow-700",
    dot: "bg-yellow-600"
  },
  rejected: {
    text: "Rejected",
    color: "bg-red-500/20 border-red-500/50 text-red-700",
    dot: "bg-red-600"
  },
  sold: {
    text: "Sold",
    color: "bg-gray-500/20 border-gray-500/50 text-gray-700",
    dot: "bg-gray-600"
  }
};
  // 1. Fetch Data Logic
  const fetchMyDeals = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getMyFranchiseListings();
      const carArray = response?.data || response || [];
      if (Array.isArray(carArray)) {
        setListings(carArray);
      } else if (response?.data?.data && Array.isArray(response.data.data)) {
        setListings(response.data.data);
      }
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMyDeals();
  }, [fetchMyDeals]);

  // 2. Formatters
  const formatPrice = (price?: number) => {
    return new Intl.NumberFormat("en-IN").format(price || 0);
  };

  const isInsuranceExpired = (expiry?: string) => {
    return expiry && new Date(expiry) < new Date();
  };

  // ✅ SMART FIELD COMPONENT (Exactly as your snippet)
  const Field = ({ label, value }: any) => {
    let displayValue = "N/A";
    if (value !== null && value !== undefined && value !== "") {
      if (typeof value === "object") {
        displayValue = value?.name || JSON.stringify(value);
      } else {
        displayValue = value;
      }
    }
    return (
      <div className="flex justify-between items-center py-2.5 px-3 text-sm rounded-lg transition-all duration-200 hover:bg-slate-100 border-b last:border-b-0">
        <span className="text-muted-foreground tracking-wide">{label}</span>
        <span className="font-semibold text-foreground text-right uppercase">{displayValue}</span>
      </div>
    );
  };

  // 3. Handlers
  const handleEditSubmit = async () => {
    if (!selectedCar) return;
    setEditing(true);
    try {
      const res = await editFranchiseListing(selectedCar._id, editForm);
      if (res.success) {
        toast({ title: "Updated successfully" });
        setEditOpen(false);
        fetchMyDeals();
      }
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally { setEditing(false); }
  };

  const handleInquiries = async (car: any) => {
    setSelectedCar(car);
    setInquiriesOpen(true);
    setInquiriesLoading(true);
    try {
      const res = await getCarInquiries(car._id);
      if (res.success) {
        setCarInquiries(res.inquiries || res.data || []);
      }
    } catch (error: any) {
      toast({ title: "Error", description: "Failed to fetch inquiries" });
    } finally { setInquiriesLoading(false); }
  };



const uniqueMakes = [...new Set(listings.map((c) => c.make).filter(Boolean))];
const uniqueYears = [...new Set(listings.map((c) => c.year).filter(Boolean))];

const filteredListings = listings.filter((car) => {
  const search = searchText.toLowerCase();

  const matchesSearch =
    !search ||
    car.model?.toLowerCase().includes(search) ||
    car.registrationNumber?.toLowerCase().includes(search);

  const matchesMake = !filterMake || car.make === filterMake;
  const matchesYear = !filterYear || car.year === Number(filterYear);
  const matchesFuel = !filterFuel || car.fuelType === filterFuel;
  const matchesTransmission =
    !filterTransmission || car.transmission === filterTransmission;

  return (
    matchesSearch &&
    matchesMake &&
    matchesYear &&
    matchesFuel &&
    matchesTransmission
  );
});



  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6 bg-slate-50/50 min-h-screen">
      
      {/* Header Section */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#1a1f2c]">
              My Car Listings
            </h1>
          <p className="text-slate-500 font-medium mt-2">Manage your franchise car inventory</p>
        </div>
        <div className="bg-white border-2 border-slate-100 px-6 py-2 rounded-2xl shadow-sm text-center">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] mb-1">Listings</p>
          <p className="text-2xl font-black text-primary leading-none">{listings.length}</p>
        </div>
      </div>

<div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">

  <div className="flex flex-wrap items-center gap-3">

    {/* SEARCH */}
    <div className="relative flex-[2] min-w-[220px]">
      <input
        type="text"
        placeholder="Search model / reg no..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="w-full pl-4 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/40"
      />
    </div>

    {/* MAKE */}
    <select
      value={filterMake}
      onChange={(e) => setFilterMake(e.target.value)}
      className="flex-1 min-w-[140px] px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:ring-2 focus:ring-primary/40"
    >
      <option value="">All Makes</option>
      {uniqueMakes.map((m) => (
        <option key={m}>{m}</option>
      ))}
    </select>

    {/* YEAR */}
    <select
      value={filterYear}
      onChange={(e) => setFilterYear(e.target.value)}
      className="flex-1 min-w-[120px] px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:ring-2 focus:ring-primary/40"
    >
      <option value="">All Years</option>
      {uniqueYears.map((y) => (
        <option key={y}>{y}</option>
      ))}
    </select>

    {/* FUEL */}
    <select
      value={filterFuel}
      onChange={(e) => setFilterFuel(e.target.value)}
      className="flex-1 min-w-[130px] px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:ring-2 focus:ring-primary/40"
    >
      <option value="">Fuel</option>
      <option>Petrol</option>
      <option>Diesel</option>
      <option>CNG</option>
      <option>Electric</option>
    </select>

    {/* TRANSMISSION */}
    <select
      value={filterTransmission}
      onChange={(e) => setFilterTransmission(e.target.value)}
      className="flex-1 min-w-[150px] px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:ring-2 focus:ring-primary/40"
    >
      <option value="">Transmission</option>
      <option>Manual</option>
      <option>Automatic</option>
    </select>

    {/* CLEAR */}
    <button
      onClick={() => {
        setSearchText("");
        setFilterMake("");
        setFilterYear("");
        setFilterFuel("");
        setFilterTransmission("");
      }}
      className="px-4 py-2.5 text-sm font-medium border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-100 transition"
    >
      Clear
    </button>
  </div>

</div>


      {loading ? (
        <div className="flex flex-col items-center justify-center py-40 gap-4">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Searching Records...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
         {filteredListings.map((car) => (
            <Card key={car._id} className="border-none rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-500">
              <div className="relative h-60 overflow-hidden">
                <img
                  src={car.images?.[0] || "https://placehold.co/600x400?text=No+Image"}
                  alt={car.model}
                  className="w-full h-full object-cover"
                />
               <div
  className={`absolute top-4 left-4 backdrop-blur-md border px-3 py-1 rounded-full flex items-center gap-1.5 text-xs font-bold 
  ${statusConfig[car.status]?.color || "bg-gray-200 text-gray-700"}`}
>
  <div className={`w-1.5 h-1.5 rounded-full ${statusConfig[car.status]?.dot}`} />
  {statusConfig[car.status]?.text || car.status}
</div>
                <div className="absolute top-4 right-4 bg-white/90 shadow-sm text-slate-800 px-4 py-1.5 rounded-full text-xs font-black uppercase">
                   {car.inspectionStatus === "completed" ? "Completed" : "Active"}
                </div>
              </div>

              <CardContent className="p-6">
                <div className="mb-6">
                  <h2 className="text-2xl font-extrabold text-slate-900 leading-tight">{car.brand?.name} {car.model?.name}</h2>
                  <p className="text-2xl font-extrabold text-slate-900 leading-tight">{car.variant}</p>
                  <div className="text-2xl font-black text-[#0052cc] mt-3">₹{formatPrice(car.expectedPrice)}</div>
                </div>

                <div className="space-y-4 pt-2 border-t border-slate-50">
                   <div className="flex items-center gap-2.5 text-slate-500 text-sm font-medium uppercase tracking-tight">
                      <MapPin className="w-4 h-4 text-slate-300" /> {car.registrationState} - {car.registrationCity}
                   </div>
                   <div className="flex items-center gap-8 font-medium uppercase text-xs">
                      <div className="flex items-center gap-2.5 text-slate-500">
                        <Fuel className="w-4 h-4 text-slate-300" /> {car.fuelType}
                      </div>
                      <div className="flex items-center gap-2.5 text-slate-500">
                        <Cog className="w-4 h-4 text-slate-300" /> {car.transmission}
                      </div>
                   </div>
                   <div className="flex items-center gap-2.5 text-slate-500 text-xs font-medium uppercase">
                      <Calendar className="w-4 h-4 text-slate-300" /> {car.year}
                      <span className="text-slate-200">|</span>
                      <Gauge className="w-4 h-4 text-slate-300" /> {car.kmDriven?.toLocaleString()} km
                   </div>
                </div>

             <div className="mt-8">
  <Button
    variant="outline"
    className="w-full h-12 border-slate-200 text-slate-800 hover:bg-slate-100 
    font-black rounded-xl uppercase tracking-widest text-[11px] shadow-sm flex items-center justify-center"
    onClick={() => {
      setSelectedCar(car);
      setDetailsOpen(true);
    }}
  >
    <Eye className="w-4 h-4 mr-2" />
    View Details
  </Button>
</div>
                
                <Button className="w-full mt-3 bg-teal-600 hover:bg-teal-700 text-white font-black rounded-xl uppercase tracking-widest text-[11px] py-6 shadow-lg shadow-teal-50" onClick={() => handleInquiries(car)}>
                  <MessageSquareText className="w-4 h-4 mr-2" /> View Inquiries
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* --- MODALS --- */}

      {/* ✅ 1. VIEW DETAILS MODAL (Exactly like ListingVerificationDetailsDialog) */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-6 rounded-[2.5rem]">
          <DialogHeader>
            <DialogTitle className="text-xl font-black uppercase flex items-center gap-2">
              <CarFront className="w-5 h-5 text-primary"/>
              {selectedCar?.brand?.name} {selectedCar?.model?.name} {selectedCar?.variant}
            </DialogTitle>
          </DialogHeader>

          {selectedCar && (
            <div className="space-y-6 mt-4">
              {/* Image */}
              {selectedCar.images?.length > 0 && (
                <img
                  src={selectedCar.images[0]}
                  alt="car"
                  className="rounded-2xl w-full h-52 object-cover shadow-sm border"
                />
              )}

              {/* Seller Info */}
              {/* <div className="p-4 bg-slate-50 rounded-2xl border shadow-sm">
                <h4 className="font-bold mb-3 text-primary border-b pb-1 uppercase text-xs tracking-widest">Seller Info</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                  <Field label="Name" value={selectedCar.sellerName}/>
                  <Field label="Mobile" value={selectedCar.sellerMobile}/>
                  <Field label="City" value={selectedCar.city}/>
                  <Field label="Pincode" value={selectedCar.pincode}/>
                </div>
              </div> */}

              {/* Car Specs */}
              <div className="p-4 bg-slate-50 rounded-2xl border shadow-sm">
                <h4 className="font-bold mb-3 text-primary border-b pb-1 uppercase text-xs tracking-widest">Car Specifications</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <Field label="Year Of Manufacturing" value={selectedCar.year}/>
                  <Field label="KM Driven" value={selectedCar.kmDriven}/>
                  <Field label="Fuel Type" value={selectedCar.fuelType}/>
                  <Field label="Transmission" value={selectedCar.transmission}/>
                  <Field label="No Of Owners" value={selectedCar.noOfOwners}/>
                  <Field label="Color" value={selectedCar.color}/>
                  <Field label="Duplicate Key" value={selectedCar.duplicateKey ? "Yes" : "No"}/>
                </div>
              </div>

              {/* Registration */}
              <div className="p-4 bg-slate-50 rounded-2xl border shadow-sm">
                <h4 className="font-bold mb-3 text-primary border-b pb-1 uppercase text-xs tracking-widest">Registration Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <Field label="Registration No" value={selectedCar.registrationNumber}/>
                  <Field label="Registration City" value={selectedCar.registrationCity}/>
                  <Field label="Registration State" value={selectedCar.registrationState}/>
                </div>
              </div>

              {/* Insurance */}
              <div className="p-4 bg-slate-50 rounded-2xl border shadow-sm">
                <h4 className="font-bold mb-3 text-primary border-b pb-1 uppercase text-xs tracking-widest">Insurance Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <Field label="Insurance Type" value={selectedCar.insuranceType}/>
                  <Field
                    label="Insurance Expiry"
                    value={
                      isInsuranceExpired(selectedCar.insuranceExpiry)
                        ? `Expired - ${selectedCar.insuranceExpiry}`
                        : selectedCar.insuranceExpiry
                    }
                  />
                  <Field label="Mismatch In Insurance" value={selectedCar.insuranceMismatch}/>
                </div>
              </div>

              {/* RC + Tax */}
              <div className="p-4 bg-slate-50 rounded-2xl border shadow-sm">
                <h4 className="font-bold mb-3 text-primary border-b pb-1 uppercase text-xs tracking-widest">RC & Road Tax</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <Field label="RC Availability" value={selectedCar.rcAvailable ? "Available" : "N/A"}/>
                  <Field label="Road Tax Paid" value={selectedCar.roadTaxPaid}/>
                  <Field label="Road Tax Validity" value={selectedCar.roadTaxValidity}/>
                  <Field label="CNG / LPG Fitment" value={selectedCar.cngLpgFitmentInRC ? "Yes" : "No"}/>
                </div>
              </div>

              {/* Pricing Section */}
              <div className="p-5 bg-green-50 border-2 border-green-100 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <IndianRupee className="w-6 h-6 text-green-700 font-bold"/>
                   <span className="text-3xl font-black text-green-700">₹{formatPrice(selectedCar.expectedPrice)}</span>
                </div>
                {selectedCar.negotiable && <Badge className="bg-green-600 uppercase font-black px-5 py-2 rounded-full tracking-widest text-[10px]">Negotiable</Badge>}
              </div>

              {/* Rejection */}
              {selectedCar.status === "rejected" && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-2xl shadow-sm">
                  <p className="flex gap-2 text-red-800 text-sm font-semibold">
                    <XCircle className="w-4 h-4"/>
                    <span className="uppercase text-[10px] tracking-widest font-black">Reason:</span> {selectedCar.rejectionReason}
                  </p>
                </div>
              )}
            </div>
          )}
          <DialogFooter><Button variant="outline" className="rounded-xl font-bold uppercase text-xs" onClick={() => setDetailsOpen(false)}>Close View</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 2. Edit Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-w-lg rounded-3xl">
          <DialogHeader><DialogTitle className="font-black uppercase tracking-tight">Edit Car Listing</DialogTitle></DialogHeader>
          <div className="grid grid-cols-2 gap-5 py-4">
            <div className="space-y-1"><Label className="text-[10px] font-black uppercase text-slate-400">Make</Label><Input className="rounded-xl h-11 border-slate-200" value={editForm.make} onChange={(e) => setEditForm({...editForm, make: e.target.value})} /></div>
            <div className="space-y-1"><Label className="text-[10px] font-black uppercase text-slate-400">Model</Label><Input className="rounded-xl h-11 border-slate-200" value={editForm.model} onChange={(e) => setEditForm({...editForm, model: e.target.value})} /></div>
            <div className="space-y-1"><Label className="text-[10px] font-black uppercase text-slate-400">Variant</Label><Input className="rounded-xl h-11 border-slate-200" value={editForm.variant} onChange={(e) => setEditForm({...editForm, variant: e.target.value})} /></div>
            <div className="space-y-1"><Label className="text-[10px] font-black uppercase text-slate-400">Year</Label><Input className="rounded-xl h-11 border-slate-200" type="number" value={editForm.year} onChange={(e) => setEditForm({...editForm, year: parseInt(e.target.value) || 0})} /></div>
            <div className="space-y-1"><Label className="text-[10px] font-black uppercase text-slate-400">KM Driven</Label><Input className="rounded-xl h-11 border-slate-200" type="number" value={editForm.kmDriven} onChange={(e) => setEditForm({...editForm, kmDriven: parseInt(e.target.value) || 0})} /></div>
            <div className="space-y-1"><Label className="text-[10px] font-black uppercase text-slate-400">Price (₹)</Label><Input className="rounded-xl h-11 border-slate-200" type="number" value={editForm.expectedPrice} onChange={(e) => setEditForm({...editForm, expectedPrice: parseInt(e.target.value) || 0})} /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" className="rounded-xl uppercase font-bold text-xs" onClick={() => setEditOpen(false)}>Cancel</Button>
            <Button className="rounded-xl uppercase font-bold text-xs px-10 h-11 shadow-lg" onClick={handleEditSubmit} disabled={editing}>{editing ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : "Save Changes"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 3. Inquiries Modal */}
      <Dialog open={inquiriesOpen} onOpenChange={setInquiriesOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2.5rem]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black flex items-center gap-3 text-teal-700 uppercase tracking-tighter">
              <MessageSquareText className="w-7 h-7" /> Buyer Inquiries
            </DialogTitle>
          </DialogHeader>
          {inquiriesLoading ? (
            <div className="py-24 flex flex-col items-center gap-4 text-teal-600"><Loader2 className="w-10 h-10 animate-spin" /><p className="font-black uppercase text-xs tracking-widest">Searching Records...</p></div>
          ) : carInquiries.length === 0 ? (
            <div className="py-24 text-center font-bold text-slate-300 uppercase tracking-widest">No inquiries recorded for this deal.</div>
          ) : (
            <div className="space-y-4 py-4">
              {carInquiries.map(inquiry => (
                <div key={inquiry._id} className="p-7 bg-slate-50 border-2 border-slate-100 rounded-[2rem] hover:bg-white hover:border-teal-200 transition-all duration-300">
                  <div className="flex justify-between items-start mb-5">
                    <h4 className="text-xl font-black text-slate-800 uppercase tracking-tight">{inquiry.buyerName}</h4>
                    <Badge variant="outline" className="text-[10px] font-black uppercase border-slate-300 px-4 py-1.5 rounded-full">{inquiry.status}</Badge>
                  </div>
                  <div className="flex items-center gap-6 text-sm font-bold text-slate-600 mb-5">
                    <div className="flex items-center gap-2.5"><Phone className="w-4.5 h-4.5 text-teal-500" /> {inquiry.buyerPhone}</div>
                  </div>
           
           
                </div>
              ))}
            </div>
          )}
          <DialogFooter><Button variant="outline" className="rounded-xl uppercase font-bold text-xs" onClick={() => setInquiriesOpen(false)}>Close List</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DealTracking;