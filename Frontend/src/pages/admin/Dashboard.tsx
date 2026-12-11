import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2 } from "lucide-react";

// Services
import { getAdminDashboard, getAllFranchises, getSingleFranchiseDashboardData } from "../../services/adminService";

// Child Components
import SyncLoader from "./pages/SyncLoader";
import FranchiseSelector from "./pages/FranchiseSelector";
import GlobalView from "./pages/GlobalView";
import FranchiseDetailView from "./pages/FranchiseDetailView";

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [globalData, setGlobalData] = useState(null);
  const [franchiseList, setFranchiseList] = useState([]);
  const [selectedFranchiseId, setSelectedFranchiseId] = useState("global");
  const [franchiseData, setFranchiseData] = useState(null);
  const [isFetchingSubData, setIsFetchingSubData] = useState(false);

  // Initial Load
  useEffect(() => {
   const initLoad = async () => {
  try {
    const [dashRes, listRes] = await Promise.all([
      getAdminDashboard(),
      getAllFranchises()
    ]);

    // ✅ FIXED
    if (dashRes?.success) setGlobalData(dashRes);

    // ✅ SAFE
    if (listRes?.success) setFranchiseList(listRes.data || listRes);

  } catch (err) {
    console.error("Dashboard Sync Error:", err);
  } finally {
    setLoading(false);
  }
};
    initLoad();
  }, []);

  // Drill-down Logic
  useEffect(() => {
    if (selectedFranchiseId === "global") {
      setFranchiseData(null);
      return;
    }
  const fetchSubData = async () => {
  setIsFetchingSubData(true);
  setFranchiseData(null); // 🔥 ADD THIS
      try {
        const res = await getSingleFranchiseDashboardData(selectedFranchiseId);
     if (res?.success) setFranchiseData(res.data || res);
      } catch (err) {
        console.error("Franchise API Error:", err);
      } finally {
        setIsFetchingSubData(false);
      }
    };
    fetchSubData();
  }, [selectedFranchiseId]);

 if (loading) return <SyncLoader />;
if (!globalData) return <div>No data found</div>;
  return (
    <div className="min-h-screen bg-[#f8fafc] pb-10">
      <div className="container mx-auto px-4 py-6">
        
        <FranchiseSelector 
          selectedFranchiseId={selectedFranchiseId}
          setSelectedFranchiseId={setSelectedFranchiseId}
          franchiseList={franchiseList}
          franchiseData={franchiseData}
        />

        <AnimatePresence mode="wait">
          {isFetchingSubData ? (
            <motion.div key="loader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-[50vh] flex flex-col items-center justify-center">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <p className="mt-4 font-bold text-slate-400 animate-pulse uppercase text-xs tracking-widest">Fetching Territory Insights...</p>
            </motion.div>
          ) : selectedFranchiseId === "global" ? (
            <GlobalView globalData={globalData} />
          ) : (
            <FranchiseDetailView 
              franchiseData={franchiseData} 
              setSelectedFranchiseId={setSelectedFranchiseId} 
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AdminDashboard;