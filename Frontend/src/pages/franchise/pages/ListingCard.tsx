

// import {
//   Card,
//   CardContent,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { AspectRatio } from "@/components/ui/aspect-ratio";
// import {
//   Eye,
//   Pencil,
//   Trash2,
//   Fuel,
//   MapPin,
//   Gauge,
//   IndianRupee,
//   MessageSquareText,
// } from "lucide-react";

// interface ListingCardProps {
//   car: any;
//    inquiryCount?: number;
//   onView: (car: any) => void;
//   onEdit: (car: any) => void;
//   onDelete: (id: string) => void;
//   onViewInquiries: (car: any) => void;
// }

// const formatPrice = (price: number) => {
//   if (!price) return "0";
//   if (price >= 100000) return `${(price / 100000).toFixed(2)} L`;
//   return price.toLocaleString();
// };

// export const ListingCard = ({
//   car,
//   inquiryCount = 0, 
//   onView,
//   onEdit,
//   onDelete,
//   onViewInquiries,
// }: ListingCardProps) => {
//   return (
//     <Card className="border-none rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-2xl transition-all">
//       <AspectRatio ratio={16 / 10}>
//         <img
//           src={car.images?.[0] || "https://placehold.co/600x400?text=No+Image"}
//           alt={car.model}
//           className="object-cover w-full h-full"
//         />
//       </AspectRatio>

//       <CardHeader className="p-5 pb-2">
//         <div className="flex justify-between items-start">
//           <div>
//             <CardTitle className="text-xl font-bold text-[#1a1f2c]">
//               {car.brand?.name} {car.model?.name}
//             </CardTitle>
//             <p className="text-sm text-gray-500">
//               {car.variant} • {car.year}
//             </p>
//           </div>

//           <Badge className="bg-green-50 text-green-600 text-[10px] font-bold uppercase rounded-full px-3">
//             Active
//           </Badge>
//         </div>
//       </CardHeader>

//       <CardContent className="p-5 pt-2">
//         <div className="grid grid-cols-2 gap-4">
//           <div className="flex items-center gap-2 text-[#0052cc] font-bold">
//             <IndianRupee className="w-4 h-4" />
//             {formatPrice(car.expectedPrice)}
//           </div>

//           <div className="flex items-center gap-2 text-gray-500 text-xs">
//             <Gauge className="w-4 h-4" />
//             {car.kmDriven?.toLocaleString()} km
//           </div>

//           <div className="flex items-center gap-2 text-gray-500 text-xs">
//             <Fuel className="w-4 h-4" />
//             {car.fuelType}
//           </div>

//           <div className="flex items-center gap-2 text-gray-500 text-xs">
//             <MapPin className="w-4 h-4" />
//             {car.registrationCity || car.city}
//           </div>
//         </div>

//         {/* 🔥 INQUIRIES BUTTON */}
//         {/* <Button
//           className="w-full mt-4 bg-teal-600 hover:bg-teal-700 text-white"
//           onClick={() => onViewInquiries(car)}
//         >
//           <MessageSquareText className="w-4 h-4 mr-2" />
//           Inquiries 
//         </Button> */}
//         <Button
//   className="w-full mt-4 bg-teal-600 hover:bg-teal-700 text-white flex items-center justify-center gap-2"
//   onClick={() => onViewInquiries(car)}
// >
//   <MessageSquareText className="w-4 h-4" />
//   Inquiries
//   {inquiryCount > 0 && (
//     <span className="">
//       {inquiryCount}
//     </span>
//   )}
// </Button>
//       </CardContent>

//       <CardFooter className="p-5 pt-0 flex justify-between items-center border-t mt-2">
//         <div className="flex items-center gap-1 text-gray-400 text-xs">
//           <Eye className="w-4 h-4" />
//           {car.views || 0}
//         </div>

//         <div className="flex gap-1">
//           <Button size="icon" variant="ghost" onClick={() => onView(car)}>
//             <Eye className="w-5 h-5" />
//           </Button>
//           <Button size="icon" variant="ghost" onClick={() => onEdit(car)}>
//             <Pencil className="w-4 h-4" />
//           </Button>
//           <Button
//             size="icon"
//             variant="ghost"
//             onClick={() => onDelete(car._id)}
//             className="hover:text-red-500"
//           >
//             <Trash2 className="w-4 h-4" />
//           </Button>
//         </div>
//       </CardFooter>
//     </Card>
//   );
// };

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Eye,
  Pencil,
  Trash2,
  Fuel,
  MapPin,
  Gauge,
  IndianRupee,
  MessageSquareText,
} from "lucide-react";

interface ListingCardProps {
  car: any;
  inquiryCount?: number;
  onView: (car: any) => void;
  onEdit: (car: any) => void;
  onDelete: (id: string) => void;
  onViewInquiries: (car: any) => void;
}

const formatPrice = (price: number) => {
  if (!price) return "0";
  if (price >= 100000) return `${(price / 100000).toFixed(2)} L`;
  return price.toLocaleString();
};

export const ListingCard = ({
  car,
  inquiryCount = 0, 
  onView,
  onEdit,
  onDelete,
  onViewInquiries,
}: ListingCardProps) => {
  return (
    <Card className="border-none rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-2xl transition-all">
      <AspectRatio ratio={16 / 10}>
        <img
          src={car.images?.[0] || "https://placehold.co/600x400?text=No+Image"}
          alt={car.model?.name || "Car"}
          className="object-cover w-full h-full"
        />
      </AspectRatio>

      <CardHeader className="p-5 pb-2">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-xl font-bold text-[#1a1f2c]">
              {/* ✅ Fixed: Brand और Model के नाम रेंडर किए */}
              {car.brand?.name} {car.model?.name}
            </CardTitle>
            <p className="text-sm text-gray-500">
              {car.variant} • {car.year}
            </p>
          </div>

          <Badge className="bg-green-50 text-green-600 text-[10px] font-bold uppercase rounded-full px-3 border-none">
            {car.status === 'live' ? 'Active' : car.status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="p-5 pt-2">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 text-[#0052cc] font-bold">
            <IndianRupee className="w-4 h-4" />
            {formatPrice(car.expectedPrice)}
          </div>

          <div className="flex items-center gap-2 text-gray-500 text-xs">
            <Gauge className="w-4 h-4" />
            {car.kmDriven?.toLocaleString()} km
          </div>

          <div className="flex items-center gap-2 text-gray-500 text-xs">
            <Fuel className="w-4 h-4" />
            {car.fuelType}
          </div>

          <div className="flex items-center gap-2 text-gray-500 text-xs">
            <MapPin className="w-4 h-4" />
            {/* ✅ Fixed: City Object handling */}
            {car.registrationCity || car.city?.name || "N/A"}
          </div>
        </div>

        <Button
          className="w-full mt-4 bg-teal-600 hover:bg-teal-700 text-white flex items-center justify-center gap-2"
          onClick={() => onViewInquiries(car)}
        >
          <MessageSquareText className="w-4 h-4" />
          Inquiries
          {inquiryCount > 0 && (
            <Badge className="ml-1 bg-white text-teal-700 h-5 w-5 p-0 flex items-center justify-center rounded-full text-[10px]">
              {inquiryCount}
            </Badge>
          )}
        </Button>
      </CardContent>

      <CardFooter className="p-5 pt-0 flex justify-between items-center border-t mt-2">
        <div className="flex items-center gap-1 text-gray-400 text-xs">
          <Eye className="w-4 h-4" />
          {car.views || 0}
        </div>

        <div className="flex gap-1">
          <Button size="icon" variant="ghost" onClick={() => onView(car)}>
            <Eye className="w-5 h-5 text-blue-500" />
          </Button>
          <Button size="icon" variant="ghost" onClick={() => onEdit(car)}>
            <Pencil className="w-4 h-4 text-indigo-500" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onDelete(car._id)}
            className="hover:text-red-500"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};