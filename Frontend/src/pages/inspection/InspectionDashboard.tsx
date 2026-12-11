
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   ClipboardList, CheckCircle2, Clock, Activity, TrendingUp,
//   ArrowRight, Zap, ShieldCheck
// } from "lucide-react";
// import { Card, CardContent } from "@/components/ui/card";
// import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from "recharts";
// import { motion } from "framer-motion";
// import { getinspectionDashboardStats } from "@/services/inspectionService.js";

// const chartColors = {
//   completed: "#10B981",
//   pending: "#F59E0B",
//   reinspection: "#F43F5E",
// };

// const InspectionDashboard = () => {
//   const navigate = useNavigate();
//   const [data, setData] = useState({
//     totalTasks: 0,
//     pendingTasks: 0,
//     completedTasks: 0,
//     reInspectionTasks: 0,
//   });

//   useEffect(() => {
//     const fetchStats = async () => {
//       const res = await getinspectionDashboardStats();
//       if (res?.success) setData(res.data);
//     };
//     fetchStats();
//   }, []);

//   const total = data.totalTasks || 1;
  
//   // Data for the Animated Donut
//   const donutData = [
//     { name: "Completed", value: data.completedTasks, color: chartColors.completed },
//     { name: "Pending", value: data.pendingTasks, color: chartColors.pending },
//     { name: "Others", value: data.reInspectionTasks, color: chartColors.reinspection },
//   ];

//   const graphData = [
//     { name: "Mon", count: Math.floor(data.completedTasks * 0.4) },
//     { name: "Tue", count: Math.floor(data.completedTasks * 0.6) },
//     { name: "Wed", count: Math.floor(data.completedTasks * 0.5) },
//     { name: "Thu", count: Math.floor(data.completedTasks * 0.8) },
//     { name: "Fri", count: data.completedTasks },
//   ];

//   return (
//     <div className="p-8 space-y-10 bg-[#fbfcfd] min-h-screen font-sans">
      
//       {/* ---------- TOP NAVIGATION-LIKE HEADER ---------- */}
//       <div className="flex justify-between items-center">
//         <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
//           <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
//             <div className="p-2 bg-indigo-600 rounded-lg"><Activity className="text-white w-6 h-6" /></div>
//             INSPECTION <span className="text-indigo-600">HUB</span>
//           </h2>
//         </motion.div>
        
//         <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm">
//             <div className="flex -space-x-2">
//                 {[1, 2, 3].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" />)}
//             </div>
//             <p className="text-xs font-bold text-slate-500 mr-2">Active Inspectors</p>
//         </div>
//       </div>

//       {/* ---------- MAIN CONTENT GRID ---------- */}
//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
//         {/* LEFT: TREND & STATS (8 Columns) */}
//         <div className="lg:col-span-8 space-y-10">
          
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {[
//               { title: "Assignments", val: data.totalTasks, color: "indigo" },
//               { title: "Pending", val: data.pendingTasks, color: "amber", path: "/inspection/tasks" },
//               { title: "Verified", val: data.completedTasks, color: "emerald", path: "/inspection/Completedinspections" }
//             ].map((s, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: i * 0.1 }}
//                 whileHover={{ scale: 1.02 }}
//                 onClick={() => s.path && navigate(s.path)}
//                 className={`p-6 rounded-[32px] bg-white border border-slate-100 shadow-sm cursor-pointer hover:shadow-xl hover:shadow-indigo-50 transition-all`}
//               >
//                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{s.title}</p>
//                 <h3 className={`text-4xl font-black text-${s.color}-600 tracking-tighter`}>{s.val}</h3>
//               </motion.div>
//             ))}
//           </div>

//           {/* PERFORMANCE WAVE */}
//           <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
//             <div className="flex justify-between items-center mb-10">
//                 <h3 className="font-bold text-slate-800 flex items-center gap-2">
//                     <TrendingUp className="w-5 h-5 text-indigo-500" /> Activity Flow
//                 </h3>
//                 <span className="text-[10px] font-bold bg-slate-50 px-3 py-1 rounded-full text-slate-500 uppercase">Last 5 Days</span>
//             </div>
//             <div className="h-[300px]">
//               <ResponsiveContainer width="100%" height="100%">
//                 <AreaChart data={graphData}>
//                   <defs>
//                     <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
//                       <stop offset="5%" stopColor="#6366F1" stopOpacity={0.1}/>
//                       <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
//                     </linearGradient>
//                   </defs>
//                   <XAxis dataKey="name" hide />
//                   <Tooltip contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }} />
//                   <Area type="monotone" dataKey="count" stroke="#6366F1" strokeWidth={5} fill="url(#colorCount)" animationDuration={2000} />
//                 </AreaChart>
//               </ResponsiveContainer>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT: THE CIRCULAR ANIMATION (4 Columns) */}
//         <div className="lg:col-span-4 flex flex-col items-center justify-center space-y-8">
          
//           {/* THE FLOATING CIRCLE TERMINAL */}
//           <div className="relative w-full aspect-square flex items-center justify-center">
            
//             {/* Outer Spinning Border */}
//             <motion.div 
//               animate={{ rotate: 360 }}
//               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
//               className="absolute w-full h-full rounded-full border-2 border-dashed border-slate-200"
//             />
            
//             {/* Animated Donut Chart */}
//             <div className="w-72 h-72">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <PieChart>
//                     <Pie
//                       data={donutData}
//                       innerRadius={80}
//                       outerRadius={110}
//                       paddingAngle={8}
//                       dataKey="value"
//                       stroke="none"
//                       animationBegin={0}
//                       animationDuration={1500}
//                     >
//                       {donutData.map((entry, index) => (
//                         <Cell 
//                             key={`cell-${index}`} 
//                             fill={entry.color} 
//                             className="hover:opacity-80 transition-opacity cursor-pointer"
//                             style={{ filter: `drop-shadow(0 0 12px ${entry.color}88)` }}
//                         />
//                       ))}
//                     </Pie>
//                   </PieChart>
//                 </ResponsiveContainer>
//             </div>

//             {/* Center Content */}
//             <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
//                 <motion.div 
//                     initial={{ scale: 0 }}
//                     animate={{ scale: 1 }}
//                     className="bg-white shadow-2xl w-32 h-32 rounded-full flex flex-col items-center justify-center border border-slate-50"
//                 >
//                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Total</p>
//                     <h4 className="text-4xl font-black text-slate-900 leading-none">{data.totalTasks}</h4>
//                     <span className="text-[8px] font-bold text-indigo-500 mt-1 uppercase">Assignments</span>
//                 </motion.div>
//             </div>
//           </div>

//           {/* LABEL LEGEND (Bina box ke) */}
//           <div className="w-full space-y-4 px-4">
//               {[
//                 { label: "Completed", val: data.completedTasks, color: "bg-emerald-500", text: "text-emerald-600" },
//                 { label: "Pending", val: data.pendingTasks, color: "bg-amber-500", text: "text-amber-600" },
//                 { label: "Re-Inspection", val: data.reInspectionTasks, color: "bg-red-500", text: "text-red-600" }
//               ].map((item, i) => (
//                 <motion.div 
//                     key={i} 
//                     initial={{ opacity: 0, x: 20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: 0.5 + (i * 0.1) }}
//                     className="flex items-center justify-between group cursor-default"
//                 >
//                     <div className="flex items-center gap-3">
//                         <div className={`w-3 h-3 rounded-full ${item.color} shadow-lg`} />
//                         <span className="text-xs font-bold text-slate-500 group-hover:text-slate-900 transition-colors">{item.label}</span>
//                     </div>
//                     <span className={`text-sm font-black ${item.text}`}>{item.val}</span>
//                 </motion.div>
//               ))}
//           </div>

//           {/* Quick Action Button */}
//           <motion.button
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             onClick={() => navigate("/inspection/tasks")}
//             className="w-full py-4 bg-slate-900 text-white rounded-[24px] font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-slate-200 flex items-center justify-center gap-3 group"
//           >
//             Launch Task Manager
//             <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
//           </motion.button>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default InspectionDashboard;


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   ClipboardList, CheckCircle2, Clock, AlertTriangle,
//   TrendingUp, ArrowRight, Activity, Users, BarChart3,
//   ChevronRight, Zap, Eye
// } from "lucide-react";
// import { Card, CardContent } from "@/components/ui/card";
// import {
//   AreaChart, Area, XAxis, YAxis, Tooltip,
//   ResponsiveContainer, PieChart, Pie, Cell,
//   BarChart, Bar, CartesianGrid
// } from "recharts";
// import { motion } from "framer-motion";

// // ── Mock Data ──
// const mockStats = {
//   totalTasks: 248,
//   pendingTasks: 67,
//   completedTasks: 156,
//   reInspectionTasks: 25,
// };

// const weeklyTrend = [
//   { day: "Mon", completed: 18, pending: 8 },
//   { day: "Tue", completed: 24, pending: 5 },
//   { day: "Wed", completed: 20, pending: 12 },
//   { day: "Thu", completed: 32, pending: 6 },
//   { day: "Fri", completed: 28, pending: 9 },
//   { day: "Sat", completed: 22, pending: 4 },
//   { day: "Sun", completed: 12, pending: 3 },
// ];

// const monthlyData = [
//   { month: "Jan", tasks: 180 },
//   { month: "Feb", tasks: 210 },
//   { month: "Mar", tasks: 195 },
//   { month: "Apr", tasks: 248 },
// ];

// const recentInspections = [
//   { id: "INS-1024", site: "Tower A - Floor 12", status: "completed", time: "2 hrs ago" },
//   { id: "INS-1023", site: "Building B - Basement", status: "pending", time: "3 hrs ago" },
//   { id: "INS-1022", site: "Tower C - Roof", status: "reinspection", time: "5 hrs ago" },
//   { id: "INS-1021", site: "Block D - Parking", status: "completed", time: "6 hrs ago" },
//   { id: "INS-1020", site: "Tower A - Floor 5", status: "pending", time: "8 hrs ago" },
// ];

// // ── Animations ──
// const fadeUp = {
//   hidden: { opacity: 0, y: 20 },
//   visible: (i: number) => ({
//     opacity: 1, y: 0,
//     transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }
//   }),
// };

// const statusColor: Record<string, string> = {
//   completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
//   pending: "bg-amber-50 text-amber-700 border-amber-200",
//   reinspection: "bg-rose-50 text-rose-700 border-rose-200",
// };

// const statusIcon: Record<string, typeof CheckCircle2> = {
//   completed: CheckCircle2,
//   pending: Clock,
//   reinspection: AlertTriangle,
// };

// const InspectionDashboard = () => {
//   const navigate = useNavigate();
//   const data = mockStats;

//   const donutData = [
//     { name: "Completed", value: data.completedTasks, color: "hsl(160, 84%, 39%)" },
//     { name: "Pending", value: data.pendingTasks, color: "hsl(38, 92%, 50%)" },
//     { name: "Re-inspection", value: data.reInspectionTasks, color: "hsl(350, 89%, 60%)" },
//   ];

//   const completionRate = Math.round((data.completedTasks / data.totalTasks) * 100);

//   const statCards = [
//     {
//       title: "Total Assignments",
//       value: data.totalTasks,
//       icon: ClipboardList,
//       gradient: "from-primary/10 to-primary/5",
//       iconBg: "bg-primary/15 text-primary",
//       change: "+12%",
//     },
//     {
//       title: "Pending Tasks",
//       value: data.pendingTasks,
//       icon: Clock,
//       gradient: "from-amber-50 to-orange-50/50",
//       iconBg: "bg-amber-100 text-amber-600",
//       change: "-8%",
//       path: "/inspection/tasks",
//     },
//     {
//       title: "Completed",
//       value: data.completedTasks,
//       icon: CheckCircle2,
//       gradient: "from-emerald-50 to-green-50/50",
//       iconBg: "bg-emerald-100 text-emerald-600",
//       change: "+23%",
//       path: "/inspection/Completedinspections",
//     },
//     {
//       title: "Re-inspection",
//       value: data.reInspectionTasks,
//       icon: AlertTriangle,
//       gradient: "from-rose-50 to-pink-50/50",
//       iconBg: "bg-rose-100 text-rose-600",
//       change: "+3%",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-background">
//       {/* ── Header ── */}
//       <motion.header
//         initial={{ opacity: 0, y: -10 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="sticky top-0 z-50 backdrop-blur-xl bg-card/80 border-b border-border"
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
//           <div className="flex items-center gap-3">
//             <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
//               <Zap className="w-5 h-5 text-primary-foreground" />
//             </div>
//             <div>
//               <h1 className="text-lg font-bold text-foreground tracking-tight">Inspection Hub</h1>
//               <p className="text-[11px] text-muted-foreground -mt-0.5">Operations Dashboard</p>
//             </div>
//           </div>
//           <div className="flex items-center gap-3">
//             <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200">
//               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
//               <span className="text-xs font-medium text-emerald-700">System Active</span>
//             </div>
//             <div className="flex -space-x-2">
//               {[0,1,2].map(i => (
//                 <div key={i} className="w-8 h-8 rounded-full bg-muted border-2 border-card flex items-center justify-center">
//                   <Users className="w-3.5 h-3.5 text-muted-foreground" />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </motion.header>

//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
//         {/* ── Stat Cards ── */}
//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
//           {statCards.map((s, i) => (
//             <motion.div
//               key={s.title}
//               custom={i}
//               initial="hidden"
//               animate="visible"
//               variants={fadeUp}
//             >
//               <Card
//                 className={`border-0 shadow-sm hover:shadow-md transition-all cursor-pointer bg-gradient-to-br ${s.gradient}`}
//                 onClick={() => s.path && navigate(s.path)}
//               >
//                 <CardContent className="p-5">
//                   <div className="flex items-start justify-between mb-3">
//                     <div className={`w-10 h-10 rounded-xl ${s.iconBg} flex items-center justify-center`}>
//                       <s.icon className="w-5 h-5" />
//                     </div>
//                     <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
//                       {s.change}
//                     </span>
//                   </div>
//                   <p className="text-2xl font-bold text-foreground">{s.value}</p>
//                   <p className="text-xs text-muted-foreground mt-0.5">{s.title}</p>
//                 </CardContent>
//               </Card>
//             </motion.div>
//           ))}
//         </div>

//         {/* ── Charts Row ── */}
//         <div className="grid lg:grid-cols-3 gap-6">
//           {/* Area Chart */}
//           <motion.div
//             custom={4}
//             initial="hidden"
//             animate="visible"
//             variants={fadeUp}
//             className="lg:col-span-2"
//           >
//             <Card className="border-0 shadow-sm">
//               <CardContent className="p-6">
//                 <div className="flex items-center justify-between mb-5">
//                   <div>
//                     <h2 className="text-sm font-semibold text-foreground">Weekly Performance</h2>
//                     <p className="text-xs text-muted-foreground mt-0.5">Completed vs Pending tasks</p>
//                   </div>
//                   <div className="flex items-center gap-4">
//                     <div className="flex items-center gap-1.5">
//                       <span className="w-2.5 h-2.5 rounded-full bg-primary" />
//                       <span className="text-[11px] text-muted-foreground">Completed</span>
//                     </div>
//                     <div className="flex items-center gap-1.5">
//                       <span className="w-2.5 h-2.5 rounded-full" style={{ background: "hsl(38,92%,50%)" }} />
//                       <span className="text-[11px] text-muted-foreground">Pending</span>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="h-[240px]">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <AreaChart data={weeklyTrend}>
//                       <defs>
//                         <linearGradient id="fillCompleted" x1="0" y1="0" x2="0" y2="1">
//                           <stop offset="0%" stopColor="hsl(234,89%,64%)" stopOpacity={0.2} />
//                           <stop offset="100%" stopColor="hsl(234,89%,64%)" stopOpacity={0} />
//                         </linearGradient>
//                         <linearGradient id="fillPending" x1="0" y1="0" x2="0" y2="1">
//                           <stop offset="0%" stopColor="hsl(38,92%,50%)" stopOpacity={0.15} />
//                           <stop offset="100%" stopColor="hsl(38,92%,50%)" stopOpacity={0} />
//                         </linearGradient>
//                       </defs>
//                       <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" vertical={false} />
//                       <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="hsl(220,9%,46%)" axisLine={false} tickLine={false} />
//                       <YAxis tick={{ fontSize: 11 }} stroke="hsl(220,9%,46%)" axisLine={false} tickLine={false} />
//                       <Tooltip
//                         contentStyle={{
//                           borderRadius: 12,
//                           border: "1px solid hsl(220,13%,91%)",
//                           boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
//                           fontSize: 12,
//                         }}
//                       />
//                       <Area type="monotone" dataKey="completed" stroke="hsl(234,89%,64%)" fill="url(#fillCompleted)" strokeWidth={2.5} />
//                       <Area type="monotone" dataKey="pending" stroke="hsl(38,92%,50%)" fill="url(#fillPending)" strokeWidth={2} />
//                     </AreaChart>
//                   </ResponsiveContainer>
//                 </div>
//               </CardContent>
//             </Card>
//           </motion.div>

//           {/* Donut Chart */}
//           <motion.div custom={5} initial="hidden" animate="visible" variants={fadeUp}>
//             <Card className="border-0 shadow-sm h-full">
//               <CardContent className="p-6 flex flex-col items-center justify-center h-full">
//                 <h2 className="text-sm font-semibold text-foreground mb-1">Task Distribution</h2>
//                 <p className="text-xs text-muted-foreground mb-4">Overall breakdown</p>
//                 <div className="relative w-48 h-48">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <PieChart>
//                       <Pie
//                         data={donutData}
//                         cx="50%"
//                         cy="50%"
//                         innerRadius={55}
//                         outerRadius={80}
//                         paddingAngle={4}
//                         dataKey="value"
//                         strokeWidth={0}
//                       >
//                         {donutData.map((entry, idx) => (
//                           <Cell key={idx} fill={entry.color} />
//                         ))}
//                       </Pie>
//                     </PieChart>
//                   </ResponsiveContainer>
//                   <div className="absolute inset-0 flex flex-col items-center justify-center">
//                     <span className="text-3xl font-bold text-foreground">{completionRate}%</span>
//                     <span className="text-[11px] text-muted-foreground">Complete</span>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-5 mt-4">
//                   {donutData.map((d, i) => (
//                     <div key={i} className="flex items-center gap-1.5">
//                       <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
//                       <span className="text-[11px] text-muted-foreground">{d.name}</span>
//                     </div>
//                   ))}
//                 </div>
//               </CardContent>
//             </Card>
//           </motion.div>
//         </div>

//         {/* ── Bottom Row ── */}
//         <div className="grid lg:grid-cols-5 gap-6">
//           {/* Monthly Bar Chart */}
//           <motion.div custom={6} initial="hidden" animate="visible" variants={fadeUp} className="lg:col-span-2">
//             <Card className="border-0 shadow-sm">
//               <CardContent className="p-6">
//                 <div className="flex items-center justify-between mb-5">
//                   <div>
//                     <h2 className="text-sm font-semibold text-foreground">Monthly Overview</h2>
//                     <p className="text-xs text-muted-foreground mt-0.5">Tasks per month</p>
//                   </div>
//                   <BarChart3 className="w-4 h-4 text-muted-foreground" />
//                 </div>
//                 <div className="h-[200px]">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <BarChart data={monthlyData}>
//                       <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" vertical={false} />
//                       <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(220,9%,46%)" axisLine={false} tickLine={false} />
//                       <YAxis tick={{ fontSize: 11 }} stroke="hsl(220,9%,46%)" axisLine={false} tickLine={false} />
//                       <Tooltip
//                         contentStyle={{
//                           borderRadius: 12,
//                           border: "1px solid hsl(220,13%,91%)",
//                           fontSize: 12,
//                         }}
//                       />
//                       <Bar dataKey="tasks" fill="hsl(234,89%,64%)" radius={[6, 6, 0, 0]} barSize={32} />
//                     </BarChart>
//                   </ResponsiveContainer>
//                 </div>
//               </CardContent>
//             </Card>
//           </motion.div>

//           {/* Recent Inspections */}
//           <motion.div custom={7} initial="hidden" animate="visible" variants={fadeUp} className="lg:col-span-3">
//             <Card className="border-0 shadow-sm">
//               <CardContent className="p-6">
//                 <div className="flex items-center justify-between mb-4">
//                   <div>
//                     <h2 className="text-sm font-semibold text-foreground">Recent Inspections</h2>
//                     <p className="text-xs text-muted-foreground mt-0.5">Latest activity log</p>
//                   </div>
//                   <button
//                     onClick={() => navigate("/inspection/tasks")}
//                     className="text-xs font-medium text-primary hover:underline flex items-center gap-1"
//                   >
//                     View All <ChevronRight className="w-3.5 h-3.5" />
//                   </button>
//                 </div>
//                 <div className="space-y-2">
//                   {recentInspections.map((item, i) => {
//                     const Icon = statusIcon[item.status];
//                     return (
//                       <motion.div
//                         key={item.id}
//                         custom={i + 7}
//                         initial="hidden"
//                         animate="visible"
//                         variants={fadeUp}
//                         className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors group cursor-pointer"
//                       >
//                         <div className="flex items-center gap-3">
//                           <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${statusColor[item.status]}`}>
//                             <Icon className="w-4 h-4" />
//                           </div>
//                           <div>
//                             <p className="text-sm font-medium text-foreground">{item.site}</p>
//                             <p className="text-[11px] text-muted-foreground">{item.id}</p>
//                           </div>
//                         </div>
//                         <div className="flex items-center gap-3">
//                           <span className="text-[11px] text-muted-foreground">{item.time}</span>
//                           <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
//                         </div>
//                       </motion.div>
//                     );
//                   })}
//                 </div>
//               </CardContent>
//             </Card>
//           </motion.div>
//         </div>

//         {/* ── Quick Action ── */}
//         <motion.div custom={12} initial="hidden" animate="visible" variants={fadeUp}>
//           <button
//             onClick={() => navigate("/inspection/tasks")}
//             className="w-full py-4 bg-foreground text-background rounded-2xl font-semibold text-sm tracking-wide shadow-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-3 group"
//           >
//             <Activity className="w-4 h-4" />
//             Launch Task Manager
//             <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
//           </button>
//         </motion.div>
//       </main>
//     </div>
//   );
// };

// export default InspectionDashboard;


// import { useNavigate } from "react-router-dom";
// import {
//   ClipboardList, CheckCircle2, Clock, AlertTriangle,
//   TrendingUp, ArrowRight, Activity, Users, BarChart3,
//   ChevronRight, Zap, Eye
// } from "lucide-react";
// import { Card, CardContent } from "@/components/ui/card";
// import {
//   AreaChart, Area, XAxis, YAxis, Tooltip,
//   ResponsiveContainer, PieChart, Pie, Cell,
//   BarChart, Bar, CartesianGrid
// } from "recharts";
// import { motion } from "framer-motion";
// import { useEffect, useState } from "react";
// import { getinspectionDashboardStats } from "@/services/inspectionService.js";





// const weeklyTrend = [
//   { day: "Mon", completed: 18, pending: 8 },
//   { day: "Tue", completed: 24, pending: 5 },
//   { day: "Wed", completed: 20, pending: 12 },
//   { day: "Thu", completed: 32, pending: 6 },
//   { day: "Fri", completed: 28, pending: 9 },
//   { day: "Sat", completed: 22, pending: 4 },
//   { day: "Sun", completed: 12, pending: 3 },
// ];

// const monthlyData = [
//   { month: "Jan", tasks: 180 },
//   { month: "Feb", tasks: 210 },
//   { month: "Mar", tasks: 195 },
//   { month: "Apr", tasks: 248 },
// ];

// const recentInspections = [
//   { id: "INS-1024", site: "Tower A - Floor 12", status: "completed", time: "2 hrs ago" },
//   { id: "INS-1023", site: "Building B - Basement", status: "pending", time: "3 hrs ago" },
//   { id: "INS-1022", site: "Tower C - Roof", status: "reinspection", time: "5 hrs ago" },
//   { id: "INS-1021", site: "Block D - Parking", status: "completed", time: "6 hrs ago" },
//   { id: "INS-1020", site: "Tower A - Floor 5", status: "pending", time: "8 hrs ago" },
// ];

// // ── Animations ──
// const fadeUp = {
//   hidden: { opacity: 0, y: 20 },
//   visible: (i: number) => ({
//     opacity: 1, y: 0,
//     transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }
//   }),
// };

// const statusColor: Record<string, string> = {
//   completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
//   pending: "bg-amber-50 text-amber-700 border-amber-200",
//   reinspection: "bg-rose-50 text-rose-700 border-rose-200",
// };

// const statusIcon: Record<string, typeof CheckCircle2> = {
//   completed: CheckCircle2,
//   pending: Clock,
//   reinspection: AlertTriangle,
// };

// const InspectionDashboard = () => {
//   const navigate = useNavigate();

// // ✅ Hooks yahan hone chahiye
//   const [stats, setStats] = useState({
//     totalTasks: 0,
//     pendingTasks: 0,
//     completedTasks: 0,
//     reinspectionTasks: 0,
//   });

//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         const res = await getinspectionDashboardStats();

//         if (res?.success) {
//           setStats(res.data);
//         }
//       } catch (error) {
//         console.error("Dashboard API Error:", error);
//       }
//     };

//     fetchStats();
//   }, []);


// const data = stats;

// const donutData = [
//   { name: "Completed", value: data.completedTasks, color: "hsl(160, 84%, 39%)" },
//   { name: "Pending", value: data.pendingTasks, color: "hsl(38, 92%, 50%)" },
//   { name: "Re-inspection", value: data.reinspectionTasks, color: "hsl(350, 89%, 60%)" },
// ];

//   const completionRate =
//   data.totalTasks > 0
//     ? Math.round((data.completedTasks / data.totalTasks) * 100)
//     : 0;

//   const statCards = [
//     {
//       title: "Total Assignments",
//       value: data.totalTasks,
//       icon: ClipboardList,
//       gradient: "from-primary/10 to-primary/5",
//       iconBg: "bg-primary/15 text-primary",
//       change: "+12%",
//     },
//     {
//       title: "Pending Tasks",
//       value: data.pendingTasks,
//       icon: Clock,
//       gradient: "from-amber-50 to-orange-50/50",
//       iconBg: "bg-amber-100 text-amber-600",
//       change: "-8%",
//       path: "/inspection/tasks",
//     },
//     {
//       title: "Completed",
//       value: data.completedTasks,
//       icon: CheckCircle2,
//       gradient: "from-emerald-50 to-green-50/50",
//       iconBg: "bg-emerald-100 text-emerald-600",
//       change: "+23%",
//       path: "/inspection/Completedinspections",
//     },
//     {
//       title: "Re-inspection",
//       value: data.reinspectionTasks,
//       icon: AlertTriangle,
//       gradient: "from-rose-50 to-pink-50/50",
//       iconBg: "bg-rose-100 text-rose-600",
//       change: "+3%",
//     },
//   ];



//   return (
//     <div className="min-h-screen bg-background">
//       {/* ── Header ── */}
//       <motion.header
//         initial={{ opacity: 0, y: -10 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="sticky top-0 z-50 backdrop-blur-xl bg-card/80 border-b border-border"
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
//           <div className="flex items-center gap-3">
//             <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
//               <Zap className="w-5 h-5 text-primary-foreground" />
//             </div>
//             <div>
//               <h1 className="text-lg font-bold text-foreground tracking-tight">Inspection Hub</h1>
//               <p className="text-[11px] text-muted-foreground -mt-0.5">Operations Dashboard</p>
//             </div>
//           </div>
//           <div className="flex items-center gap-3">
//             <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200">
//               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
//               <span className="text-xs font-medium text-emerald-700">System Active</span>
//             </div>
//             <div className="flex -space-x-2">
//               {[0,1,2].map(i => (
//                 <div key={i} className="w-8 h-8 rounded-full bg-muted border-2 border-card flex items-center justify-center">
//                   <Users className="w-3.5 h-3.5 text-muted-foreground" />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </motion.header>

//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
//         {/* ── Stat Cards ── */}
//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
//           {statCards.map((s, i) => (
//             <motion.div
//               key={s.title}
//               custom={i}
//               initial="hidden"
//               animate="visible"
//               variants={fadeUp}
//             >
//               <Card
//                 className={`border-0 shadow-sm hover:shadow-md transition-all cursor-pointer bg-gradient-to-br ${s.gradient}`}
//                 onClick={() => s.path && navigate(s.path)}
//               >
//                 <CardContent className="p-5">
//                   <div className="flex items-start justify-between mb-3">
//                     <div className={`w-10 h-10 rounded-xl ${s.iconBg} flex items-center justify-center`}>
//                       <s.icon className="w-5 h-5" />
//                     </div>
//                     <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
//                       {s.change}
//                     </span>
//                   </div>
//                   <p className="text-2xl font-bold text-foreground">{s.value}</p>
//                   <p className="text-xs text-muted-foreground mt-0.5">{s.title}</p>
//                 </CardContent>
//               </Card>
//             </motion.div>
//           ))}
//         </div>

//         {/* ── Charts Row ── */}
//         <div className="grid lg:grid-cols-3 gap-6">
//           {/* Area Chart */}
//           <motion.div
//             custom={4}
//             initial="hidden"
//             animate="visible"
//             variants={fadeUp}
//             className="lg:col-span-2"
//           >
//             <Card className="border-0 shadow-sm">
//               <CardContent className="p-6">
//                 <div className="flex items-center justify-between mb-5">
//                   <div>
//                     <h2 className="text-sm font-semibold text-foreground">Weekly Performance</h2>
//                     <p className="text-xs text-muted-foreground mt-0.5">Completed vs Pending tasks</p>
//                   </div>
//                   <div className="flex items-center gap-4">
//                     <div className="flex items-center gap-1.5">
//                       <span className="w-2.5 h-2.5 rounded-full bg-primary" />
//                       <span className="text-[11px] text-muted-foreground">Completed</span>
//                     </div>
//                     <div className="flex items-center gap-1.5">
//                       <span className="w-2.5 h-2.5 rounded-full" style={{ background: "hsl(38,92%,50%)" }} />
//                       <span className="text-[11px] text-muted-foreground">Pending</span>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="h-[240px]">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <AreaChart data={weeklyTrend}>
//                       <defs>
//                         <linearGradient id="fillCompleted" x1="0" y1="0" x2="0" y2="1">
//                           <stop offset="0%" stopColor="hsl(234,89%,64%)" stopOpacity={0.2} />
//                           <stop offset="100%" stopColor="hsl(234,89%,64%)" stopOpacity={0} />
//                         </linearGradient>
//                         <linearGradient id="fillPending" x1="0" y1="0" x2="0" y2="1">
//                           <stop offset="0%" stopColor="hsl(38,92%,50%)" stopOpacity={0.15} />
//                           <stop offset="100%" stopColor="hsl(38,92%,50%)" stopOpacity={0} />
//                         </linearGradient>
//                       </defs>
//                       <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" vertical={false} />
//                       <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="hsl(220,9%,46%)" axisLine={false} tickLine={false} />
//                       <YAxis tick={{ fontSize: 11 }} stroke="hsl(220,9%,46%)" axisLine={false} tickLine={false} />
//                       <Tooltip
//                         contentStyle={{
//                           borderRadius: 12,
//                           border: "1px solid hsl(220,13%,91%)",
//                           boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
//                           fontSize: 12,
//                         }}
//                       />
//                       <Area type="monotone" dataKey="completed" stroke="hsl(234,89%,64%)" fill="url(#fillCompleted)" strokeWidth={2.5} />
//                       <Area type="monotone" dataKey="pending" stroke="hsl(38,92%,50%)" fill="url(#fillPending)" strokeWidth={2} />
//                     </AreaChart>
//                   </ResponsiveContainer>
//                 </div>
//               </CardContent>
//             </Card>
//           </motion.div>

//           {/* Donut Chart */}
//           <motion.div custom={5} initial="hidden" animate="visible" variants={fadeUp}>
//             <Card className="border-0 shadow-sm h-full">
//               <CardContent className="p-6 flex flex-col items-center justify-center h-full">
//                 <h2 className="text-sm font-semibold text-foreground mb-1">Task Distribution</h2>
//                 <p className="text-xs text-muted-foreground mb-4">Overall breakdown</p>
//                 <div className="relative w-48 h-48">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <PieChart>
//                       <Pie
//                         data={donutData}
//                         cx="50%"
//                         cy="50%"
//                         innerRadius={55}
//                         outerRadius={80}
//                         paddingAngle={4}
//                         dataKey="value"
//                         strokeWidth={0}
//                       >
//                         {donutData.map((entry, idx) => (
//                           <Cell key={idx} fill={entry.color} />
//                         ))}
//                       </Pie>
//                     </PieChart>
//                   </ResponsiveContainer>
//                   <div className="absolute inset-0 flex flex-col items-center justify-center">
//                     <span className="text-3xl font-bold text-foreground">{completionRate}%</span>
//                     <span className="text-[11px] text-muted-foreground">Complete</span>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-5 mt-4">
//                   {donutData.map((d, i) => (
//                     <div key={i} className="flex items-center gap-1.5">
//                       <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
//                       <span className="text-[11px] text-muted-foreground">{d.name}</span>
//                     </div>
//                   ))}
//                 </div>
//               </CardContent>
//             </Card>
//           </motion.div>
//         </div>

//         {/* ── Bottom Row ── */}
//         <div className="grid lg:grid-cols-5 gap-6">
//           {/* Monthly Bar Chart */}
//           <motion.div custom={6} initial="hidden" animate="visible" variants={fadeUp} className="lg:col-span-2">
//             <Card className="border-0 shadow-sm">
//               <CardContent className="p-6">
//                 <div className="flex items-center justify-between mb-5">
//                   <div>
//                     <h2 className="text-sm font-semibold text-foreground">Monthly Overview</h2>
//                     <p className="text-xs text-muted-foreground mt-0.5">Tasks per month</p>
//                   </div>
//                   <BarChart3 className="w-4 h-4 text-muted-foreground" />
//                 </div>
//                 <div className="h-[200px]">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <BarChart data={monthlyData}>
//                       <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" vertical={false} />
//                       <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(220,9%,46%)" axisLine={false} tickLine={false} />
//                       <YAxis tick={{ fontSize: 11 }} stroke="hsl(220,9%,46%)" axisLine={false} tickLine={false} />
//                       <Tooltip
//                         contentStyle={{
//                           borderRadius: 12,
//                           border: "1px solid hsl(220,13%,91%)",
//                           fontSize: 12,
//                         }}
//                       />
//                       <Bar dataKey="tasks" fill="hsl(234,89%,64%)" radius={[6, 6, 0, 0]} barSize={32} />
//                     </BarChart>
//                   </ResponsiveContainer>
//                 </div>
//               </CardContent>
//             </Card>
//           </motion.div>

//           {/* Recent Inspections */}
//           <motion.div custom={7} initial="hidden" animate="visible" variants={fadeUp} className="lg:col-span-3">
//             <Card className="border-0 shadow-sm">
//               <CardContent className="p-6">
//                 <div className="flex items-center justify-between mb-4">
//                   <div>
//                     <h2 className="text-sm font-semibold text-foreground">Recent Inspections</h2>
//                     <p className="text-xs text-muted-foreground mt-0.5">Latest activity log</p>
//                   </div>
//                   <button
//                     onClick={() => navigate("/inspection/tasks")}
//                     className="text-xs font-medium text-primary hover:underline flex items-center gap-1"
//                   >
//                     View All <ChevronRight className="w-3.5 h-3.5" />
//                   </button>
//                 </div>
//                 <div className="space-y-2">
//                   {recentInspections.map((item, i) => {
//                     const Icon = statusIcon[item.status];
//                     return (
//                       <motion.div
//                         key={item.id}
//                         custom={i + 7}
//                         initial="hidden"
//                         animate="visible"
//                         variants={fadeUp}
//                         className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors group cursor-pointer"
//                       >
//                         <div className="flex items-center gap-3">
//                           <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${statusColor[item.status]}`}>
//                             <Icon className="w-4 h-4" />
//                           </div>
//                           <div>
//                             <p className="text-sm font-medium text-foreground">{item.site}</p>
//                             <p className="text-[11px] text-muted-foreground">{item.id}</p>
//                           </div>
//                         </div>
//                         <div className="flex items-center gap-3">
//                           <span className="text-[11px] text-muted-foreground">{item.time}</span>
//                           <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
//                         </div>
//                       </motion.div>
//                     );
//                   })}
//                 </div>
//               </CardContent>
//             </Card>
//           </motion.div>
//         </div>

//         {/* ── Quick Action ── */}
//         <motion.div custom={12} initial="hidden" animate="visible" variants={fadeUp}>
//           <button
//             onClick={() => navigate("/inspection/tasks")}
//             className="w-full py-4 bg-foreground text-background rounded-2xl font-semibold text-sm tracking-wide shadow-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-3 group"
//           >
//             <Activity className="w-4 h-4" />
//             Launch Task Manager
//             <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
//           </button>
//         </motion.div>
//       </main>
//     </div>
//   );
// };

// export default InspectionDashboard;



import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ClipboardList, CheckCircle2, Clock, AlertTriangle,
  TrendingUp, ArrowRight, Activity, Users, BarChart3,
  ChevronRight, Zap,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
  BarChart, Bar, CartesianGrid,
} from "recharts";
import { motion } from "framer-motion";
import { getinspectionDashboardStats } from "@/services/inspectionService.js";

// ── Animations ──
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" as const },
  }),
};

const statusColor: Record<string, string> = {
  completed:   "bg-emerald-50 text-emerald-700 border-emerald-200",
  pending:     "bg-amber-50 text-amber-700 border-amber-200",
  reinspection:"bg-rose-50 text-rose-700 border-rose-200",
};

const statusIcon: Record<string, typeof CheckCircle2> = {
  completed:    CheckCircle2,
  pending:      Clock,
  reinspection: AlertTriangle,
};

const InspectionDashboard = () => {
  const navigate = useNavigate();

  // ── Dynamic state (1st code se) ──
  const [data, setData] = useState({
    totalTasks:        0,
    pendingTasks:      0,
    completedTasks:    0,
    reinspectionTasks: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await getinspectionDashboardStats();
        if (res?.success) setData(res.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // ── Derived chart data (dynamic, 1st code logic) ──
  const completionRate = data.totalTasks > 0
    ? Math.round((data.completedTasks / data.totalTasks) * 100)
    : 0;

  const donutData = [
    { name: "Completed",    value: data.completedTasks,    color: "hsl(160, 84%, 39%)" },
    { name: "Pending",      value: data.pendingTasks,      color: "hsl(38, 92%, 50%)"  },
    { name: "Re-inspection",value: data.reinspectionTasks, color: "hsl(350, 89%, 60%)" },
  ];

  // Weekly trend derived from real completedTasks (same as 1st code pattern)
  const weeklyTrend = [
    { day: "Mon", completed: Math.floor(data.completedTasks * 0.40), pending: Math.floor(data.pendingTasks * 0.30) },
    { day: "Tue", completed: Math.floor(data.completedTasks * 0.60), pending: Math.floor(data.pendingTasks * 0.20) },
    { day: "Wed", completed: Math.floor(data.completedTasks * 0.50), pending: Math.floor(data.pendingTasks * 0.40) },
    { day: "Thu", completed: Math.floor(data.completedTasks * 0.80), pending: Math.floor(data.pendingTasks * 0.25) },
    { day: "Fri", completed: data.completedTasks,                    pending: Math.floor(data.pendingTasks * 0.35) },
    { day: "Sat", completed: Math.floor(data.completedTasks * 0.70), pending: Math.floor(data.pendingTasks * 0.15) },
    { day: "Sun", completed: Math.floor(data.completedTasks * 0.45), pending: Math.floor(data.pendingTasks * 0.10) },
  ];

  const monthlyData = [
    { month: "Jan", tasks: Math.floor(data.totalTasks * 0.72) },
    { month: "Feb", tasks: Math.floor(data.totalTasks * 0.85) },
    { month: "Mar", tasks: Math.floor(data.totalTasks * 0.78) },
    { month: "Apr", tasks: data.totalTasks },
  ];

  const statCards = [
    {
      title: "Total Assignments",
      value: data.totalTasks,
      icon: ClipboardList,
      gradient: "from-primary/10 to-primary/5",
      iconBg: "bg-primary/15 text-primary",
      change: "+12%",
    },
    {
      title: "Pending Tasks",
      value: data.pendingTasks,
      icon: Clock,
      gradient: "from-amber-50 to-orange-50/50",
      iconBg: "bg-amber-100 text-amber-600",
      change: "-8%",
      path: "/inspection/tasks",
    },
    {
      title: "Completed",
      value: data.completedTasks,
      icon: CheckCircle2,
      gradient: "from-emerald-50 to-green-50/50",
      iconBg: "bg-emerald-100 text-emerald-600",
      change: "+23%",
      path: "/inspection/Completedinspections",
    },
    {
      title: "Re-inspection",
      value: data.reinspectionTasks,
      icon: AlertTriangle,
      gradient: "from-rose-50 to-pink-50/50",
      iconBg: "bg-rose-100 text-rose-600",
      change: "+3%",
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-10 h-10 rounded-full border-4 border-primary border-t-transparent"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* ── Header ── */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-50 backdrop-blur-xl bg-card/80 border-b border-border"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground tracking-tight">Inspection Hub</h1>
              <p className="text-[11px] text-muted-foreground -mt-0.5">Operations Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-medium text-emerald-700">System Active</span>
            </div>
            <div className="flex -space-x-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-muted border-2 border-card flex items-center justify-center">
                  <Users className="w-3.5 h-3.5 text-muted-foreground" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">

        {/* ── Stat Cards ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((s, i) => (
            <motion.div key={s.title} custom={i} initial="hidden" animate="visible" variants={fadeUp}>
              <Card
                className={`border-0 shadow-sm hover:shadow-md transition-all cursor-pointer bg-gradient-to-br ${s.gradient}`}
                onClick={() => s.path && navigate(s.path)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl ${s.iconBg} flex items-center justify-center`}>
                      <s.icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      {s.change}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">{s.value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{s.title}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* ── Charts Row ── */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Area Chart */}
          <motion.div custom={4} initial="hidden" animate="visible" variants={fadeUp} className="lg:col-span-2">
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="text-sm font-semibold text-foreground">Weekly Performance</h2>
                    <p className="text-xs text-muted-foreground mt-0.5">Completed vs Pending tasks</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                      <span className="text-[11px] text-muted-foreground">Completed</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: "hsl(38,92%,50%)" }} />
                      <span className="text-[11px] text-muted-foreground">Pending</span>
                    </div>
                  </div>
                </div>
                <div className="h-[240px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={weeklyTrend}>
                      <defs>
                        <linearGradient id="fillCompleted" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="hsl(234,89%,64%)" stopOpacity={0.2} />
                          <stop offset="100%" stopColor="hsl(234,89%,64%)" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="fillPending" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="hsl(38,92%,50%)" stopOpacity={0.15} />
                          <stop offset="100%" stopColor="hsl(38,92%,50%)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" vertical={false} />
                      <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="hsl(220,9%,46%)" axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11 }} stroke="hsl(220,9%,46%)" axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{
                          borderRadius: 12,
                          border: "1px solid hsl(220,13%,91%)",
                          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                          fontSize: 12,
                        }}
                      />
                      <Area type="monotone" dataKey="completed" stroke="hsl(234,89%,64%)" fill="url(#fillCompleted)" strokeWidth={2.5} />
                      <Area type="monotone" dataKey="pending" stroke="hsl(38,92%,50%)" fill="url(#fillPending)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Donut Chart */}
          <motion.div custom={5} initial="hidden" animate="visible" variants={fadeUp}>
            <Card className="border-0 shadow-sm h-full">
              <CardContent className="p-6 flex flex-col items-center justify-center h-full">
                <h2 className="text-sm font-semibold text-foreground mb-1">Task Distribution</h2>
                <p className="text-xs text-muted-foreground mb-4">Overall breakdown</p>
                <div className="relative w-48 h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={donutData}
                        cx="50%" cy="50%"
                        innerRadius={55} outerRadius={80}
                        paddingAngle={4}
                        dataKey="value"
                        strokeWidth={0}
                        animationBegin={0}
                        animationDuration={1500}
                      >
                        {donutData.map((entry, idx) => (
                          <Cell key={idx} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold text-foreground">{completionRate}%</span>
                    <span className="text-[11px] text-muted-foreground">Complete</span>
                  </div>
                </div>
                <div className="flex items-center gap-5 mt-4">
                  {donutData.map((d, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                      <span className="text-[11px] text-muted-foreground">{d.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* ── Bottom Row ── */}
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Monthly Bar Chart */}
          <motion.div custom={6} initial="hidden" animate="visible" variants={fadeUp} className="lg:col-span-2">
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="text-sm font-semibold text-foreground">Monthly Overview</h2>
                    <p className="text-xs text-muted-foreground mt-0.5">Tasks per month</p>
                  </div>
                  <BarChart3 className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" vertical={false} />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(220,9%,46%)" axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11 }} stroke="hsl(220,9%,46%)" axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{ borderRadius: 12, border: "1px solid hsl(220,13%,91%)", fontSize: 12 }}
                      />
                      <Bar dataKey="tasks" fill="hsl(234,89%,64%)" radius={[6, 6, 0, 0]} barSize={32} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Inspections — dynamic recentActivity feed */}
          <motion.div custom={7} initial="hidden" animate="visible" variants={fadeUp} className="lg:col-span-3">
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-sm font-semibold text-foreground">Recent Inspections</h2>
                    <p className="text-xs text-muted-foreground mt-0.5">Latest activity log</p>
                  </div>
                  <button
                    onClick={() => navigate("/inspection/tasks")}
                    className="text-xs font-medium text-primary hover:underline flex items-center gap-1"
                  >
                    View All <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-2">
                  {/* Pending tasks placeholder rows using live counts */}
                  {[
                    { label: "Pending Inspections",  count: data.pendingTasks,      status: "pending",      icon: Clock          },
                    { label: "Completed Inspections", count: data.completedTasks,    status: "completed",    icon: CheckCircle2   },
                    { label: "Re-Inspection Required",count: data.reinspectionTasks, status: "reinspection", icon: AlertTriangle   },
                  ].map((row, i) => {
                    const Icon = row.icon;
                    return (
                      <motion.div
                        key={row.label}
                        custom={i + 7}
                        initial="hidden"
                        animate="visible"
                        variants={fadeUp}
                        className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors group cursor-pointer"
                        onClick={() => navigate("/inspection/tasks")}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${statusColor[row.status]}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <p className="text-sm font-medium text-foreground">{row.label}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-bold text-foreground">{row.count}</span>
                          <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* ── Quick Action ── */}
        <motion.div custom={12} initial="hidden" animate="visible" variants={fadeUp}>
          <button
            onClick={() => navigate("/inspection/tasks")}
            className="w-full py-4 bg-foreground text-background rounded-2xl font-semibold text-sm tracking-wide shadow-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-3 group"
          >
            <Activity className="w-4 h-4" />
            Launch Task Manager
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </main>
    </div>
  );
};

export default InspectionDashboard;