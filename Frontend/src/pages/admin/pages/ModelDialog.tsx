
// import React, { useState, useEffect } from "react";
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Trash2, Plus, Loader2, Sparkles } from "lucide-react"; // Sparkles icon add kiya
// import { 
//   getModelsByBrand, 
//   createCarModel, 
//   deleteCarModel, 
//   updateModelStatus // Nayi service API import karein
// } from "../../../services/adminService"; 
// import { useToast } from "@/hooks/use-toast";

// export const ModelDialog = ({ open, setOpen, brand }: any) => {
//   const { toast } = useToast();
//   const [models, setModels] = useState<any[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [newName, setNewName] = useState("");

//   const fetchModels = async () => {
//     setLoading(true);
//     try {
//       const res = await getModelsByBrand(brand._id);
//       setModels(res.data || []);
//     } catch (err) { 
//       toast({ title: "Error", description: "Failed to load models" }); 
//     } finally { setLoading(false); }
//   };

//   useEffect(() => { if (open && brand) fetchModels(); }, [open, brand]);

//   const handleAdd = async () => {
//     if (!newName.trim()) return;
//     try {
//       await createCarModel({ name: newName, brand: brand._id });
//       setNewName("");
//       fetchModels();
//       toast({ title: "Success", description: "Model added successfully" });
//     } catch (err) { 
//       toast({ title: "Error", description: "Add failed" }); 
//     }
//   };

//   // --- Naya Function: Status Toggle karne ke liye ---
//   const handleToggleStatus = async (id: string, currentStatus: boolean) => {
//     try {
//       await updateModelStatus(id, !currentStatus);
//       fetchModels(); // Refresh list to show updated star
//       toast({ 
//         title: "Status Updated", 
//         description: `Model is now ${!currentStatus ? 'Top Model' : 'Normal Model'}` 
//       });
//     } catch (err) {
//       toast({ title: "Error", description: "Status update failed" });
//     }
//   };

//   const handleDelete = async (id: string) => {
//     if(!confirm("Delete this model?")) return;
//     try {
//       await deleteCarModel(id);
//       fetchModels();
//       toast({ title: "Deleted", description: "Model removed" });
//     } catch (err) { 
//       toast({ title: "Error", description: "Delete failed" }); 
//     }
//   };

//   return (
//     <Dialog open={open} onOpenChange={setOpen}>
//       <DialogContent className="sm:max-w-[450px] rounded-3xl">
//         <DialogHeader>
//           <DialogTitle className="text-xl font-bold flex items-center gap-2">
//             {brand.name} <span className="text-slate-400 font-normal">Inventory</span>
//           </DialogTitle>
//         </DialogHeader>

//         <div className="flex gap-2 my-4 bg-slate-50 p-2 rounded-2xl border border-dashed border-slate-200">
//           <Input 
//             placeholder="Enter model name (e.g. Corolla)..." 
//             value={newName} 
//             onChange={(e) => setNewName(e.target.value)}
//             className="border-none bg-transparent focus-visible:ring-0"
//           />
//           <Button onClick={handleAdd} className="rounded-xl px-4 shadow-sm">
//             <Plus className="h-4 w-4 mr-1" /> Add
//           </Button>
//         </div>

//         <div className="space-y-2 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
//           {loading ? (
//             <div className="py-10 flex flex-col items-center gap-2 text-slate-400">
//                 <Loader2 className="animate-spin h-8 w-8" />
//                 <span className="text-xs font-medium uppercase tracking-widest">Loading Models...</span>
//             </div>
//           ) : models.length === 0 ? (
//             <p className="text-center py-10 text-slate-400 text-sm italic">No models found for this brand.</p>
//           ) : (
//             models.map(m => (
//               <div key={m._id} className="group flex justify-between items-center p-3 bg-white border border-slate-100 rounded-2xl hover:border-primary/30 hover:shadow-sm transition-all">
//                 <div className="flex items-center gap-3">
//                    <div className={`p-1.5 rounded-lg ${m.isTopModel ? 'bg-amber-100' : 'bg-slate-100'}`}>
//                       <Sparkles className={`h-4 w-4 ${m.isTopModel ? 'text-amber-500 fill-current' : 'text-slate-400'}`} />
//                    </div>
//                    <span className="font-semibold text-slate-700">{m.name}</span>
//                 </div>

//                 <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
//                   {/* Status Toggle Button */}
//                   <Button 
//                     variant="ghost" 
//                     size="icon" 
//                     className={`h-9 w-9 rounded-xl ${m.isTopModel ? 'text-amber-500 bg-amber-50' : 'text-slate-400'}`}
//                     onClick={() => handleToggleStatus(m._id, m.isTopModel)}
//                     title="Toggle Top Model Status"
//                   >
//                     <Sparkles className="h-4 w-4" />
//                   </Button>

//                   {/* Delete Button */}
//                   <Button 
//                     variant="ghost" 
//                     size="icon" 
//                     className="h-9 w-9 text-slate-400 hover:text-red-500 rounded-xl"
//                     onClick={() => handleDelete(m._id)}
//                   >
//                     <Trash2 className="h-4 w-4" />
//                   </Button>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// };

import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Trash2, Plus, Loader2, Sparkles, Layers, ChevronRight, X, Pencil } from "lucide-react";
import {
  getModelsByBrand,
  createCarModel,
  deleteCarModel,
  updateModelStatus,
  getVariantsByModel,
  createVariant,
  updateVariant,
  deleteVariant,
} from "../../../services/adminService";
import { useToast } from "@/hooks/use-toast";

// ==================== VARIANT PANEL ====================
const VariantPanel = ({ model, brand, onClose }: any) => {
  const { toast } = useToast();
  const [variants, setVariants] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [variantName, setVariantName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // useEffect(() => { fetchVariants(); }, []);
useEffect(() => { fetchVariants(); }, [model._id]);



  const fetchVariants = async () => {
    try {
      setLoading(true);
      const res = await getVariantsByModel(model._id);
      setVariants(res.data || []);
    } catch {
      toast({ title: "Error", description: "Variants load nahi hue", variant: "destructive" });
    } finally { setLoading(false); }
  };

  const handleSave = async () => {
    if (!variantName.trim()) return;
    try {
      setSaving(true);
      if (editingId) {
        await updateVariant(editingId, { name: variantName });
        toast({ title: "Variant updated!" });
      } else {
        await createVariant({ name: variantName, carModel: model._id, brand: brand._id });
        toast({ title: "Variant added!" });
      }
      setVariantName("");
      setEditingId(null);
      fetchVariants();
    } catch (err: any) {
      toast({ title: "Error", description: err?.response?.data?.message || "Failed", variant: "destructive" });
    } finally { setSaving(false); }
  };

  const handleEdit = (v: any) => {
    setEditingId(v._id);
    setVariantName(v.name);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this variant?")) return;
    try {
      await deleteVariant(id);
      toast({ title: "Deleted" });
      fetchVariants();
    } catch {
      toast({ title: "Delete failed", variant: "destructive" });
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Variant Panel Header */}
      <div className="flex items-center gap-2 mb-4">
        <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
          <ChevronRight className="h-4 w-4 rotate-180" />
        </button>
        <div>
          <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Variants</p>
          <h3 className="font-bold text-slate-800 leading-tight">{model.name}</h3>
        </div>
        <span className="ml-auto bg-slate-100 text-slate-500 text-xs font-bold px-2 py-0.5 rounded-full">
          {variants.length}
        </span>
      </div>

      {/* Add / Edit Input */}
      <div className="flex gap-2 mb-4 bg-slate-50 p-2 rounded-2xl border border-dashed border-slate-200">
        <Input
          placeholder="e.g. VXI, ZXI, LXI..."
          value={variantName}
          onChange={(e) => setVariantName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSave()}
          className="border-none bg-transparent focus-visible:ring-0 text-sm"
        />
        <Button onClick={handleSave} disabled={saving} size="sm" className="rounded-xl px-3 shadow-sm shrink-0">
          {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : editingId ? "Update" : <><Plus className="h-3.5 w-3.5 mr-1" />Add</>}
        </Button>
        {editingId && (
          <Button variant="ghost" size="sm" onClick={() => { setEditingId(null); setVariantName(""); }} className="rounded-xl px-2 text-slate-400">
            <X className="h-3.5 w-3.5" />
          </Button>
        )}
      </div>

      {/* Variants List */}
      <div className="space-y-1.5 flex-1 overflow-y-auto pr-1">
        {loading ? (
          <div className="py-10 flex flex-col items-center gap-2 text-slate-400">
            <Loader2 className="animate-spin h-6 w-6" />
            <span className="text-xs font-medium uppercase tracking-widest">Loading...</span>
          </div>
        ) : variants.length === 0 ? (
          <div className="text-center py-10 text-slate-400 text-sm italic">
            No variants yet — add one above
          </div>
        ) : (
          variants.map((v) => (
            <div key={v._id} className="group flex items-center justify-between px-3 py-2.5 bg-white border border-slate-100 rounded-xl hover:border-primary/30 hover:shadow-sm transition-all">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                <span className="font-semibold text-slate-700 text-sm">{v.name}</span>
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button size="icon" variant="ghost" className="h-7 w-7 rounded-lg text-slate-400 hover:text-primary" onClick={() => handleEdit(v)}>
                  <Pencil className="h-3 w-3" />
                </Button>
                <Button size="icon" variant="ghost" className="h-7 w-7 rounded-lg text-slate-400 hover:text-red-500" onClick={() => handleDelete(v._id)}>
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// ==================== MODEL DIALOG ====================
export const ModelDialog = ({ open, setOpen, brand }: any) => {
  const { toast } = useToast();
  const [models, setModels] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [newName, setNewName] = useState("");
  const [selectedModel, setSelectedModel] = useState<any | null>(null); // Variant panel ke liye

  const fetchModels = async () => {
    setLoading(true);
    try {
      const res = await getModelsByBrand(brand._id);
      setModels(res.data || []);
    } catch {
      toast({ title: "Error", description: "Failed to load models" });
    } finally { setLoading(false); }
  };

  useEffect(() => {
    if (open && brand) {
      fetchModels();
      setSelectedModel(null);
    }
  }, [open, brand]);

  const handleAdd = async () => {
    if (!newName.trim()) return;
    try {
      await createCarModel({ name: newName, brand: brand._id });
      setNewName("");
      fetchModels();
      toast({ title: "Success", description: "Model added successfully" });
    } catch {
      toast({ title: "Error", description: "Add failed" });
    }
  };

  const handleToggleStatus = async (id: string, currentStatus: boolean) => {
    try {
      await updateModelStatus(id, !currentStatus);
      fetchModels();
      toast({ title: "Status Updated", description: `Model is now ${!currentStatus ? "Top Model" : "Normal Model"}` });
    } catch {
      toast({ title: "Error", description: "Status update failed" });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this model and all its variants?")) return;
    try {
      await deleteCarModel(id);
      if (selectedModel?._id === id) setSelectedModel(null);
      fetchModels();
      toast({ title: "Deleted", description: "Model removed" });
    } catch {
      toast({ title: "Error", description: "Delete failed" });
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) setSelectedModel(null); }}>
      <DialogContent className="sm:max-w-[750px] rounded-3xl p-0 overflow-hidden">

        {/* Dialog Header */}
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-slate-100">
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            {brand.name}
            <span className="text-slate-400 font-normal text-base">— Model & Variant Manager</span>
          </DialogTitle>
        </DialogHeader>

        {/* Two Panel Layout */}
        <div className="flex divide-x divide-slate-100" style={{ minHeight: "420px" }}>

          {/* LEFT: Model List */}
          <div className="flex flex-col w-[340px] shrink-0 p-5">

            {/* Add Model Input */}
            <div className="flex gap-2 mb-4 bg-slate-50 p-2 rounded-2xl border border-dashed border-slate-200">
              <Input
                placeholder="Enter model name (e.g. Swift)..."
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAdd()}
                className="border-none bg-transparent focus-visible:ring-0 text-sm"
              />
              <Button onClick={handleAdd} size="sm" className="rounded-xl px-3 shadow-sm shrink-0">
                <Plus className="h-3.5 w-3.5 mr-1" /> Add
              </Button>
            </div>

            {/* Model List */}
            <div className="space-y-1.5 flex-1 overflow-y-auto pr-1 max-h-[340px]">
              {loading ? (
                <div className="py-10 flex flex-col items-center gap-2 text-slate-400">
                  <Loader2 className="animate-spin h-7 w-7" />
                  <span className="text-xs font-medium uppercase tracking-widest">Loading Models...</span>
                </div>
              ) : models.length === 0 ? (
                <p className="text-center py-10 text-slate-400 text-sm italic">No models found.</p>
              ) : (
                models.map((m) => (
                  <div
                    key={m._id}
                    className={`group flex justify-between items-center p-3 border rounded-2xl transition-all cursor-pointer ${
                      selectedModel?._id === m._id
                        ? "bg-primary/5 border-primary/30 shadow-sm"
                        : "bg-white border-slate-100 hover:border-primary/20 hover:shadow-sm"
                    }`}
                    onClick={() => setSelectedModel(m)}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`p-1.5 rounded-lg ${m.isTopModel ? "bg-amber-100" : "bg-slate-100"}`}>
                        <Sparkles className={`h-3.5 w-3.5 ${m.isTopModel ? "text-amber-500 fill-current" : "text-slate-400"}`} />
                      </div>
                      <span className="font-semibold text-slate-700 text-sm">{m.name}</span>
                    </div>

                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {/* Variants indicator */}
                      <span className="text-[10px] text-primary font-bold flex items-center gap-0.5 mr-1">
                        <Layers className="h-3 w-3" />
                      </span>

                      <Button
                        variant="ghost" size="icon"
                        className={`h-7 w-7 rounded-lg ${m.isTopModel ? "text-amber-500 bg-amber-50" : "text-slate-400"}`}
                        onClick={(e) => { e.stopPropagation(); handleToggleStatus(m._id, m.isTopModel); }}
                        title="Toggle Top Model"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                      </Button>

                      <Button
                        variant="ghost" size="icon"
                        className="h-7 w-7 rounded-lg text-slate-400 hover:text-red-500"
                        onClick={(e) => { e.stopPropagation(); handleDelete(m._id); }}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer count */}
            {models.length > 0 && (
              <p className="text-xs text-slate-400 text-right mt-3">
                {models.length} model{models.length > 1 ? "s" : ""}
              </p>
            )}
          </div>

          {/* RIGHT: Variant Panel */}
          <div className="flex-1 p-5">
            {selectedModel ? (
              <VariantPanel
                model={selectedModel}
                brand={brand}
                onClose={() => setSelectedModel(null)}
              />
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 gap-3">
                <div className="bg-slate-100 p-4 rounded-2xl">
                  <Layers className="h-8 w-8 text-slate-300" />
                </div>
                <div>
                  <p className="font-semibold text-slate-500 text-sm">Select a Model</p>
                  <p className="text-xs text-slate-400 mt-0.5">Click any model to manage its variants</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};