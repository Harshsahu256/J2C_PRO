import { Loader2 } from "lucide-react";

const SyncLoader = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <Loader2 className="w-12 h-12 animate-spin text-primary" />
      <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Synchronizing Central Server...</p>
    </div>
  </div>
);
export default SyncLoader;