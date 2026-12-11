import { motion } from "framer-motion";
import { Globe, MapPin, ChevronDown } from "lucide-react";

const FranchiseSelector = ({ selectedFranchiseId, setSelectedFranchiseId, franchiseList, franchiseData }) => (
  <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex flex-col md:flex-row justify-between items-center bg-white p-5 rounded-3xl border border-slate-200 mb-8 shadow-sm gap-4">
    <div className="flex items-center gap-4">
      <div className="bg-primary/10 p-3 rounded-2xl shadow-inner">
        {selectedFranchiseId === "global" ? <Globe className="text-primary h-6 w-6" /> : <MapPin className="text-primary h-6 w-6" />}
      </div>
      <div>
        <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Platform Terminal</h2>
        <p className="text-xl font-black text-slate-800">
          {selectedFranchiseId === "global" ? "All India Dashboard" : franchiseData?.franchiseInfo?.franchiseName}
        </p>
      </div>
    </div>
    
    <div className="relative w-full md:w-80">
      <select 
        value={selectedFranchiseId}
        onChange={(e) => setSelectedFranchiseId(e.target.value)}
        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3 font-bold text-slate-700 outline-none cursor-pointer appearance-none hover:border-primary/40 transition-all focus:ring-4 focus:ring-primary/5"
      >
        <option value="global">🌍 Global View (All India)</option>
        {franchiseList.map((f) => (
          <option key={f._id} value={f._id}>📍 {f.franchiseName} ({f.city?.name})</option>
        ))}
      </select>
      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
    </div>
  </motion.div>
);

export default FranchiseSelector;