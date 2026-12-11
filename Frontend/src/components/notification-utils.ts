// import {
//   BadgeCheck,
//   Building2,
//   Car,
//   Info,
//   MapPin,
//   Package,
//   RotateCcw,
//   UserPlus,
//   Wallet,
// } from "lucide-react";

// // Bell aur Notifications page dono yahin se icon/colors aur time format lete hain.

// export interface NotificationItem {
//   _id: string;
//   title: string;
//   message: string;
//   type?: string;
//   link?: string;
//   isRead: boolean;
//   createdAt: string;
// }

// // type -> icon + colors (static class names, Tailwind JIT safe)
// export const TYPE_STYLES: Record<string, { icon: any; box: string; bar: string; label: string }> = {
//   territory: { icon: MapPin, box: "bg-sky-500/15 text-sky-600", bar: "bg-sky-500", label: "Territory" },
//   refund: { icon: RotateCcw, box: "bg-amber-500/15 text-amber-600", bar: "bg-amber-500", label: "Refund" },
//   franchise: { icon: Building2, box: "bg-indigo-500/15 text-indigo-600", bar: "bg-indigo-500", label: "Franchise" },
//   package: { icon: Package, box: "bg-violet-500/15 text-violet-600", bar: "bg-violet-500", label: "Package" },
//   wallet: { icon: Wallet, box: "bg-teal-500/15 text-teal-600", bar: "bg-teal-500", label: "Wallet" },
//   car_sold: { icon: BadgeCheck, box: "bg-emerald-500/15 text-emerald-600", bar: "bg-emerald-500", label: "Car Sold" },
//   dealer: { icon: UserPlus, box: "bg-blue-500/15 text-blue-600", bar: "bg-blue-500", label: "Dealer" },
//   listing: { icon: Car, box: "bg-orange-500/15 text-orange-600", bar: "bg-orange-500", label: "Listing" },
// };

// export const DEFAULT_STYLE = {
//   icon: Info,
//   box: "bg-primary/15 text-primary",
//   bar: "bg-primary",
//   label: "General",
// };

// export const styleFor = (type?: string) => (type && TYPE_STYLES[type]) || DEFAULT_STYLE;

// export const timeAgo = (iso: string) => {
//   const diff = Math.max(0, Date.now() - new Date(iso).getTime());
//   const m = Math.floor(diff / 60000);
//   if (m < 1) return "Just now";
//   if (m < 60) return `${m}m ago`;
//   const h = Math.floor(m / 60);
//   if (h < 24) return `${h}h ago`;
//   const d = Math.floor(h / 24);
//   if (d < 7) return `${d}d ago`;
//   return new Date(iso).toLocaleDateString();
// };

// // Bell aur page ke beech sync ke liye window events
// export const NB_NEW_EVENT = "nb:new"; // naya notification aaya (detail = NotificationItem)
// export const NB_CHANGED_EVENT = "nb:changed"; // read/unread badla, dobara load karo

// import {
//   BadgeCheck,
//   Building2,
//   Car,
//   ClipboardCheck,
//   Info,
//   MapPin,
//   Package,
//   RotateCcw,
//   UserPlus,
//   Wallet,
// } from "lucide-react";

// // Bell aur Notifications page dono yahin se icon/colors aur time format lete hain.

// export interface NotificationItem {
//   _id: string;
//   title: string;
//   message: string;
//   type?: string;
//   link?: string;
//   isRead: boolean;
//   createdAt: string;
// }

// // type -> icon + colors (static class names, Tailwind JIT safe)
// export const TYPE_STYLES: Record<string, { icon: any; box: string; bar: string; label: string }> = {
//   territory: { icon: MapPin, box: "bg-sky-500/15 text-sky-600", bar: "bg-sky-500", label: "Territory" },
//   refund: { icon: RotateCcw, box: "bg-amber-500/15 text-amber-600", bar: "bg-amber-500", label: "Refund" },
//   franchise: { icon: Building2, box: "bg-indigo-500/15 text-indigo-600", bar: "bg-indigo-500", label: "Franchise" },
//   package: { icon: Package, box: "bg-violet-500/15 text-violet-600", bar: "bg-violet-500", label: "Package" },
//   wallet: { icon: Wallet, box: "bg-teal-500/15 text-teal-600", bar: "bg-teal-500", label: "Wallet" },
//   car_sold: { icon: BadgeCheck, box: "bg-emerald-500/15 text-emerald-600", bar: "bg-emerald-500", label: "Car Sold" },
//   dealer: { icon: UserPlus, box: "bg-blue-500/15 text-blue-600", bar: "bg-blue-500", label: "Dealer" },
//   listing: { icon: Car, box: "bg-orange-500/15 text-orange-600", bar: "bg-orange-500", label: "Listing" },
//   inspection: { icon: ClipboardCheck, box: "bg-cyan-500/15 text-cyan-600", bar: "bg-cyan-500", label: "Inspection" },
// };

// export const DEFAULT_STYLE = {
//   icon: Info,
//   box: "bg-primary/15 text-primary",
//   bar: "bg-primary",
//   label: "General",
// };

// export const styleFor = (type?: string) => (type && TYPE_STYLES[type]) || DEFAULT_STYLE;

// export const timeAgo = (iso: string) => {
//   const diff = Math.max(0, Date.now() - new Date(iso).getTime());
//   const m = Math.floor(diff / 60000);
//   if (m < 1) return "Just now";
//   if (m < 60) return `${m}m ago`;
//   const h = Math.floor(m / 60);
//   if (h < 24) return `${h}h ago`;
//   const d = Math.floor(h / 24);
//   if (d < 7) return `${d}d ago`;
//   return new Date(iso).toLocaleDateString();
// };

// // Bell aur page ke beech sync ke liye window events
// export const NB_NEW_EVENT = "nb:new"; // naya notification aaya (detail = NotificationItem)
// export const NB_CHANGED_EVENT = "nb:changed"; // read/unread badla, dobara load karo



import {
  BadgeCheck,
  Building2,
  Car,
  ClipboardCheck,
  Info,
  MapPin,
  MessageSquare,
  Package,
  RotateCcw,
  ShieldCheck,
  UserPlus,
  Wallet,
} from "lucide-react";

// Bell aur Notifications page dono yahin se icon/colors aur time format lete hain.

export interface NotificationItem {
  _id: string;
  title: string;
  message: string;
  type?: string;
  link?: string;
  isRead: boolean;
  createdAt: string;
}

// type -> icon + colors (static class names, Tailwind JIT safe)
export const TYPE_STYLES: Record<string, { icon: any; box: string; bar: string; label: string }> = {
  territory: { icon: MapPin, box: "bg-sky-500/15 text-sky-600", bar: "bg-sky-500", label: "Territory" },
  refund: { icon: RotateCcw, box: "bg-amber-500/15 text-amber-600", bar: "bg-amber-500", label: "Refund" },
  franchise: { icon: Building2, box: "bg-indigo-500/15 text-indigo-600", bar: "bg-indigo-500", label: "Franchise" },
  package: { icon: Package, box: "bg-violet-500/15 text-violet-600", bar: "bg-violet-500", label: "Package" },
  wallet: { icon: Wallet, box: "bg-teal-500/15 text-teal-600", bar: "bg-teal-500", label: "Wallet" },
  car_sold: { icon: BadgeCheck, box: "bg-emerald-500/15 text-emerald-600", bar: "bg-emerald-500", label: "Car Sold" },
  dealer: { icon: UserPlus, box: "bg-blue-500/15 text-blue-600", bar: "bg-blue-500", label: "Dealer" },
  listing: { icon: Car, box: "bg-orange-500/15 text-orange-600", bar: "bg-orange-500", label: "Listing" },
  inquiry: { icon: MessageSquare, box: "bg-pink-500/15 text-pink-600", bar: "bg-pink-500", label: "Inquiry" },
  account: { icon: ShieldCheck, box: "bg-rose-500/15 text-rose-600", bar: "bg-rose-500", label: "Account" },
  inspection: { icon: ClipboardCheck, box: "bg-cyan-500/15 text-cyan-600", bar: "bg-cyan-500", label: "Inspection" },
};

export const DEFAULT_STYLE = {
  icon: Info,
  box: "bg-primary/15 text-primary",
  bar: "bg-primary",
  label: "General",
};

export const styleFor = (type?: string) => (type && TYPE_STYLES[type]) || DEFAULT_STYLE;

export const timeAgo = (iso: string) => {
  const diff = Math.max(0, Date.now() - new Date(iso).getTime());
  const m = Math.floor(diff / 60000);
  if (m < 1) return "Just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${d}d ago`;
  return new Date(iso).toLocaleDateString();
};

// Bell aur page ke beech sync ke liye window events
export const NB_NEW_EVENT = "nb:new"; // naya notification aaya (detail = NotificationItem)
export const NB_CHANGED_EVENT = "nb:changed"; // read/unread badla, dobara load karo