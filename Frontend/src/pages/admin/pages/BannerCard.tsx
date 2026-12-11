 
// import { Pencil, Trash2, ExternalLink } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Banner } from "@/types/banner.types";
// import { Badge } from "@/components/ui/badge";
 
// interface Props {
//   banner: Banner;
//   onEdit: (banner: Banner) => void;
//   onDelete: (id: string) => void;
// }
 
// export const BannerCard: React.FC<Props> = ({ banner, onEdit, onDelete }) => {
//   return (
//     <div className="group bg-white dark:bg-slate-900 border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
//       {/* Image Container */}
//       <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
//         <img
//           src={banner.image}
//           alt={banner.title}
//           className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//         />
//         {banner.link && (
//             <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
//                 <Badge className="bg-white/90 text-black hover:bg-white flex gap-1">
//                     <ExternalLink className="h-3 w-3" /> Link Attached
//                 </Badge>
//             </div>
//         )}
//       </div>
 
//       {/* Content */}
//       <div className="p-5 flex flex-col flex-grow">
//         <h3 className="font-bold text-lg leading-tight mb-2 line-clamp-1">{banner.title || "Untitled Banner"}</h3>
       
//         <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-50 dark:border-slate-800">
//           <div className="flex gap-2">
//             <Button
//                 variant="outline"
//                 size="sm"
//                 onClick={() => onEdit(banner)}
//                 className="rounded-full px-4"
//             >
//                 <Pencil className="h-3.5 w-3.5 mr-2" /> Edit
//             </Button>
           
//             {banner.link && (
//                 <a href={banner.link} target="_blank" rel="noreferrer">
//                     <Button variant="ghost" size="icon" className="rounded-full text-blue-500 hover:text-blue-600 hover:bg-blue-50">
//                         <ExternalLink className="h-4 w-4" />
//                     </Button>
//                 </a>
//             )}
//           </div>
 
//           <Button
//             size="icon"
//             variant="ghost"
//             className="text-red-500 hover:text-red-600 hover:bg-red-50 rounded-full"
//             onClick={() => onDelete(banner._id)}
//           >
//             <Trash2 className="h-4 w-4" />
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// };
 


import React from "react";
import { Pencil, Trash2, ExternalLink, Calendar, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Banner } from "@/types/banner.types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils"; // Shadcn utility for classes

interface Props {
  banner: Banner;
  onEdit: (banner: Banner) => void;
  onDelete: (id: string) => void;
}

export const BannerCard: React.FC<Props> = ({ banner, onEdit, onDelete }) => {
  // Date format karne ke liye (agar createdAt hai toh)
  const date = banner.createdAt ? new Date(banner.createdAt).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }) : "Recent";

  return (
    <div className="group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[1.5rem] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 flex flex-col h-full">
      
      {/* Image Section */}
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
        <img
          src={banner.image}
          alt={banner.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        
        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Status Badge (Top Left) */}
        <div className="absolute top-3 left-3 flex gap-2">
            <Badge className={cn(
                "px-2.5 py-1 rounded-full border-none backdrop-blur-md shadow-lg",
                banner.isActive 
                    ? "bg-emerald-500/90 text-white" 
                    : "bg-slate-500/90 text-white"
            )}>
                {banner.isActive ? (
                    <span className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider">
                        <CheckCircle2 className="h-3 w-3" /> Active
                    </span>
                ) : (
                    <span className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider">
                        <XCircle className="h-3 w-3" /> Inactive
                    </span>
                )}
            </Badge>
        </div>

        {/* Link Indicator (Top Right) */}
        {banner.link && (
            <div className="absolute top-3 right-3 translate-y-[-10px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <div className="bg-white/20 backdrop-blur-xl border border-white/30 p-2 rounded-full text-white shadow-xl">
                    <ExternalLink className="h-4 w-4" />
                </div>
            </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-grow space-y-3">
        <div className="space-y-1">
            <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 text-[11px] font-medium uppercase tracking-tight">
                <Calendar className="h-3 w-3" />
                <span>Added on {date}</span>
            </div>
            <h3 className="font-bold text-xl leading-snug text-slate-900 dark:text-white line-clamp-2 group-hover:text-primary transition-colors">
                {banner.title || "Untitled Campaign"}
            </h3>
        </div>

        {/* Footer Actions */}
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Button
                variant="secondary"
                size="sm"
                onClick={() => onEdit(banner)}
                className="rounded-xl h-9 px-4 font-semibold hover:bg-primary hover:text-white transition-all duration-300 active:scale-95 shadow-sm"
            >
                <Pencil className="h-3.5 w-3.5 mr-2" /> Edit
            </Button>
           
            {banner.link && (
                <a href={banner.link} target="_blank" rel="noreferrer">
                    <Button 
                        variant="outline" 
                        size="icon" 
                        className="rounded-xl h-9 w-9 text-slate-500 hover:text-blue-500 hover:border-blue-200 hover:bg-blue-50 transition-colors"
                    >
                        <ExternalLink className="h-4 w-4" />
                    </Button>
                </a>
            )}
          </div>

          <Button
            size="icon"
            variant="ghost"
            className="h-9 w-9 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-all"
            onClick={() => onDelete(banner._id)}
          >
            <Trash2 className="h-4.5 w-4.5" />
          </Button>
        </div>
      </div>

      {/* Hover Line Detail */}
      <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary transition-all duration-500 group-hover:w-full" />
    </div>
  );
};