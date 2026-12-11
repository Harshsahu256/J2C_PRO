// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { Eye, Trash2, MapPin, IndianRupee, User, Phone, Mail } from "lucide-react";
// import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

// export const InquiryCard = ({ inquiry, onOpen, onUpdateStatus, onDelete, isUpdating, formatPrice, getStatusStyles }: any) => {
//   const styles = getStatusStyles(inquiry.status);
//   const carImage = inquiry.car?.images?.[0] || "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400";

//   return (
//     <div className="inquiry-card glass-card border border-border/50 rounded-xl overflow-hidden animate-slide-up">
//       <div className="relative h-40 overflow-hidden">
//         <img src={carImage} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" alt="car" />
//         <div className="absolute top-3 right-3">
//           <Badge className={`${styles.className} gap-1 border backdrop-blur-sm`}>
//             {styles.icon} {inquiry.status.charAt(0).toUpperCase() + inquiry.status.slice(1)}
//           </Badge>
//         </div>
//         <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent p-3">
//           <h3 className="font-bold text-lg"> {inquiry.car?.model?.brand?.name} {inquiry.car?.model?.name}</h3>
//         </div>
//       </div>

//       <div className="p-4 space-y-4">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center gap-2 text-muted-foreground text-sm">
//             <MapPin className="h-4 w-4" /> {inquiry.car?.city?.name},{inquiry.car?.city?.state?.name}
//           </div>
//           <div className="flex items-center gap-1 text-primary font-semibold">
//             <IndianRupee className="h-4 w-4" /> {formatPrice(inquiry.car?.expectedPrice).replace("₹", "")}
//           </div>
//         </div>

//         <div className="space-y-2 p-3 rounded-lg bg-muted/50 text-sm">
//           <div className="flex items-center gap-2"><User className="h-4 w-4" /> {inquiry.buyerName}</div>
//           <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> {inquiry.buyerPhone}</div>
//         </div>

//         <div className="flex gap-2">
//           <Button variant="outline" size="sm" className="flex-1 gap-2" onClick={() => onOpen(inquiry)}><Eye className="h-4 w-4" /> View</Button>
//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button variant="outline" size="sm" className="flex-1" disabled={isUpdating || inquiry.status === "sold"}>Status</Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end">
//               {["pending", "contacted", "closed", "converted"].map((s) => (
//                 <DropdownMenuItem key={s} onClick={() => onUpdateStatus(inquiry._id, s)} className="capitalize">{s}</DropdownMenuItem>
//               ))}
//             </DropdownMenuContent>
//           </DropdownMenu>
//           <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10" onClick={() => onDelete(inquiry)}><Trash2 className="h-4 w-4" /></Button>
//         </div>
//       </div>
//     </div>
//   );
// };



import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, Trash2, MapPin, IndianRupee, User, Phone, Mail, MessageSquare, Hash, CalendarDays } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export const InquiryCard = ({ inquiry, onOpen, onUpdateStatus, onDelete, isUpdating, formatPrice, getStatusStyles }: any) => {
  const styles = getStatusStyles(inquiry.status);
  const carImage = inquiry.car?.images?.[0] || "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400";

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  return (
    <div className="group border border-border/50 rounded-xl overflow-hidden bg-background shadow-sm hover:shadow-md transition-shadow duration-300">
      
      {/* Car Image + Overlay */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={carImage}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          alt="car"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

        {/* Status Badge */}
        <div className="absolute top-3 right-3">
          <Badge className={`${styles.className} gap-1 border text-xs backdrop-blur-sm`}>
            {styles.icon} {inquiry.status.charAt(0).toUpperCase() + inquiry.status.slice(1)}
          </Badge>
        </div>

        {/* Car Name */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <p className="text-white/70 text-[10px] uppercase tracking-widest font-medium">
            {inquiry.car?.model?.brand?.name}
          </p>
          <h3 className="text-white text-xl font-semibold leading-tight">
            {inquiry.car?.model?.name}
          </h3>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex flex-col gap-3">

        {/* Location + Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
            <MapPin className="h-3.5 w-3.5" />
            {inquiry.car?.city?.name}, {inquiry.car?.city?.state?.name}
          </div>
          <div className="flex items-center gap-0.5 font-semibold text-sm text-foreground">
            <IndianRupee className="h-3.5 w-3.5 text-muted-foreground" />
            {formatPrice(inquiry.car?.expectedPrice).replace("₹", "")}
          </div>
        </div>

        <div className="h-px bg-border/50" />

        {/* Buyer Info */}
        <div className="bg-muted/40 rounded-lg p-3 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-sm text-foreground">
            <User className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
            <span className="text-xs text-muted-foreground w-10">Name</span>
            {inquiry.buyerName}
          </div>
          <div className="flex items-center gap-2 text-sm text-foreground">
            <Phone className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
            <span className="text-xs text-muted-foreground w-10">Phone</span>
            {inquiry.buyerPhone}
          </div>
          {inquiry.buyer?.email && (
            <div className="flex items-center gap-2 text-sm text-foreground">
              <Mail className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
              <span className="text-xs text-muted-foreground w-10">Email</span>
              <span className="truncate">{inquiry.buyer.email}</span>
            </div>
          )}
        </div>

        {/* Buyer Message */}
        {inquiry.buyerMessage && (
          <div className="border-l-2 border-primary/40 pl-3 py-1.5 bg-muted/30 rounded-r-lg">
            <p className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1 flex items-center gap-1">
              <MessageSquare className="h-3 w-3" /> Buyer's message
            </p>
            <p className="text-sm text-foreground italic leading-snug">
              "{inquiry.buyerMessage}"
            </p>
          </div>
        )}

        {/* Registration + Date */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Hash className="h-3 w-3 text-muted-foreground" />
            <span className="text-xs font-mono text-muted-foreground bg-muted px-1.5 py-0.5 rounded border border-border/50">
              {inquiry.car?.registrationNumber}
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <CalendarDays className="h-3 w-3" />
            {formatDate(inquiry.createdAt)}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-1">
          <Button variant="outline" size="sm" className="flex-1 gap-1.5 text-xs h-8" onClick={() => onOpen(inquiry)}>
            <Eye className="h-3.5 w-3.5" /> View
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="flex-1 text-xs h-8" disabled={isUpdating || inquiry.status === "sold"}>
                Status
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {["pending", "contacted", "closed", "converted"].map((s) => (
                <DropdownMenuItem key={s} onClick={() => onUpdateStatus(inquiry._id, s)} className="capitalize text-sm">
                  {s}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            variant="outline"
            size="sm"
            className="h-8 w-8 p-0 text-destructive hover:bg-destructive/10 hover:border-destructive/40"
            onClick={() => onDelete(inquiry)}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>  
      </div>
    </div>
  );
};