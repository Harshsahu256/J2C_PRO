

import { Pencil, Trash2, CarFront, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

interface BrandCardProps {
  brand: any; // Type update kar lena
  onEdit: (brand: any) => void;
  onDelete: (id: string) => void;
  onManageModels: (brand: any) => void;
  onToggleTop: (id: string, currentStatus: boolean) => void; // Naya Prop
}

export const BrandCard = ({ brand, onEdit, onDelete, onManageModels, onToggleTop }: BrandCardProps) => {
  return (
    <Card className="group overflow-hidden bg-white border-slate-200 hover:border-primary/50 hover:shadow-xl transition-all duration-300 rounded-2xl relative">
      
      {/* Top Brand Toggle Button (Sparkle Icon) */}
      <button
        onClick={() => onToggleTop(brand._id, brand.isTopBrand)}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-all duration-300 shadow-sm border ${
          brand.isTopBrand 
            ? "bg-amber-100 border-amber-200 text-amber-600 opacity-100" 
            : "bg-white/80 border-slate-100 text-slate-400 opacity-0 group-hover:opacity-100"
        }`}
        title={brand.isTopBrand ? "Remove from Top" : "Mark as Top Brand"}
      >
        <Sparkles className={`h-4 w-4 ${brand.isTopBrand ? "fill-current" : ""}`} />
      </button>

      <div className="aspect-[16/10] relative bg-slate-50 flex items-center justify-center p-8">
        <img 
          src={brand.image} 
          alt={brand.name} 
          className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110" 
        />
        
        {/* Top Brand Badge */}
        {brand.isTopBrand && (
           <div className="absolute bottom-2 left-2 bg-amber-500 text-[10px] text-white font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">
             Top Brand
           </div>
        )}
      </div>

      <CardContent className="p-5">
        <h3 className="text-xl font-bold text-slate-800 text-center capitalize tracking-tight">
          {brand.name}
        </h3>
      </CardContent>

      <CardFooter className="p-3 bg-slate-50/50 border-t border-slate-100 flex items-center gap-2">
        <Button 
          variant="secondary" 
          size="sm" 
          className="flex-1 bg-white hover:bg-primary hover:text-white border-slate-200 transition-colors"
          onClick={() => onManageModels(brand)}
        >
          <CarFront className="h-4 w-4 mr-2" /> Models
        </Button>
        <div className="flex gap-1">
          <Button size="icon" variant="ghost" className="h-9 w-9 text-slate-500 hover:text-blue-600" onClick={() => onEdit(brand)}>
            <Pencil className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="ghost" className="h-9 w-9 text-slate-500 hover:text-red-600" onClick={() => onDelete(brand._id)}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};
