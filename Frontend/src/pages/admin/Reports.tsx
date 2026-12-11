// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // import { TrendingUp } from "lucide-react";

// // const ReportsAnalytics = () => {
// //   return (
// //     <div className="space-y-6">
// //       <div>
// //         <h1 className="text-3xl font-bold">Reports & Analytics</h1>
// //         <p className="text-muted-foreground mt-1">View system analytics and reports</p>
// //       </div>

// //       <Card>
// //         <CardHeader>
// //           <CardTitle className="flex items-center gap-2">
// //             <TrendingUp className="h-5 w-5" />
// //             Analytics Dashboard
// //           </CardTitle>
// //         </CardHeader>
// //         <CardContent>
// //           <p className="text-muted-foreground">Analytics interface coming soon</p>
// //         </CardContent>
// //       </Card>
// //     </div>
// //   );
// // };

// // export default ReportsAnalytics;


// import { useState } from "react";
// import {
//   TrendingUp,
//   TrendingDown,
//   BarChart3,
//   Users,
//   IndianRupee,
//   MapPin,
//   Calendar,
//   FileText,
//   FileSpreadsheet,
//   RefreshCw,
//   Filter,
//   ChevronRight,
//   Car,
//   Target,
//   Building2,
//   Package,
// } from "lucide-react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { Badge } from "@/components/ui/badge";
// import {
//   Breadcrumb,
//   BreadcrumbItem,
//   BreadcrumbLink,
//   BreadcrumbList,
//   BreadcrumbPage,
//   BreadcrumbSeparator,
// } from "@/components/ui/breadcrumb";
// import { Separator } from "@/components/ui/separator";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   PieChart,
//   Pie,
//   Cell,
//   Legend,
// } from "recharts";

// // ==================== DUMMY DATA ====================

// const kpiData = {
//   totalListings: { value: 12847, trend: 12.5, isUp: true },
//   totalLeads: { value: 8934, trend: 8.2, isUp: true },
//   totalRevenue: { value: 2456000, trend: 15.3, isUp: true },
//   activeDistricts: { value: 24, trend: 2, isUp: false },
// };

// const dailyActivityData = [
//   { date: "Jan 10", listings: 45, leads: 32 },
//   { date: "Jan 11", listings: 52, leads: 41 },
//   { date: "Jan 12", listings: 38, leads: 28 },
//   { date: "Jan 13", listings: 65, leads: 55 },
//   { date: "Jan 14", listings: 48, leads: 38 },
//   { date: "Jan 15", listings: 72, leads: 62 },
//   { date: "Jan 16", listings: 58, leads: 48 },
// ];

// const dailyActivityTable = [
//   { date: "2024-01-16", newListings: 58, approved: 52, leads: 48, revenue: 125000 },
//   { date: "2024-01-15", newListings: 72, approved: 68, leads: 62, revenue: 156000 },
//   { date: "2024-01-14", newListings: 48, approved: 45, leads: 38, revenue: 98000 },
//   { date: "2024-01-13", newListings: 65, approved: 61, leads: 55, revenue: 142000 },
//   { date: "2024-01-12", newListings: 38, approved: 35, leads: 28, revenue: 78000 },
// ];

// const districtPerformanceData = [
//   { district: "Mumbai", revenue: 580000, leads: 1250 },
//   { district: "Delhi", revenue: 520000, leads: 1120 },
//   { district: "Bangalore", revenue: 450000, leads: 980 },
//   { district: "Chennai", revenue: 380000, leads: 820 },
//   { district: "Pune", revenue: 320000, leads: 720 },
//   { district: "Hyderabad", revenue: 290000, leads: 680 },
// ];

// const districtTable = [
//   { name: "Mumbai", listings: 1850, dealers: 42, leads: 1250, revenue: 580000, isTop: true },
//   { name: "Delhi", listings: 1620, dealers: 38, leads: 1120, revenue: 520000, isTop: false },
//   { name: "Bangalore", listings: 1380, dealers: 32, leads: 980, revenue: 450000, isTop: false },
//   { name: "Chennai", listings: 1150, dealers: 28, leads: 820, revenue: 380000, isTop: false },
//   { name: "Pune", listings: 980, dealers: 24, leads: 720, revenue: 320000, isTop: false },
// ];

// const monthlyRevenueData = [
//   { month: "Aug", revenue: 1850000 },
//   { month: "Sep", revenue: 2100000 },
//   { month: "Oct", revenue: 1980000 },
//   { month: "Nov", revenue: 2350000 },
//   { month: "Dec", revenue: 2180000 },
//   { month: "Jan", revenue: 2456000 },
// ];

// const revenueDistribution = [
//   { name: "Lead Sales", value: 1520000, color: "#3b82f6" },
//   { name: "Package Purchases", value: 936000, color: "#10b981" },
// ];

// const revenueTable = [
//   { date: "2024-01-16", entity: "AutoMax Dealers", source: "Lead Package", amount: 25000, status: "completed" },
//   { date: "2024-01-16", entity: "CarZone Mumbai", source: "Premium Listing", amount: 15000, status: "completed" },
//   { date: "2024-01-15", entity: "Delhi Motors", source: "Lead Package", amount: 35000, status: "pending" },
//   { date: "2024-01-15", entity: "QuickCars Pune", source: "Featured Listing", amount: 8000, status: "completed" },
//   { date: "2024-01-14", entity: "Bangalore Autos", source: "Lead Package", amount: 45000, status: "completed" },
// ];

// const districts = ["All Districts", "Mumbai", "Delhi", "Bangalore", "Chennai", "Pune", "Hyderabad"];
// const dealers = ["All Dealers", "AutoMax Dealers", "CarZone Mumbai", "Delhi Motors", "QuickCars Pune"];
// const packages = ["All Packages", "Lead Package", "Premium Listing", "Featured Listing", "Basic Listing"];

// // ==================== COMPONENT ====================

// const Reports = () => {
//   const [dateRange, setDateRange] = useState("last7days");
//   const [selectedDistrict, setSelectedDistrict] = useState("All Districts");
//   const [selectedDealer, setSelectedDealer] = useState("All Dealers");
//   const [selectedPackage, setSelectedPackage] = useState("All Packages");
//   const [showFilters, setShowFilters] = useState(false);

//   const formatCurrency = (value: number) => {
//     return new Intl.NumberFormat("en-IN", {
//       style: "currency",
//       currency: "INR",
//       maximumFractionDigits: 0,
//     }).format(value);
//   };

//   const formatNumber = (value: number) => {
//     return new Intl.NumberFormat("en-IN").format(value);
//   };

//   const handleExportPDF = () => {
//     console.log("Exporting PDF...");
//   };

//   const handleExportExcel = () => {
//     console.log("Exporting Excel...");
//   };

//   const handleRefresh = () => {
//     console.log("Refreshing data...");
//   };

//   const resetFilters = () => {
//     setSelectedDistrict("All Districts");
//     setSelectedDealer("All Dealers");
//     setSelectedPackage("All Packages");
//     setDateRange("last7days");
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50">
//       <div className="max-w-[1600px] mx-auto p-6 space-y-6">
//         {/* ==================== HEADER SECTION ==================== */}
//         <div className="space-y-4">
//           <Breadcrumb>
//             <BreadcrumbList>
//               <BreadcrumbItem>
//                 <BreadcrumbLink href="#" className="text-muted-foreground hover:text-primary">
//                   Admin
//                 </BreadcrumbLink>
//               </BreadcrumbItem>
//               <BreadcrumbSeparator>
//                 <ChevronRight className="h-4 w-4" />
//               </BreadcrumbSeparator>
//               <BreadcrumbItem>
//                 <BreadcrumbPage className="font-medium">Reports & Analytics</BreadcrumbPage>
//               </BreadcrumbItem>
//             </BreadcrumbList>
//           </Breadcrumb>

//           <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
//             <div>
//               <h1 className="text-3xl font-bold text-foreground tracking-tight">
//                 Reports & Analytics
//               </h1>
//               <p className="text-muted-foreground mt-1">
//                 Comprehensive insights into your car marketplace performance
//               </p>
//             </div>

//             <div className="flex flex-wrap items-center gap-3">
//               {/* Date Range Selector */}
//               <Select value={dateRange} onValueChange={setDateRange}>
//                 <SelectTrigger className="w-[160px] bg-background border-border shadow-sm">
//                   <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
//                   <SelectValue />
//                 </SelectTrigger>
//                 <SelectContent className="bg-background border-border">
//                   <SelectItem value="today">Today</SelectItem>
//                   <SelectItem value="last7days">Last 7 Days</SelectItem>
//                   <SelectItem value="last30days">Last 30 Days</SelectItem>
//                   <SelectItem value="custom">Custom Range</SelectItem>
//                 </SelectContent>
//               </Select>

//               {/* Filter Toggle */}
//               <Button
//                 variant={showFilters ? "default" : "outline"}
//                 onClick={() => setShowFilters(!showFilters)}
//                 className="shadow-sm"
//               >
//                 <Filter className="h-4 w-4 mr-2" />
//                 Filters
//               </Button>

//               <Separator orientation="vertical" className="h-8 hidden sm:block" />

//               {/* Export Buttons */}
//               <Button variant="outline" onClick={handleExportPDF} className="shadow-sm">
//                 <FileText className="h-4 w-4 mr-2 text-red-500" />
//                 PDF
//               </Button>
//               <Button variant="outline" onClick={handleExportExcel} className="shadow-sm">
//                 <FileSpreadsheet className="h-4 w-4 mr-2 text-green-600" />
//                 Excel
//               </Button>
//               <Button variant="outline" size="icon" onClick={handleRefresh} className="shadow-sm">
//                 <RefreshCw className="h-4 w-4" />
//               </Button>
//             </div>
//           </div>
//         </div>

//         {/* ==================== FILTERS PANEL ==================== */}
//         {showFilters && (
//           <Card className="border-border shadow-sm bg-background/80 backdrop-blur-sm animate-fade-in">
//             <CardContent className="pt-6">
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
//                 <Select value={dateRange} onValueChange={setDateRange}>
//                   <SelectTrigger className="bg-background">
//                     <SelectValue placeholder="Date Range" />
//                   </SelectTrigger>
//                   <SelectContent className="bg-background">
//                     <SelectItem value="today">Today</SelectItem>
//                     <SelectItem value="last7days">Last 7 Days</SelectItem>
//                     <SelectItem value="last30days">Last 30 Days</SelectItem>
//                     <SelectItem value="custom">Custom Range</SelectItem>
//                   </SelectContent>
//                 </Select>

//                 <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
//                   <SelectTrigger className="bg-background">
//                     <SelectValue placeholder="Select District" />
//                   </SelectTrigger>
//                   <SelectContent className="bg-background">
//                     {districts.map((d) => (
//                       <SelectItem key={d} value={d}>
//                         {d}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>

//                 <Select value={selectedDealer} onValueChange={setSelectedDealer}>
//                   <SelectTrigger className="bg-background">
//                     <SelectValue placeholder="Select Dealer" />
//                   </SelectTrigger>
//                   <SelectContent className="bg-background">
//                     {dealers.map((d) => (
//                       <SelectItem key={d} value={d}>
//                         {d}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>

//                 <Select value={selectedPackage} onValueChange={setSelectedPackage}>
//                   <SelectTrigger className="bg-background">
//                     <SelectValue placeholder="Select Package" />
//                   </SelectTrigger>
//                   <SelectContent className="bg-background">
//                     {packages.map((p) => (
//                       <SelectItem key={p} value={p}>
//                         {p}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>

//                 <div className="flex gap-2">
//                   <Button className="flex-1">Apply</Button>
//                   <Button variant="outline" onClick={resetFilters}>
//                     Reset
//                   </Button>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         )}

//         {/* ==================== KPI SUMMARY CARDS ==================== */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           {/* Total Listings */}
//           <Card className="border-border shadow-sm hover:shadow-md transition-all duration-300 bg-gradient-to-br from-background to-blue-50/50">
//             <CardContent className="pt-6">
//               <div className="flex items-start justify-between">
//                 <div className="space-y-2">
//                   <p className="text-sm font-medium text-muted-foreground">Total Listings</p>
//                   <p className="text-3xl font-bold text-foreground">
//                     {formatNumber(kpiData.totalListings.value)}
//                   </p>
//                   <div className="flex items-center gap-1">
//                     {kpiData.totalListings.isUp ? (
//                       <TrendingUp className="h-4 w-4 text-green-600" />
//                     ) : (
//                       <TrendingDown className="h-4 w-4 text-red-500" />
//                     )}
//                     <span
//                       className={`text-sm font-medium ${
//                         kpiData.totalListings.isUp ? "text-green-600" : "text-red-500"
//                       }`}
//                     >
//                       {kpiData.totalListings.trend}%
//                     </span>
//                     <span className="text-xs text-muted-foreground">vs last period</span>
//                   </div>
//                 </div>
//                 <div className="p-3 rounded-xl bg-blue-100">
//                   <Car className="h-6 w-6 text-blue-600" />
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Total Leads */}
//           <Card className="border-border shadow-sm hover:shadow-md transition-all duration-300 bg-gradient-to-br from-background to-emerald-50/50">
//             <CardContent className="pt-6">
//               <div className="flex items-start justify-between">
//                 <div className="space-y-2">
//                   <p className="text-sm font-medium text-muted-foreground">Total Leads</p>
//                   <p className="text-3xl font-bold text-foreground">
//                     {formatNumber(kpiData.totalLeads.value)}
//                   </p>
//                   <div className="flex items-center gap-1">
//                     {kpiData.totalLeads.isUp ? (
//                       <TrendingUp className="h-4 w-4 text-green-600" />
//                     ) : (
//                       <TrendingDown className="h-4 w-4 text-red-500" />
//                     )}
//                     <span
//                       className={`text-sm font-medium ${
//                         kpiData.totalLeads.isUp ? "text-green-600" : "text-red-500"
//                       }`}
//                     >
//                       {kpiData.totalLeads.trend}%
//                     </span>
//                     <span className="text-xs text-muted-foreground">vs last period</span>
//                   </div>
//                 </div>
//                 <div className="p-3 rounded-xl bg-emerald-100">
//                   <Target className="h-6 w-6 text-emerald-600" />
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Total Revenue */}
//           <Card className="border-border shadow-sm hover:shadow-md transition-all duration-300 bg-gradient-to-br from-background to-violet-50/50">
//             <CardContent className="pt-6">
//               <div className="flex items-start justify-between">
//                 <div className="space-y-2">
//                   <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
//                   <p className="text-3xl font-bold text-foreground">
//                     {formatCurrency(kpiData.totalRevenue.value)}
//                   </p>
//                   <div className="flex items-center gap-1">
//                     {kpiData.totalRevenue.isUp ? (
//                       <TrendingUp className="h-4 w-4 text-green-600" />
//                     ) : (
//                       <TrendingDown className="h-4 w-4 text-red-500" />
//                     )}
//                     <span
//                       className={`text-sm font-medium ${
//                         kpiData.totalRevenue.isUp ? "text-green-600" : "text-red-500"
//                       }`}
//                     >
//                       {kpiData.totalRevenue.trend}%
//                     </span>
//                     <span className="text-xs text-muted-foreground">vs last period</span>
//                   </div>
//                 </div>
//                 <div className="p-3 rounded-xl bg-violet-100">
//                   <IndianRupee className="h-6 w-6 text-violet-600" />
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Active Districts */}
//           <Card className="border-border shadow-sm hover:shadow-md transition-all duration-300 bg-gradient-to-br from-background to-amber-50/50">
//             <CardContent className="pt-6">
//               <div className="flex items-start justify-between">
//                 <div className="space-y-2">
//                   <p className="text-sm font-medium text-muted-foreground">Active Districts</p>
//                   <p className="text-3xl font-bold text-foreground">
//                     {formatNumber(kpiData.activeDistricts.value)}
//                   </p>
//                   <div className="flex items-center gap-1">
//                     {kpiData.activeDistricts.isUp ? (
//                       <TrendingUp className="h-4 w-4 text-green-600" />
//                     ) : (
//                       <TrendingDown className="h-4 w-4 text-red-500" />
//                     )}
//                     <span
//                       className={`text-sm font-medium ${
//                         kpiData.activeDistricts.isUp ? "text-green-600" : "text-red-500"
//                       }`}
//                     >
//                       {kpiData.activeDistricts.trend}
//                     </span>
//                     <span className="text-xs text-muted-foreground">vs last period</span>
//                   </div>
//                 </div>
//                 <div className="p-3 rounded-xl bg-amber-100">
//                   <MapPin className="h-6 w-6 text-amber-600" />
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* ==================== DAILY ACTIVITY TRACKING ==================== */}
//         <Card className="border-border shadow-sm bg-background">
//           <CardHeader className="pb-4">
//             <div className="flex items-center gap-3">
//               <div className="p-2 rounded-lg bg-blue-100">
//                 <BarChart3 className="h-5 w-5 text-blue-600" />
//               </div>
//               <div>
//                 <CardTitle className="text-lg font-semibold">Daily Activity Tracking</CardTitle>
//                 <p className="text-sm text-muted-foreground">Listings and leads performance over time</p>
//               </div>
//             </div>
//           </CardHeader>
//           <CardContent className="space-y-6">
//             {/* Line Chart */}
//             <div className="h-[300px] w-full">
//               <ResponsiveContainer width="100%" height="100%">
//                 <LineChart data={dailyActivityData}>
//                   <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
//                   <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
//                   <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
//                   <Tooltip
//                     contentStyle={{
//                       backgroundColor: "hsl(var(--background))",
//                       border: "1px solid hsl(var(--border))",
//                       borderRadius: "8px",
//                       boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
//                     }}
//                   />
//                   <Legend />
//                   <Line
//                     type="monotone"
//                     dataKey="listings"
//                     stroke="#3b82f6"
//                     strokeWidth={2}
//                     dot={{ fill: "#3b82f6", strokeWidth: 2 }}
//                     name="Daily Listings"
//                   />
//                   <Line
//                     type="monotone"
//                     dataKey="leads"
//                     stroke="#10b981"
//                     strokeWidth={2}
//                     dot={{ fill: "#10b981", strokeWidth: 2 }}
//                     name="Daily Leads"
//                   />
//                 </LineChart>
//               </ResponsiveContainer>
//             </div>

//             {/* Activity Table */}
//             <div className="rounded-lg border border-border overflow-hidden">
//               <Table>
//                 <TableHeader>
//                   <TableRow className="bg-muted/50">
//                     <TableHead className="font-semibold">Date</TableHead>
//                     <TableHead className="font-semibold text-center">New Listings</TableHead>
//                     <TableHead className="font-semibold text-center">Approved</TableHead>
//                     <TableHead className="font-semibold text-center">Leads Generated</TableHead>
//                     <TableHead className="font-semibold text-right">Revenue</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {dailyActivityTable.map((row, index) => (
//                     <TableRow key={index} className="hover:bg-muted/30">
//                       <TableCell className="font-medium">{row.date}</TableCell>
//                       <TableCell className="text-center">{row.newListings}</TableCell>
//                       <TableCell className="text-center">{row.approved}</TableCell>
//                       <TableCell className="text-center">{row.leads}</TableCell>
//                       <TableCell className="text-right font-medium">{formatCurrency(row.revenue)}</TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </div>
//           </CardContent>
//         </Card>

//         {/* ==================== DISTRICT-WISE PERFORMANCE ==================== */}
//         <Card className="border-border shadow-sm bg-background">
//           <CardHeader className="pb-4">
//             <div className="flex items-center gap-3">
//               <div className="p-2 rounded-lg bg-emerald-100">
//                 <Building2 className="h-5 w-5 text-emerald-600" />
//               </div>
//               <div>
//                 <CardTitle className="text-lg font-semibold">District-wise Performance</CardTitle>
//                 <p className="text-sm text-muted-foreground">Revenue and leads breakdown by district</p>
//               </div>
//             </div>
//           </CardHeader>
//           <CardContent className="space-y-6">
//             {/* Bar Chart */}
//             <div className="h-[300px] w-full">
//               <ResponsiveContainer width="100%" height="100%">
//                 <BarChart data={districtPerformanceData}>
//                   <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
//                   <XAxis dataKey="district" stroke="hsl(var(--muted-foreground))" fontSize={12} />
//                   <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
//                   <Tooltip
//                     contentStyle={{
//                       backgroundColor: "hsl(var(--background))",
//                       border: "1px solid hsl(var(--border))",
//                       borderRadius: "8px",
//                       boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
//                     }}
//                     formatter={(value: number, name: string) => [
//                       name === "revenue" ? formatCurrency(value) : formatNumber(value),
//                       name === "revenue" ? "Revenue" : "Leads",
//                     ]}
//                   />
//                   <Legend />
//                   <Bar dataKey="revenue" fill="#3b82f6" name="Revenue" radius={[4, 4, 0, 0]} />
//                   <Bar dataKey="leads" fill="#10b981" name="Leads" radius={[4, 4, 0, 0]} />
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>

//             {/* District Table */}
//             <div className="rounded-lg border border-border overflow-hidden">
//               <Table>
//                 <TableHeader>
//                   <TableRow className="bg-muted/50">
//                     <TableHead className="font-semibold">District</TableHead>
//                     <TableHead className="font-semibold text-center">Total Listings</TableHead>
//                     <TableHead className="font-semibold text-center">Active Dealers</TableHead>
//                     <TableHead className="font-semibold text-center">Leads Generated</TableHead>
//                     <TableHead className="font-semibold text-right">Revenue</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {districtTable.map((row, index) => (
//                     <TableRow
//                       key={index}
//                       className={`hover:bg-muted/30 ${row.isTop ? "bg-emerald-50/50" : ""}`}
//                     >
//                       <TableCell className="font-medium">
//                         <div className="flex items-center gap-2">
//                           {row.name}
//                           {row.isTop && (
//                             <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
//                               Top Performer
//                             </Badge>
//                           )}
//                         </div>
//                       </TableCell>
//                       <TableCell className="text-center">{formatNumber(row.listings)}</TableCell>
//                       <TableCell className="text-center">{row.dealers}</TableCell>
//                       <TableCell className="text-center">{formatNumber(row.leads)}</TableCell>
//                       <TableCell className="text-right font-medium">{formatCurrency(row.revenue)}</TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </div>
//           </CardContent>
//         </Card>

//         {/* ==================== REVENUE ANALYTICS ==================== */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           {/* Monthly Revenue Line Chart */}
//           <Card className="border-border shadow-sm bg-background">
//             <CardHeader className="pb-4">
//               <div className="flex items-center gap-3">
//                 <div className="p-2 rounded-lg bg-violet-100">
//                   <TrendingUp className="h-5 w-5 text-violet-600" />
//                 </div>
//                 <div>
//                   <CardTitle className="text-lg font-semibold">Monthly Revenue Growth</CardTitle>
//                   <p className="text-sm text-muted-foreground">Revenue trend over the last 6 months</p>
//                 </div>
//               </div>
//             </CardHeader>
//             <CardContent>
//               <div className="h-[280px] w-full">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <LineChart data={monthlyRevenueData}>
//                     <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
//                     <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
//                     <YAxis
//                       stroke="hsl(var(--muted-foreground))"
//                       fontSize={12}
//                       tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
//                     />
//                     <Tooltip
//                       contentStyle={{
//                         backgroundColor: "hsl(var(--background))",
//                         border: "1px solid hsl(var(--border))",
//                         borderRadius: "8px",
//                         boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
//                       }}
//                       formatter={(value: number) => [formatCurrency(value), "Revenue"]}
//                     />
//                     <Line
//                       type="monotone"
//                       dataKey="revenue"
//                       stroke="#8b5cf6"
//                       strokeWidth={3}
//                       dot={{ fill: "#8b5cf6", strokeWidth: 2, r: 5 }}
//                       activeDot={{ r: 7, fill: "#8b5cf6" }}
//                     />
//                   </LineChart>
//                 </ResponsiveContainer>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Revenue Distribution Pie Chart */}
//           <Card className="border-border shadow-sm bg-background">
//             <CardHeader className="pb-4">
//               <div className="flex items-center gap-3">
//                 <div className="p-2 rounded-lg bg-amber-100">
//                   <Package className="h-5 w-5 text-amber-600" />
//                 </div>
//                 <div>
//                   <CardTitle className="text-lg font-semibold">Revenue Distribution</CardTitle>
//                   <p className="text-sm text-muted-foreground">Breakdown by revenue source</p>
//                 </div>
//               </div>
//             </CardHeader>
//             <CardContent>
//               <div className="h-[280px] w-full">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <PieChart>
//                     <Pie
//                       data={revenueDistribution}
//                       cx="50%"
//                       cy="50%"
//                       innerRadius={60}
//                       outerRadius={100}
//                       paddingAngle={5}
//                       dataKey="value"
//                       label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
//                       labelLine={false}
//                     >
//                       {revenueDistribution.map((entry, index) => (
//                         <Cell key={`cell-${index}`} fill={entry.color} />
//                       ))}
//                     </Pie>
//                     <Tooltip
//                       contentStyle={{
//                         backgroundColor: "hsl(var(--background))",
//                         border: "1px solid hsl(var(--border))",
//                         borderRadius: "8px",
//                         boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
//                       }}
//                       formatter={(value: number) => [formatCurrency(value), "Revenue"]}
//                     />
//                     <Legend />
//                   </PieChart>
//                 </ResponsiveContainer>
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Revenue Table */}
//         <Card className="border-border shadow-sm bg-background">
//           <CardHeader className="pb-4">
//             <div className="flex items-center gap-3">
//               <div className="p-2 rounded-lg bg-indigo-100">
//                 <IndianRupee className="h-5 w-5 text-indigo-600" />
//               </div>
//               <div>
//                 <CardTitle className="text-lg font-semibold">Revenue Transactions</CardTitle>
//                 <p className="text-sm text-muted-foreground">Recent revenue activity details</p>
//               </div>
//             </div>
//           </CardHeader>
//           <CardContent>
//             <div className="rounded-lg border border-border overflow-hidden">
//               <Table>
//                 <TableHeader>
//                   <TableRow className="bg-muted/50">
//                     <TableHead className="font-semibold">Date</TableHead>
//                     <TableHead className="font-semibold">Dealer / Franchise</TableHead>
//                     <TableHead className="font-semibold">Revenue Source</TableHead>
//                     <TableHead className="font-semibold text-right">Amount</TableHead>
//                     <TableHead className="font-semibold text-center">Status</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {revenueTable.map((row, index) => (
//                     <TableRow key={index} className="hover:bg-muted/30">
//                       <TableCell className="font-medium">{row.date}</TableCell>
//                       <TableCell>{row.entity}</TableCell>
//                       <TableCell>
//                         <Badge variant="outline" className="font-normal">
//                           {row.source}
//                         </Badge>
//                       </TableCell>
//                       <TableCell className="text-right font-semibold">{formatCurrency(row.amount)}</TableCell>
//                       <TableCell className="text-center">
//                         <Badge
//                           className={`${
//                             row.status === "completed"
//                               ? "bg-green-100 text-green-700 hover:bg-green-100"
//                               : "bg-amber-100 text-amber-700 hover:bg-amber-100"
//                           }`}
//                         >
//                           {row.status === "completed" ? "Completed" : "Pending"}
//                         </Badge>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// };

// export default Reports;

// AdminReports.tsx


import { useState, useEffect, useCallback, useMemo } from "react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";
import {
  TrendingUp, TrendingDown, IndianRupee, Car, Users, Building2,
  MessagesSquare, AlertTriangle, RefreshCw, SlidersHorizontal,
  X, RotateCcw, Calendar, Handshake, BarChart3, UserCheck,
  Package, ChevronDown, Activity, ShieldCheck,
} from "lucide-react";
import {
  getAdminReports,
  getAllFranchisesForFilter,
  AdminReportFilters,
} from "@/services/adminService";

// ── Palette ───────────────────────────────────────────────
const COLORS = ["#6366f1","#f59e0b","#10b981","#f43f5e","#8b5cf6","#06b6d4","#ec4899","#84cc16"];

// ── Helpers ───────────────────────────────────────────────
const formatINRShort = (v: number) => {
  if (!v) return "₹0";
  if (v >= 10000000) return `₹${(v / 10000000).toFixed(1)}Cr`;
  if (v >= 100000)   return `₹${(v / 100000).toFixed(1)}L`;
  if (v >= 1000)     return `₹${(v / 1000).toFixed(1)}K`;
  return `₹${v}`;
};

const timeAgo = (iso: string) => {
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  const h = Math.floor((Date.now() - new Date(iso).getTime()) / 3600000);
  if (d > 0) return `${d}d ago`;
  if (h > 0) return `${h}h ago`;
  return "Just now";
};

const toDateInput = (daysBack: number) => {
  const d = new Date();
  d.setDate(d.getDate() - daysBack);
  return d.toISOString().split("T")[0];
};

// ── Skeleton ──────────────────────────────────────────────
const Skel = ({ h = "h-28", cls = "" }: { h?: string; cls?: string }) => (
  <div className={`animate-pulse rounded-2xl bg-gradient-to-r from-slate-100 via-slate-50 to-slate-100 ${h} ${cls}`} />
);

// ── Tooltip ───────────────────────────────────────────────
const ChartTip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-100 rounded-xl shadow-xl px-4 py-3 text-xs">
      <p className="font-bold text-slate-600 mb-1.5">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }} className="font-semibold">
          {p.name}:{" "}
          {p.name?.toLowerCase().includes("revenue")
            ? formatINRShort(p.value)
            : p.value?.toLocaleString("en-IN")}
        </p>
      ))}
    </div>
  );
};

// ── KPI Card ──────────────────────────────────────────────
const KpiCard = ({
  label, value, sub, icon: Icon, color, bg, border,
}: {
  label: string; value: string | number; sub?: string;
  icon: any; color: string; bg: string; border: string;
}) => (
  <div className={`bg-white border ${border} rounded-2xl p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200`}>
    <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-3`}>
      <Icon className={`w-5 h-5 ${color}`} />
    </div>
    <p className={`text-2xl font-black ${color} leading-none mb-1`}>
      {typeof value === "number" ? value.toLocaleString("en-IN") : value}
    </p>
    <p className="text-[11px] font-semibold text-slate-500">{label}</p>
    {sub && <p className="text-[10px] text-slate-400 mt-0.5">{sub}</p>}
  </div>
);

// ── Status pill ───────────────────────────────────────────
const SP: Record<string, string> = {
  live:                 "bg-emerald-50 text-emerald-700 border-emerald-200",
  sold:                 "bg-indigo-50 text-indigo-700 border-indigo-200",
  approved:             "bg-blue-50 text-blue-700 border-blue-200",
  pending_verification: "bg-amber-50 text-amber-700 border-amber-200",
  rejected:             "bg-red-50 text-red-700 border-red-200",
  pending:              "bg-amber-50 text-amber-700 border-amber-200",
  contacted:            "bg-blue-50 text-blue-700 border-blue-200",
  converted:            "bg-violet-50 text-violet-700 border-violet-200",
  closed:               "bg-slate-50 text-slate-500 border-slate-200",
};
const StatusPill = ({ s }: { s: string }) => (
  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${SP[s] ?? "bg-slate-50 text-slate-500 border-slate-200"}`}>
    {s.replace("_", " ")}
  </span>
);

// ── Default filters ───────────────────────────────────────
const DEFAULTS: AdminReportFilters = {
  dateFrom: "", dateTo: "", franchiseId: "", cityId: "", status: "all", groupBy: "month",
};

// ══════════════════════════════════════════════════════════
const Reports = () => {
  const [data, setData]               = useState<any>(null);
  const [loading, setLoading]         = useState(true);
  const [refreshing, setRefreshing]   = useState(false);
  const [error, setError]             = useState<string | null>(null);
  const [filters, setFilters]         = useState<AdminReportFilters>(DEFAULTS);
  const [panelOpen, setPanelOpen]     = useState(false);
  const [franchiseList, setFranchiseList] = useState<any[]>([]);
  const [activeChart, setActiveChart] = useState<"revenue" | "listings" | "inquiries">("revenue");

  // Load franchise list for dropdown filter
  useEffect(() => {
    getAllFranchisesForFilter()
      .then(res => { if (res?.success) setFranchiseList(res.data ?? []); })
      .catch(() => {}); // silent fail — filter will just be empty
  }, []);

  const fetchData = useCallback(async (silent = false) => {
    if (!silent) setLoading(true); else setRefreshing(true);
    setError(null);
    try {
      const res = await getAdminReports(filters);
      if (res?.success) setData(res);
      else throw new Error(res?.message || "Unknown error");
    } catch (e: any) {
      setError(e?.message || "Failed to load reports");
    } finally {
      setLoading(false); setRefreshing(false);
    }
  }, [filters]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const set = (k: keyof AdminReportFilters, v: string) =>
    setFilters(p => ({ ...p, [k]: v }));

  const activeCount = useMemo(() => {
    let c = 0;
    if (filters.dateFrom)                      c++;
    if (filters.dateTo)                        c++;
    if (filters.franchiseId)                   c++;
    if (filters.status && filters.status !== "all") c++;
    return c;
  }, [filters]);

  const chartData = useMemo(() => {
    if (!data) return [];
    if (activeChart === "revenue")   return data.charts?.revenueTrend   ?? [];
    if (activeChart === "listings")  return data.charts?.listingsTrend  ?? [];
    if (activeChart === "inquiries") return data.charts?.inquiryTrend   ?? [];
    return [];
  }, [data, activeChart]);

  // ── Loading skeleton ──────────────────────────────────
  if (loading) return (
    <div className="min-h-screen bg-slate-50/40 p-6 space-y-6">
      <div className="flex justify-between items-center">
        <Skel h="h-10" cls="w-60" />
        <Skel h="h-10" cls="w-44" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array(8).fill(0).map((_, i) => <Skel key={i} h="h-28" />)}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <Skel h="h-24" /> <Skel h="h-24" />
      </div>
      <div className="grid lg:grid-cols-3 gap-5">
        <Skel h="h-72" cls="lg:col-span-2" /> <Skel h="h-72" />
      </div>
      <div className="grid lg:grid-cols-2 gap-5">
        <Skel h="h-64" /> <Skel h="h-64" />
      </div>
    </div>
  );

  if (error && !data) return (
    <div className="min-h-screen bg-slate-50/40 flex items-center justify-center">
      <div className="text-center space-y-4 bg-white rounded-2xl p-8 shadow-sm border border-slate-100 max-w-xs">
        <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-7 h-7 text-red-400" />
        </div>
        <p className="text-sm text-slate-500 font-medium">{error}</p>
        <button onClick={() => fetchData()}
          className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 transition-colors">
          Retry
        </button>
      </div>
    </div>
  );

  const kpi = data?.kpi ?? {};
  const lb  = data?.listingBreakdown ?? {};
  const ib  = data?.inquiryBreakdown ?? {};

  return (
    <div className="min-h-screen bg-slate-50/40">

      {/* ── Sticky Header ──────────────────────────────── */}
      <div className="sticky top-0 z-30 bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-[0_1px_12px_rgba(0,0,0,0.04)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-sm">
              <BarChart3 className="text-white w-4 h-4" />
            </div>
            <div>
              <h1 className="text-[15px] font-black text-slate-900 tracking-tight leading-none">Admin Reports</h1>
              <p className="text-[11px] text-slate-400 mt-0.5">Platform-wide analytics</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* GroupBy toggle */}
            <div className="hidden sm:flex rounded-xl border border-slate-200 overflow-hidden text-[11px] font-bold">
              {(["month","day"] as const).map(g => (
                <button key={g}
                  onClick={() => set("groupBy", g)}
                  className={`px-3 py-2 capitalize transition-colors ${filters.groupBy === g ? "bg-indigo-600 text-white" : "text-slate-500 hover:bg-slate-50"}`}
                >{g}</button>
              ))}
            </div>

            {/* Filter toggle */}
            <button
              onClick={() => setPanelOpen(p => !p)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-[13px] font-semibold transition-all ${
                panelOpen || activeCount > 0
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Filters</span>
              {activeCount > 0 && (
                <span className="bg-white/30 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full">
                  {activeCount}
                </span>
              )}
            </button>

            {/* Refresh */}
            <button onClick={() => fetchData(true)} disabled={refreshing}
              className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center transition-colors">
              <RefreshCw className={`w-4 h-4 text-slate-400 ${refreshing ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">

        {/* ── Filter Panel ─────────────────────────────── */}
        {panelOpen && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[12px] font-black text-slate-500 uppercase tracking-widest">Filters</h3>
              <div className="flex gap-2 items-center">
                {activeCount > 0 && (
                  <button onClick={() => setFilters(DEFAULTS)}
                    className="flex items-center gap-1.5 text-[12px] font-semibold text-red-500 hover:text-red-700 px-3 py-1.5 rounded-lg border border-red-100 hover:bg-red-50 transition-all">
                    <RotateCcw className="w-3 h-3" /> Reset
                  </button>
                )}
                <button onClick={() => setPanelOpen(false)}
                  className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50">
                  <X className="w-3.5 h-3.5 text-slate-400" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Date From */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> From
                </label>
                <input type="date" value={filters.dateFrom}
                  onChange={e => set("dateFrom", e.target.value)}
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-300" />
              </div>

              {/* Date To */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> To
                </label>
                <input type="date" value={filters.dateTo}
                  onChange={e => set("dateTo", e.target.value)}
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-300" />
              </div>

              {/* Franchise dropdown — from getAllFranchises */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1">
                  <Building2 className="w-3 h-3" /> Franchise
                </label>
                <select value={filters.franchiseId}
                  onChange={e => set("franchiseId", e.target.value)}
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-300">
                  <option value="">All Franchises</option>
                  {franchiseList.map(f => (
                    <option key={f._id} value={f._id}>
                      {f.franchiseName || f.fullName || f._id}
                    </option>
                  ))}
                </select>
              </div>

              {/* Status */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Car Status</label>
                <select value={filters.status}
                  onChange={e => set("status", e.target.value)}
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-300">
                  <option value="all">All Status</option>
                  <option value="pending_verification">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="live">Live</option>
                  <option value="sold">Sold</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>

            {/* Quick date presets */}
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-100 items-center">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Quick:</span>
              {[
                { label: "Today",  days: 0  },
                { label: "7 Days", days: 7  },
                { label: "30 Days",days: 30 },
                { label: "3 Months",days:90 },
                { label: "6 Months",days:180},
                { label: "1 Year", days: 365},
              ].map(({ label, days }) => (
                <button key={label}
                  onClick={() => {
                    const to   = new Date().toISOString().split("T")[0];
                    const from = toDateInput(days);
                    setFilters(p => ({ ...p, dateFrom: from, dateTo: to }));
                  }}
                  className="px-3 py-1.5 text-[11px] font-bold rounded-lg border border-slate-200 text-slate-600 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-700 transition-all"
                >{label}</button>
              ))}
              <button
                onClick={() => { fetchData(true); setPanelOpen(false); }}
                className="ml-auto px-5 py-2 bg-indigo-600 text-white text-[13px] font-bold rounded-xl hover:bg-indigo-700 transition-colors"
              >Apply</button>
            </div>

            {/* Active pills */}
            {activeCount > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {filters.dateFrom && (
                  <span className="flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                    From: {filters.dateFrom}
                    <button onClick={() => set("dateFrom", "")}><X className="w-3 h-3" /></button>
                  </span>
                )}
                {filters.dateTo && (
                  <span className="flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                    To: {filters.dateTo}
                    <button onClick={() => set("dateTo", "")}><X className="w-3 h-3" /></button>
                  </span>
                )}
                {filters.franchiseId && (
                  <span className="flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-violet-50 text-violet-700 border border-violet-100">
                    {franchiseList.find(f => f._id === filters.franchiseId)?.franchiseName || "Franchise"}
                    <button onClick={() => set("franchiseId", "")}><X className="w-3 h-3" /></button>
                  </span>
                )}
                {filters.status && filters.status !== "all" && (
                  <span className="flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-100">
                    {filters.status}
                    <button onClick={() => set("status", "all")}><X className="w-3 h-3" /></button>
                  </span>
                )}
              </div>
            )}
          </div>
        )}

        {/* ── KPI Cards ─────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          <KpiCard label="Total Revenue"    value={formatINRShort(kpi.totalRevenue ?? 0)}
            icon={IndianRupee} color="text-emerald-600" bg="bg-emerald-50" border="border-emerald-100"
            sub={`Avg ${formatINRShort(kpi.avgSalePrice ?? 0)} / car`} />
          <KpiCard label="Cars Sold"        value={kpi.totalCarsSold ?? 0}
            icon={Handshake} color="text-indigo-600" bg="bg-indigo-50" border="border-indigo-100"
            sub={`${kpi.conversionRate ?? 0}% conversion rate`} />
          <KpiCard label="Total Listings"   value={kpi.totalCars ?? 0}
            icon={Car} color="text-sky-600" bg="bg-sky-50" border="border-sky-100"
            sub={`${lb.live ?? 0} live · ${lb.pending_verification ?? 0} pending`} />
          <KpiCard label="Inquiries"        value={kpi.totalInquiries ?? 0}
            icon={MessagesSquare} color="text-violet-600" bg="bg-violet-50" border="border-violet-100"
            sub={`${ib.pending ?? 0} pending · ${ib.converted ?? 0} converted`} />
          <KpiCard label="Registered Users" value={kpi.totalUsers ?? 0}
            icon={Users} color="text-teal-600" bg="bg-teal-50" border="border-teal-100" />
          <KpiCard label="Active Dealers"   value={kpi.totalDealers ?? 0}
            icon={UserCheck} color="text-orange-600" bg="bg-orange-50" border="border-orange-100" />
          {/* ── FRANCHISE COUNT from getAllFranchises API ── */}
          <KpiCard label="Franchises"       value={kpi.totalFranchises ?? 0}
            icon={Building2} color="text-pink-600" bg="bg-pink-50" border="border-pink-100"
            sub={`${kpi.activeFranchises ?? 0} active`} />
          <KpiCard label="Pending Actions"  value={kpi.pendingApprovals?.total ?? 0}
            icon={AlertTriangle} color="text-red-600" bg="bg-red-50" border="border-red-100"
            sub={`${kpi.pendingApprovals?.cars ?? 0} cars · ${kpi.pendingApprovals?.dealers ?? 0} dealers`} />
        </div>

        {/* ── Breakdown Strips ─────────────────────────── */}
        <div className="grid md:grid-cols-2 gap-4">

          {/* Listing breakdown */}
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
            <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
              <Car className="w-3.5 h-3.5" /> Listing Status
            </h3>
            <div className="grid grid-cols-5 gap-2 mb-3">
              {[
                { label:"Pending",  v: lb.pending_verification??0, c:"text-amber-600",   bg:"bg-amber-50"   },
                { label:"Approved", v: lb.approved??0,             c:"text-blue-600",    bg:"bg-blue-50"    },
                { label:"Live",     v: lb.live??0,                 c:"text-emerald-600", bg:"bg-emerald-50" },
                { label:"Sold",     v: lb.sold??0,                 c:"text-indigo-600",  bg:"bg-indigo-50"  },
                { label:"Rejected", v: lb.rejected??0,             c:"text-red-600",     bg:"bg-red-50"     },
              ].map(s => (
                <div key={s.label} className={`${s.bg} rounded-xl p-3 text-center`}>
                  <p className={`text-xl font-black ${s.c}`}>{s.v}</p>
                  <p className="text-[9px] font-bold text-slate-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            {/* Progress bar */}
            <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden flex">
              {[
                { v: lb.pending_verification??0, c:"bg-amber-400"   },
                { v: lb.approved??0,             c:"bg-blue-400"    },
                { v: lb.live??0,                 c:"bg-emerald-400" },
                { v: lb.sold??0,                 c:"bg-indigo-400"  },
                { v: lb.rejected??0,             c:"bg-red-400"     },
              ].map((s, i) => s.v > 0 && (
                <div key={i} className={`${s.c} h-full`}
                  style={{ width: `${(s.v / Math.max(lb.total, 1)) * 100}%` }} />
              ))}
            </div>
          </div>

          {/* Inquiry breakdown */}
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
            <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
              <MessagesSquare className="w-3.5 h-3.5" /> Inquiry Status
            </h3>
            <div className="grid grid-cols-4 gap-2 mb-3">
              {[
                { label:"Pending",   v: ib.pending??0,   c:"text-amber-600",  bg:"bg-amber-50"  },
                { label:"Contacted", v: ib.contacted??0, c:"text-blue-600",   bg:"bg-blue-50"   },
                { label:"Converted", v: ib.converted??0, c:"text-emerald-600",bg:"bg-emerald-50"},
                { label:"Closed",    v: ib.closed??0,    c:"text-slate-600",  bg:"bg-slate-50"  },
              ].map(s => (
                <div key={s.label} className={`${s.bg} rounded-xl p-3 text-center`}>
                  <p className={`text-xl font-black ${s.c}`}>{s.v}</p>
                  <p className="text-[9px] font-bold text-slate-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden flex">
              {[
                { v: ib.pending??0,   c:"bg-amber-400"   },
                { v: ib.contacted??0, c:"bg-blue-400"    },
                { v: ib.converted??0, c:"bg-emerald-400" },
                { v: ib.closed??0,    c:"bg-slate-300"   },
              ].map((s, i) => s.v > 0 && (
                <div key={i} className={`${s.c} h-full`}
                  style={{ width: `${(s.v / Math.max(ib.total, 1)) * 100}%` }} />
              ))}
            </div>
          </div>
        </div>

        {/* ── Trend Chart + Fuel Pie ────────────────────── */}
        <div className="grid lg:grid-cols-3 gap-5">

          {/* Area chart */}
          <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl p-6 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-[13px] font-black text-slate-800">Trends</h3>
              <div className="flex rounded-xl border border-slate-200 overflow-hidden text-[11px] font-bold">
                {(["revenue","listings","inquiries"] as const).map(t => (
                  <button key={t} onClick={() => setActiveChart(t)}
                    className={`px-3 py-1.5 capitalize transition-colors ${activeChart === t ? "bg-indigo-600 text-white" : "text-slate-500 hover:bg-slate-50"}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            {chartData.length === 0 ? (
              <div className="h-52 flex items-center justify-center text-sm text-slate-400">No data for selected range</div>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}    />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="label" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false}
                    tickFormatter={activeChart === "revenue" ? formatINRShort : undefined} />
                  <Tooltip content={<ChartTip />} />
                  <Area type="monotone"
                    dataKey={activeChart === "revenue" ? "revenue" : "count"}
                    name={activeChart === "revenue" ? "Revenue" : activeChart === "listings" ? "Listings" : "Inquiries"}
                    stroke="#6366f1" strokeWidth={2.5} fill="url(#grad1)"
                    dot={{ fill: "#6366f1", r: 3 }} />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Fuel pie */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
            <h3 className="text-[13px] font-black text-slate-800 mb-5">Fuel Types</h3>
            {(data?.charts?.fuelBreakdown ?? []).length > 0 ? (
              <>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie data={data.charts.fuelBreakdown} cx="50%" cy="50%"
                      innerRadius={40} outerRadius={65} dataKey="value" paddingAngle={3}>
                      {data.charts.fuelBreakdown.map((_: any, i: number) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v: any) => [v, "Cars"]} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-1.5 mt-1">
                  {data.charts.fuelBreakdown.map((f: any, i: number) => (
                    <div key={f.name} className="flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                        <span className="text-slate-600 font-medium">{f.name}</span>
                      </div>
                      <span className="font-black text-slate-800">{f.value}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="h-52 flex items-center justify-center text-sm text-slate-400">No data</div>
            )}
          </div>
        </div>

        {/* ── Brand chart + Top Franchises ─────────────── */}
        <div className="grid lg:grid-cols-2 gap-5">

          {/* Brand bar chart */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
            <h3 className="text-[13px] font-black text-slate-800 mb-5">Brand Popularity</h3>
            {(data?.charts?.brandBreakdown ?? []).length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={data.charts.brandBreakdown} layout="vertical" barSize={14}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize:10, fill:"#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis dataKey="name" type="category" width={64} tick={{ fontSize:10, fill:"#64748b" }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTip />} />
                  <Bar dataKey="value" name="Listings" radius={[0,6,6,0]}>
                    {data.charts.brandBreakdown.map((_: any, i: number) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-52 flex items-center justify-center text-sm text-slate-400">No data</div>
            )}
          </div>

          {/* Top franchises by revenue */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
            <h3 className="text-[13px] font-black text-slate-800 mb-5">Top Franchises · Revenue</h3>
            <div className="space-y-3">
              {(data?.charts?.topFranchisesByRevenue ?? []).slice(0, 6).length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-8">No data</p>
              ) : (data?.charts?.topFranchisesByRevenue ?? []).slice(0, 6).map((f: any, i: number) => {
                const max = data.charts.topFranchisesByRevenue[0]?.totalRevenue || 1;
                const pct = Math.round((f.totalRevenue / max) * 100);
                return (
                  <div key={i}>
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="font-semibold text-slate-700 truncate max-w-[55%]">{f.franchiseName}</span>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className="text-slate-400">{f.carsSold} sold</span>
                        <span className="font-black text-slate-900">{formatINRShort(f.totalRevenue)}</span>
                      </div>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all"
                        style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Recent Activity ───────────────────────────── */}
        <div className="grid lg:grid-cols-3 gap-5 pb-6">

          {/* Recent Cars */}
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
            <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-4">Recent Listings</h3>
            <div className="space-y-1">
              {(data?.recent?.cars ?? []).length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-6">No listings</p>
              ) : (data.recent.cars).map((car: any) => (
                <div key={car._id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-sky-50 flex items-center justify-center flex-shrink-0">
                    <Car className="w-4 h-4 text-sky-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-semibold text-slate-800 truncate">
                      {car.brand?.name} {car.model?.name} {car.year}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {car.city?.name} · {timeAgo(car.createdAt)}
                    </p>
                  </div>
                  <StatusPill s={car.status} />
                </div>
              ))}
            </div>
          </div>

          {/* Recent Users */}
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
            <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-4">Recent Users</h3>
            <div className="space-y-1">
              {(data?.recent?.users ?? []).length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-6">No users</p>
              ) : (data.recent.users).map((u: any) => (
                <div key={u._id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-[11px] font-black flex-shrink-0">
                    {u.fullName?.[0]?.toUpperCase() ?? "?"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-semibold text-slate-800 truncate">{u.fullName}</p>
                    <p className="text-[10px] text-slate-400">{u.role} · {timeAgo(u.createdAt)}</p>
                  </div>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${u.isActive ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                    {u.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Inquiries */}
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
            <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-4">Recent Inquiries</h3>
            <div className="space-y-1">
              {(data?.recent?.inquiries ?? []).length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-6">No inquiries</p>
              ) : (data.recent.inquiries).map((inq: any) => (
                <div key={inq._id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-violet-50 border border-violet-100 flex items-center justify-center flex-shrink-0">
                    <MessagesSquare className="w-4 h-4 text-violet-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-semibold text-slate-800 truncate">
                      {inq.buyer?.fullName || inq.buyerName}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">
                      {inq.car?.brand?.name} {inq.car?.model?.name} · {timeAgo(inq.createdAt)}
                    </p>
                  </div>
                  <StatusPill s={inq.status} />
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Reports;