// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Index from "./pages/Index";
// import NotFound from "./pages/NotFound";
// import DashboardLayout from "./components/layouts/DashboardLayout";
// import Profile from "./components/common/Profile";
// import { InspectionProvider } from "@/context/InspectionContext";



// // Admin Pages
// import AdminDashboard from "./pages/admin/Dashboard";
// import UserManagement from "./pages/admin/Users";
// import FranchiseManagement from "./pages/admin/Franchises";
// import DealerManagement from "./pages/admin/Dealers";
// import CarListings from "./pages/admin/Listings";

// import PackageManagement from "./pages/admin/Packages";
// import ReportsAnalytics from "./pages/admin/Reports";
// import PaymentWallet from "./pages/admin/Payments";
// import SystemSettings from "./pages/admin/Settings";

// // Franchise Pages
// import FranchiseDashboard from "./pages/franchise/Dashboard";
// import ListingVerification from "./pages/franchise/Listings";
// import InquiryLeads from "./pages/franchise/Leads";
// import DealTracking from "./pages/franchise/Deals";
// import FranchiseMyListings from "./pages/franchise/MyListings";
// import FranchiseReports from "./pages/franchise/Reports";
// import FranchiseAccount from "./pages/franchise/Account";
// import LeadDistribution from "./pages/franchise/LeadDistribution";
// import inspections from "./pages/franchise/Inspections";



// // Dealer Pages
// import DealerDashboard from "./pages/dealer/Dashboard";
// import LeadMarketplace from "./pages/dealer/Marketplace";
// import PurchasedLeads from "./pages/dealer/PurchasedLeads";
// import DealerListings from "./pages/dealer/MyListings";
// import DealerWallet from "./pages/dealer/Wallet";
// import DealerAnalytics from "./pages/dealer/Analytics";
// import DealerProfile from "./pages/dealer/Profile";
// import ListingPackages from "./pages/franchise/ListingPackages";


// import InspectionTasks from "./pages/inspection/Tasks";

// import SubmitReport from "./pages/inspection/pages/SubmitReport";
// import CompletedInspections from "./pages/inspection/pages/CompletedInspections";
// import InspectionDashboard from "./pages/inspection/InspectionDashboard";
// import Inspections from "./pages/franchise/Inspections";
// import AdminProfile from "./pages/admin/AdminProfile";
// import InspectionProfile from "./pages/inspection/InspectionProfile";
// import Dealers from "./pages/franchise/Dealers";
// import BannerManager from "./pages/admin/BannerManager";
// import BrandManager from "./pages/admin/BrandManager";
// import FranchiseLeads from "./pages/franchise/FranchiseLeads";
// import Coupon from "./pages/admin/Coupon";
// import LeadFeedback from "./pages/admin/LeadFeedback";

// const queryClient = new QueryClient();

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <TooltipProvider>
//         <InspectionProvider>
//       <Toaster />
//       <Sonner />
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<Index />} />
          
//           {/* Admin Routes */}
//           <Route path="/admin" element={<DashboardLayout role="admin" />}>
//             <Route path="dashboard" element={<AdminDashboard />} />
//             <Route path="profile" element={<Profile />} />   {/* ✅ ADD THIS */}
//             <Route path="users" element={<UserManagement />} />
//             <Route path="franchises" element={<FranchiseManagement />} />
//             <Route path="dealers" element={<DealerManagement />} />
//             <Route path="listings" element={<CarListings />} />
//                   <Route path="dealerleads" element={<LeadDistribution/>} />
 
//            <Route path="brandmanager" element={<BrandManager />} />
//              <Route path="bannermanager" element={<BannerManager/>} />
//             <Route path="packages" element={<PackageManagement />} />
//             <Route path="reports" element={<ReportsAnalytics />} />
//             <Route path="payments" element={<PaymentWallet />} />
//             <Route path="settings" element={<SystemSettings />} />
//             <Route path="adminprofile" element={<AdminProfile />} />    
//             <Route path="coupon" element={<Coupon />} />
//             <Route path="LeadFeedback" element={<LeadFeedback />  } />
          
//           </Route>


//           {/* Franchise Routes */}
//           <Route path="/franchise" element={<DashboardLayout role="franchise" />}>
//             <Route path="dashboard" element={<FranchiseDashboard />} />
//               <Route path="profile" element={<Profile />} />   {/* ✅ ADD THIS */}
//             <Route path="listings" element={<ListingVerification />} />
//             <Route path="leads" element={<InquiryLeads />} />
//             <Route path="deals" element={<DealTracking />} />
//             <Route path="my-listings" element={<FranchiseMyListings />} />
//             <Route path="reports" element={<FranchiseReports />} />
//             <Route path="account" element={<FranchiseAccount />} />
//              <Route path="listing-packages" element={<ListingPackages/>} />
//             <Route path="inspections" element={<Inspections/>}/>
//              <Route path="dealers" element={<Dealers/>}/>
//                  <Route path="dealerleads" element={<FranchiseLeads/>} />
 
 
      
//           </Route>

//           {/* Dealer Routes */}
//           {/* <Route path="/dealer" element={<DashboardLayout role="dealer" />}>
//             <Route path="dashboard" element={<DealerDashboard />} />
//               <Route path="profile" element={<Profile />} />   {/* ✅ ADD THIS */}
//             {/* <Route path="marketplace" element={<LeadMarketplace />} />
//             <Route path="purchased-leads" element={<PurchasedLeads />} />
//             <Route path="my-listings" element={<DealerListings />} />
//             <Route path="wallet" element={<DealerWallet />} />
//             <Route path="analytics" element={<DealerAnalytics />} />
//             <Route path="profile" element={<DealerProfile />} />
//           </Route> */} 

//             {/* Inspection Routes */}
//               <Route path="/inspection" element={<DashboardLayout role="inspection" />}>
//                 <Route path="dashboard" element={<InspectionDashboard/>} /> {/* Abhi ke liye Franchise wala reuse kar sakte hain */}
//                 <Route path="tasks" element={<InspectionTasks/>} /> 
//                 <Route path="submit-report/:carId" element={<SubmitReport/>} />
//                 <Route path="Completedinspections" element={<CompletedInspections />} />
//                   <Route path="inspectionprofile" element={<InspectionProfile />} />
 
//               </Route>

//           {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </BrowserRouter>
//        </InspectionProvider>
//     </TooltipProvider>
//   </QueryClientProvider>
// );

// export default App;


import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import DashboardLayout from "./components/layouts/DashboardLayout";
import Profile from "./components/common/Profile";
import { InspectionProvider } from "@/context/InspectionContext";



// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import UserManagement from "./pages/admin/Users";
import FranchiseManagement from "./pages/admin/Franchises";
import DealerManagement from "./pages/admin/Dealers";
import CarListings from "./pages/admin/Listings";

import PackageManagement from "./pages/admin/Packages";
import ReportsAnalytics from "./pages/admin/Reports";
import PaymentWallet from "./pages/admin/Payments";
import SystemSettings from "./pages/admin/Settings";

// Franchise Pages
import FranchiseDashboard from "./pages/franchise/Dashboard";
import ListingVerification from "./pages/franchise/Listings";
import InquiryLeads from "./pages/franchise/Leads";
import DealTracking from "./pages/franchise/Deals";
import FranchiseMyListings from "./pages/franchise/MyListings";
import FranchiseReports from "./pages/franchise/Reports";
import FranchiseAccount from "./pages/franchise/Account";
import LeadDistribution from "./pages/franchise/LeadDistribution";
import inspections from "./pages/franchise/Inspections";



// Dealer Pages
import DealerDashboard from "./pages/dealer/Dashboard";
import LeadMarketplace from "./pages/dealer/Marketplace";
import PurchasedLeads from "./pages/dealer/PurchasedLeads";
import DealerListings from "./pages/dealer/MyListings";
import DealerWallet from "./pages/dealer/Wallet";
import DealerAnalytics from "./pages/dealer/Analytics";
import DealerProfile from "./pages/dealer/Profile";
import ListingPackages from "./pages/franchise/ListingPackages";


import InspectionTasks from "./pages/inspection/Tasks";

import SubmitReport from "./pages/inspection/pages/SubmitReport";
import CompletedInspections from "./pages/inspection/pages/CompletedInspections";
import InspectionDashboard from "./pages/inspection/InspectionDashboard";
import Inspections from "./pages/franchise/Inspections";
import AdminProfile from "./pages/admin/AdminProfile";
import InspectionProfile from "./pages/inspection/InspectionProfile";
import Dealers from "./pages/franchise/Dealers";
import BannerManager from "./pages/admin/BannerManager";
import BrandManager from "./pages/admin/BrandManager";
import FranchiseLeads from "./pages/franchise/FranchiseLeads";
import Coupon from "./pages/admin/Coupon";
import LeadFeedback from "./pages/admin/LeadFeedback";
import Notifications from "./pages/Notifications";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
        <InspectionProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<DashboardLayout role="admin" />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="profile" element={<Profile />} />   {/* ✅ ADD THIS */}
            <Route path="users" element={<UserManagement />} />
            <Route path="franchises" element={<FranchiseManagement />} />
            <Route path="dealers" element={<DealerManagement />} />
            <Route path="listings" element={<CarListings />} />
                  <Route path="dealerleads" element={<LeadDistribution/>} />
 
           <Route path="brandmanager" element={<BrandManager />} />
             <Route path="bannermanager" element={<BannerManager/>} />
            <Route path="packages" element={<PackageManagement />} />
            <Route path="reports" element={<ReportsAnalytics />} />
            <Route path="payments" element={<PaymentWallet />} />
            <Route path="settings" element={<SystemSettings />} />
            <Route path="adminprofile" element={<AdminProfile />} />    
            <Route path="coupon" element={<Coupon />} />
            <Route path="LeadFeedback" element={<LeadFeedback />  } />
            <Route path="notifications" element={<Notifications />} />
          
          </Route>


          {/* Franchise Routes */}
          <Route path="/franchise" element={<DashboardLayout role="franchise" />}>
            <Route path="dashboard" element={<FranchiseDashboard />} />
              <Route path="profile" element={<Profile />} />   {/* ✅ ADD THIS */}
            <Route path="listings" element={<ListingVerification />} />
            <Route path="leads" element={<InquiryLeads />} />
            <Route path="deals" element={<DealTracking />} />
            <Route path="my-listings" element={<FranchiseMyListings />} />
            <Route path="reports" element={<FranchiseReports />} />
            <Route path="account" element={<FranchiseAccount />} />
             <Route path="listing-packages" element={<ListingPackages/>} />
            <Route path="inspections" element={<Inspections/>}/>
             <Route path="dealers" element={<Dealers/>}/>
                 <Route path="dealerleads" element={<FranchiseLeads/>} />
            <Route path="notifications" element={<Notifications />} />
 
 
      
          </Route>

          {/* Dealer Routes */}
          {/* <Route path="/dealer" element={<DashboardLayout role="dealer" />}>
            <Route path="dashboard" element={<DealerDashboard />} />
              <Route path="profile" element={<Profile />} />   {/* ✅ ADD THIS */}
            {/* <Route path="marketplace" element={<LeadMarketplace />} />
            <Route path="purchased-leads" element={<PurchasedLeads />} />
            <Route path="my-listings" element={<DealerListings />} />
            <Route path="wallet" element={<DealerWallet />} />
            <Route path="analytics" element={<DealerAnalytics />} />
            <Route path="profile" element={<DealerProfile />} />
          </Route> */} 

            {/* Inspection Routes */}
              <Route path="/inspection" element={<DashboardLayout role="inspection" />}>
                <Route path="dashboard" element={<InspectionDashboard/>} /> {/* Abhi ke liye Franchise wala reuse kar sakte hain */}
                <Route path="tasks" element={<InspectionTasks/>} /> 
                <Route path="submit-report/:carId" element={<SubmitReport/>} />
                <Route path="Completedinspections" element={<CompletedInspections />} />
                  <Route path="inspectionprofile" element={<InspectionProfile />} />
                <Route path="notifications" element={<Notifications />} />
 
              </Route>

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
       </InspectionProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;