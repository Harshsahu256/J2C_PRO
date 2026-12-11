import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Building2,
  CalendarDays,
  ShieldCheck,
  Loader2
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { getInspectionProfile } from "@/services/inspectionService"; // 👈 Import from Service
 
const InspectionProfile = () => {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
 
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        // 👇 Calling the service function (No direct URL here)
        const res = await getInspectionProfile();
       
        if (res?.success) {
          setProfile(res.data);
        } else {
          setError(res?.message || "Failed to load profile");
        }
      } catch (err) {
        setError("Something went wrong while fetching profile.");
      } finally {
        setLoading(false);
      }
    };
 
    fetchProfile();
  }, []);
 
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
      </div>
    );
  }
 
  if (error) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-50">
        <div className="text-red-500 font-bold bg-red-50 px-6 py-4 rounded-xl border border-red-200">
          {error}
        </div>
      </div>
    );
  }
 
  if (!profile) return null;
 
  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 flex justify-center">
      <Card className="w-full max-w-4xl shadow-xl shadow-indigo-100/50 border-none bg-white rounded-3xl overflow-hidden">
       
        {/* Header Background */}
      <div className="h-32 bg-slate-800 relative">
          <div className="absolute -bottom-16 left-8 md:left-12">
            <div className="relative">
              <div className="w-32 h-32 rounded-2xl border-4 border-white shadow-lg overflow-hidden bg-white">
                {profile.profileImage ? (
                  <img
                    src={profile.profileImage}
                    alt={profile.fullName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400">
                    <User className="w-12 h-12" />
                  </div>
                )}
              </div>
              {/* Online Status Dot */}
              <div className="absolute bottom-2 right-2 bg-emerald-500 border-2 border-white w-4 h-4 rounded-full"></div>
            </div>
          </div>
        </div>
 
        <CardContent className="pt-20 px-8 pb-10">
         
          {/* Title Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-black text-slate-900 capitalize">{profile.fullName}</h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider rounded-full border border-indigo-100">
                  Inspection Officer
                </span>
                <span className="text-sm text-slate-400 font-medium flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  ID: <span className="font-mono text-slate-600">{profile._id.slice(-6).toUpperCase()}</span>
                </span>
              </div>
            </div>
           
            <div className="text-right hidden md:block">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Joined On</p>
              <div className="flex items-center gap-2 text-slate-600 font-medium justify-end">
                <CalendarDays className="w-4 h-4" />
                {new Date(profile.createdAt).toLocaleDateString('en-IN', {
                  year: 'numeric', month: 'long', day: 'numeric'
                })}
              </div>
            </div>
          </div>
 
          <hr className="border-slate-100 mb-8" />
 
          {/* Details Grid */}
          <div className="grid md:grid-cols-2 gap-8">
           
            {/* Contact Information */}
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-2">
                Contact Details
              </h3>
             
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100 group hover:border-indigo-200 transition-colors">
                  <div className="p-2 bg-white rounded-lg shadow-sm text-indigo-600">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase">Email Address</p>
                    <p className="text-slate-700 font-semibold break-all">{profile.email}</p>
                  </div>
                </div>
 
                <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100 group hover:border-indigo-200 transition-colors">
                  <div className="p-2 bg-white rounded-lg shadow-sm text-indigo-600">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase">Phone Number</p>
                    <p className="text-slate-700 font-semibold">+91 {profile.phone}</p>
                  </div>
                </div>
              </div>
            </div>
 
            {/* Location & Franchise Info */}
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-2">
                Area & Franchise
              </h3>
             
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100 group hover:border-indigo-200 transition-colors">
                  <div className="p-2 bg-white rounded-lg shadow-sm text-rose-500">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase">Service Pincode</p>
                    <p className="text-slate-700 font-semibold">{profile.pincode}</p>
                  </div>
                </div>
 
                <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100 group hover:border-indigo-200 transition-colors">
                  <div className="p-2 bg-white rounded-lg shadow-sm text-amber-500">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase">Linked Franchise ID</p>
                    <p className="text-slate-700 font-mono text-xs">{profile.franchiseId}</p>
                  </div>
                </div>
              </div>
            </div>
 
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
 
export default InspectionProfile;