// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { ShieldCheck, LogIn } from "lucide-react";
// import { toast } from "sonner";
// import { loginApi } from "@/services/apiService"; 
// const Login = () => {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const handleLogin = async () => {
//     if (!email || !password) {
//       toast.error("Please enter email and password");
//       return;
//     }
//     setIsLoading(true);
//     try {
//       // 1. API call karte waqt ab role bhejne ki jarurat nahi, sirf email/pass bhejein
//       const response = await loginApi(email, password);
//       console.log("Login Response:", response);
//       if (response.success && response.user) {
//         const userRole = response.user.role; // 👈 Yahan se role pakdenge (e.g., "franchise", "isSubAdmin", "dealer")
//         // 2. Token aur Basic details save karein
//         if(response.token) {
//            localStorage.setItem("token", response.token); 
//         }
//         localStorage.setItem("userRole", userRole);
//         localStorage.setItem("userEmail", response.user.email);
//         localStorage.setItem("userId", response.user.id);        
//         // Agar extra IDs hain (Jese Franchise ID) toh wo bhi save kar lein
//         if(response.meta?.franchiseId) {
//             localStorage.setItem("franchiseId", response.meta.franchiseId);
//         }
//         if(response.meta?.dealerId) {
//             localStorage.setItem("dealerId", response.meta.dealerId);
//         }
//         toast.success(`Welcome back, ${response.user.fullName || "User"}!`);
//         // 3. 🚀 Dynamic Routing Logic (Role ke hisab se redirect)
//         // Aapke JSON response me role "isSubAdmin" aa raha hai, usse Admin dashboard bhejna hoga
//         if (userRole === "admin" || userRole === "isSubAdmin") {
//           navigate("/admin/dashboard");
//         } 
//         else if (userRole === "franchise") {
//           navigate("/franchise/dashboard");
//         } 
//         else if (userRole === "dealer") {
//           navigate("/dealer/dashboard");
//         } 
//          else if (userRole === "inspection") {
//   navigate("/inspection/dashboard");
// }
//         else {
//           // Agar koi naya role ho toh default home ya error
//           console.warn("Unknown role:", userRole);
//           toast.error("Unauthorized role access");
//         }
//       } else {
//         throw new Error(response.message || "Login failed");
//       }
//     } catch (error: any) {
//       console.error("Login Failed:", error);
//       const errorMessage = error.message || error.response?.data?.message || "Invalid Credentials";
//       toast.error(errorMessage);
//     } finally {
//       setIsLoading(false);
//     }
//   };
//   // Enter key press par login trigger karne ke liye
//   const handleKeyDown = (e: React.KeyboardEvent) => {
//     if (e.key === "Enter") {
//       handleLogin();
//     }
//   };
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/20 via-background to-secondary/20 p-4 animate-fade-in relative overflow-hidden">
//       {/* Background Effects */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
//       </div>
//       <Card className="w-full max-w-md glass-card border-border/50 animate-scale-in relative z-10 shadow-2xl">
//         <CardHeader className="text-center space-y-2 pb-6">
//           <div className="flex justify-center mb-4">
//             <div className="h-20 w-20 rounded-full glass flex items-center justify-center animate-glow shadow-inner">
//               <ShieldCheck className="h-10 w-10 text-primary" />
//             </div>
//           </div>
//           <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
//             Welcome Back
//           </CardTitle>
//           <CardDescription className="text-base">
//             Sign in to access your dashboard
//           </CardDescription>
//         </CardHeader> 
//         <CardContent className="space-y-6">
//           {/* Single Form - No Tabs */}
//           <div className="space-y-4" onKeyDown={handleKeyDown}>
//             <div className="space-y-2">
//               <Label htmlFor="email" className="text-foreground/80 font-medium">Email Address</Label>
//               <Input
//                 id="email"
//                 type="email"
//                 placeholder="Enter your email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 disabled={isLoading}
//                 className="h-11 glass border-border/50 focus:border-primary transition-all duration-300"
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="password" className="text-foreground/80 font-medium">Password</Label>
//               <Input
//                 id="password"
//                 type="password"
//                 placeholder="Enter your password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 disabled={isLoading}
//                 className="h-11 glass border-border/50 focus:border-primary transition-all duration-300"
//               />
//             </div>
//             <Button 
//               className="w-full h-11 text-base font-semibold bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] mt-4" 
//               onClick={handleLogin}
//               disabled={isLoading}
//             >
//               {isLoading ? (
//                 <span className="flex items-center gap-2">Processing...</span>
//               ) : (
//                 <span className="flex items-center gap-2"><LogIn className="w-4 h-4" /> Sign In</span>
//               )}
//             </Button>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };
// export default Login;



import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { loginApi } from "@/services/apiService"; 
import { 
  Car, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  ArrowRight, 
  Loader2, 
  Sparkles,
  CheckCircle2,
  Building2
} from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    setIsLoading(true);
    try {
      // 1. API Call
      const response = await loginApi(email, password);
      console.log("Login Response:", response);

      if (response.success && response.user) {
        const userRole = response.user.role; // e.g. "admin", "isSubAdmin", "franchise", "dealer", "inspection"
        
        // 2. Token aur Details Save karein
        if (response.token) {
          localStorage.setItem("token", response.token); 
        }
        localStorage.setItem("userRole", userRole);
        localStorage.setItem("userEmail", response.user.email);
        localStorage.setItem("userId", response.user.id);
        
        if (response.meta?.franchiseId) {
          localStorage.setItem("franchiseId", response.meta.franchiseId);
        }
        if (response.meta?.dealerId) {
          localStorage.setItem("dealerId", response.meta.dealerId);
        }

        toast.success(`Welcome back, ${response.user.fullName || "User"}! 🚗💨`);

        // 3. 🚀 Dynamic Routing Logic
        if (userRole === "admin" || userRole === "isSubAdmin") {
          navigate("/admin/dashboard");
        } else if (userRole === "franchise") {
          navigate("/franchise/dashboard");
        } else if (userRole === "dealer") {
          navigate("/dealer/dashboard");
        } else if (userRole === "inspection") {
          navigate("/inspection/dashboard");
        } else {
          console.warn("Unknown role:", userRole);
          toast.error("Unauthorized role access");
        }
      } else {
        throw new Error(response.message || "Login failed");
      }
    } catch (error: any) {
      console.error("Login Failed:", error);
      const errorMessage = error.message || error.response?.data?.message || "Invalid Credentials";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (


    <div className="min-h-screen w-full flex bg-slate-50 text-slate-800 antialiased selection:bg-blue-600 selection:text-white">
      
      {/* 🏎️ LEFT SIDE: Enterprise Automobile Branding (Admin & Franchise Network) */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 overflow-hidden border-r border-slate-200/80 bg-gradient-to-br from-white via-slate-50 to-blue-50/40">
        
        {/* Soft Ambient Glows & Clean Grid */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-400/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-indigo-400/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none" />

        {/* Top Brand Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-md shadow-blue-500/20">
            <Car className="h-6 w-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Just2Car
            </span>
            <span className="block text-[11px] font-bold text-blue-600 uppercase tracking-widest">
              Enterprise Network
            </span>
          </div>
        </div>

        {/* Middle Showcase Content */}
        <div className="relative z-10 space-y-6 max-w-lg my-auto py-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/60 text-blue-700 text-xs font-semibold shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
            Central Automotive Management Portal
          </div>

          <h1 className="text-4xl xl:text-5xl font-extrabold tracking-tight leading-tight text-slate-900">
            Empower Your Franchise &{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 bg-clip-text text-transparent">
              Operations.
            </span>
          </h1>

          <p className="text-slate-600 text-sm xl:text-base leading-relaxed">
            Unified control center for Admins, Franchise Hubs, Inspection Engineers, and Dealership Managers across India.
          </p>

          {/* Feature Badges */}
          <div className="space-y-3 pt-2">
            {[
              "Multi-Tier Franchise & Inventory Management",
              "Real-Time 200+ Points Inspection Pipeline",
              "Automated Lead Distribution & Smart Analytics"
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-2.5 text-xs font-medium text-slate-700">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {/* Floating Performance Mock Card */}
          <div className="mt-8 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-lg shadow-slate-200/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Pan-India Network</p>
                <p className="text-lg font-bold text-slate-900 tracking-wide">Live Operations</p>
              </div>
            </div>
            <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
              System Active
            </span>
          </div>
        </div>

        {/* Bottom Security Assurance */}
        <div className="relative z-10 flex items-center gap-2 text-xs text-slate-500 font-medium">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <span>Role-Based Multi-Factor Secured Access Gateway</span>
        </div>
      </div>

      {/* 🔐 RIGHT SIDE: Clean White Modern Login Card */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative bg-slate-50/50">
        
        {/* Soft background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-200/40 rounded-full blur-[90px] pointer-events-none" />

        <div className="w-full max-w-md space-y-8 relative z-10">
          
          {/* Header Mobile Brand */}
          <div className="text-center space-y-2">
            <div className="inline-flex lg:hidden items-center justify-center h-12 w-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 shadow-md shadow-blue-500/20 mb-2">
              <Car className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Enterprise Sign In
            </h2>
            <p className="text-sm text-slate-500">
              Admin, Franchise, Inspection & Dealer Central Login
            </p>
          </div>

          {/* Form Card (Crisp White Card with Soft Shadow) */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-200/50 space-y-6">
            <form onSubmit={handleLogin} onKeyDown={handleKeyDown} className="space-y-4">
              
              {/* Email Field */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">
                  Registered Work Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    type="email"
                    placeholder="name@just2car.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    required
                    className="pl-10 h-11 bg-slate-50/70 border-slate-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-blue-600 focus-visible:border-blue-600 focus-visible:bg-white rounded-xl transition-all"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">
                    Account Password
                  </label>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                    required
                    className="pl-10 pr-10 h-11 bg-slate-50/70 border-slate-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-blue-600 focus-visible:border-blue-600 focus-visible:bg-white rounded-xl transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button with Loading State */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl shadow-md shadow-blue-600/20 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 group mt-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-white" />
                    <span>Verifying Access...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to Dashboard</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Footer note */}
          <div className="text-center text-xs text-slate-500">
            Facing permission issues?{" "}
            <a href="mailto:admin@just2car.com" className="text-blue-600 hover:underline font-semibold">
              Contact Enterprise Admin
            </a>
          </div>

        </div>
      </div>

    </div>
  );
}





