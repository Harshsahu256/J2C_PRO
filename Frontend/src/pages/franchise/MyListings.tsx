
import { useState, useEffect } from "react";
import {
  getMyFranchiseListings,
  deleteFranchiseCar,
  getCarInquiries,
} from "@/services/franchiseService";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  PlusCircle,
  Car,
  Loader2,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Child Components
import { ListingCard } from "../franchise/pages/ListingCard";
import { CarForm } from "../franchise/pages/CarForm";
import { ViewDetailsModal } from "../franchise/pages/ViewDetailsModal";

const MyListings = () => {
  const [listings, setListings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedCar, setSelectedCar] = useState<any | null>(null);
  const [editData, setEditData] = useState<any | null>(null);
  const { toast } = useToast();

    // 🔥 Inquiry States
  const [inquiriesOpen, setInquiriesOpen] = useState(false);
  const [carInquiries, setCarInquiries] = useState<any[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);
   // 🔥 ADD THIS
const [inquiryCountMap, setInquiryCountMap] = useState<Record<string, number>>({});
const [searchText, setSearchText] = useState("");
const [filterMake, setFilterMake] = useState("");
const [filterYear, setFilterYear] = useState("");
const [filterFuel, setFilterFuel] = useState("");
const [filterTransmission, setFilterTransmission] = useState("");

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    setIsLoading(true);
    try {
     const data = await getMyFranchiseListings();
setListings(data || []);

// 🔥 inquiry count fetch
const countMap: Record<string, number> = {};

await Promise.all(
  (data || []).map(async (car: any) => {
    try {
      const res = await getCarInquiries(car._id);
      if (res.success) {
        countMap[car._id] = res.totalInquiries || 0;
      } else {
        countMap[car._id] = 0;
      }
    } catch {
      countMap[car._id] = 0;
    }
  })
);

setInquiryCountMap(countMap);

    } catch (error: any) {
      setListings([]);
      toast({
        title: "Error",
        description: "Could not load cars.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this listing?")) return;
    try {
      await deleteFranchiseCar(id);
      toast({ title: "Deleted", description: "Car listing removed." });
      fetchListings();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to delete.",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (car: any) => {
    setEditData(car);
    setIsModalOpen(true);
  };

  // 🔥 MAIN FUNCTION
  const handleViewInquiries = async (car: any) => {
    setSelectedCar(car);
    setInquiriesOpen(true);
    setInquiriesLoading(true);
    setCarInquiries([]);

    try {
      const res = await getCarInquiries(car._id);
      if (res.success) {
        setCarInquiries(res.inquiries || []);
      }
    } catch {
      toast({ title: "Failed to load inquiries", variant: "destructive" });
      setInquiriesOpen(false);
    } finally {
      setInquiriesLoading(false);
    }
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
    <div className="p-6 md:p-8 bg-[#f8f9fb] min-h-screen">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#1a1f2c]">
              My Car Listings
            </h1>
            <p className="text-gray-500 mt-1">
              Manage and track your car inventory.
            </p>
          </div>
          <Dialog
            open={isModalOpen}
            onOpenChange={(open) => {
              setIsModalOpen(open);
              if (!open) setEditData(null);
            }}
          >
            <DialogTrigger asChild>
              <Button className="bg-[#0052cc] hover:bg-[#0041a3] shadow-md rounded-lg">
                <PlusCircle className="h-5 w-5 mr-2" />
                List New Car
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                  <Car className="text-[#0052cc]" />{" "}
                  {editData
                    ? "Edit Vehicle Listing"
                    : "Create New Vehicle Listing"}
                </DialogTitle>
                <DialogDescription>
                  Fill in the details below to {editData ? "update" : "list"}{" "}
                  your vehicle.
                </DialogDescription>
              </DialogHeader>
              
              <CarForm
                editData={editData}
                onSuccess={() => {
                  setIsModalOpen(false);
                  setEditData(null);
                  fetchListings();
                }}
                onCancel={() => setIsModalOpen(false)}
              />
            </DialogContent>
          </Dialog>
        </div>
<div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-3">

  {/* TOP ROW */}
  <div className="flex flex-wrap gap-3 items-center">

    {/* SEARCH */}
    <div className="relative flex-[2] min-w-[200px]">
      <input
        type="text"
        placeholder="Search Model / Reg No..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="w-full pl-4 pr-3 py-2 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>

    {/* MAKE */}
    <select
      value={filterMake}
      onChange={(e) => setFilterMake(e.target.value)}
      className="flex-1 min-w-[130px] py-2 px-3 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-400"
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
      className="flex-1 min-w-[120px] py-2 px-3 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-400"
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
      className="flex-1 min-w-[120px] py-2 px-3 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-400"
    >
      <option value="">All Fuel</option>
      <option>Petrol</option>
      <option>Diesel</option>
      <option>CNG</option>
      <option>Electric</option>
    </select>

    {/* TRANSMISSION */}
    <select
      value={filterTransmission}
      onChange={(e) => setFilterTransmission(e.target.value)}
      className="flex-1 min-w-[140px] py-2 px-3 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-400"
    >
      <option value="">Transmission</option>
      <option>Manual</option>
      <option>Automatic</option>
    </select>

    {/* CLEAR BUTTON */}
    <button
      onClick={() => {
        setSearchText("");
        setFilterMake("");
        setFilterYear("");
        setFilterFuel("");
        setFilterTransmission("");
      }}
      className="px-4 py-2 text-sm rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 transition"
    >
      Clear
    </button>
  </div>

</div>
        {/* Listings Grid */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-10 w-10 animate-spin text-[#0052cc]" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {filteredListings.map((car) => (
              <ListingCard
                key={car._id}
                car={car}
                 inquiryCount={inquiryCountMap[car._id] || 0} // 🔥 IMPORTANT
                onView={(c) => {
                  setSelectedCar(c);
                  setIsViewModalOpen(true);
                }}
                onEdit={handleEdit}
                onDelete={handleDelete}
                  onViewInquiries={handleViewInquiries} // 🔥 THIS LINE
              />
            ))}
          </div>
        )}

   {/* 🔥 INQUIRY DIALOG */}
      <Dialog open={inquiriesOpen} onOpenChange={setInquiriesOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>
              Inquiries – {selectedCar?.make} {selectedCar?.model} 
            </DialogTitle>
          </DialogHeader>

          {inquiriesLoading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="animate-spin" />
            </div>
          ) : carInquiries.length === 0 ? (
            <p className="text-center text-gray-500">No inquiries found</p>
          ) : (
            <div className="space-y-3">
              {carInquiries.map((inq) => (
                <div
                  key={inq._id}
                  className="border rounded-lg p-3 bg-gray-50"
                >
                  <p className="font-semibold">{inq.buyerName}</p>
                  <p className="text-sm">{inq.buyerPhone}</p>
                  {inq.buyerMessage && (
                    <p className="text-sm italic mt-1">
                      “{inq.buyerMessage}”
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>



        {/* View Details Modal */}
        <ViewDetailsModal
          isOpen={isViewModalOpen}
          onClose={() => setIsViewModalOpen(false)}
          car={selectedCar}
          onEdit={(c) => {
            setIsViewModalOpen(false);
            handleEdit(c);
          }}
        />
      </div>
    </div>
  );
};

export default MyListings;