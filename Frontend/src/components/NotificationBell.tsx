

// import { useEffect, useRef, useState } from "react";
// import { io } from "socket.io-client";
// import {
//   Bell,
//   BellRing,
//   BadgeCheck,
//   Building2,
//   Car,
//   CheckCheck,
//   Info,
//   MapPin,
//   Package,
//   RotateCcw,
//   UserPlus,
//   Wallet,
//   X,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";

// interface NotificationItem {
//   _id: string;
//   title: string;
//   message: string;
//   type?: string;
//   link?: string;
//   isRead: boolean;
//   createdAt: string;
// }

// interface Props {
//   apiUrl: string;
//   token: string | null;
//   onNavigate?: (link: string) => void;
// }

// const TOAST_DURATION_MS = 6000;
// const MAX_TOASTS = 3;

// // type -> icon + colors (static class names, Tailwind JIT safe)
// const TYPE_STYLES: Record<string, { icon: any; box: string; bar: string }> = {
//   territory: { icon: MapPin, box: "bg-sky-500/15 text-sky-600", bar: "bg-sky-500" },
//   refund: { icon: RotateCcw, box: "bg-amber-500/15 text-amber-600", bar: "bg-amber-500" },
//   franchise: { icon: Building2, box: "bg-indigo-500/15 text-indigo-600", bar: "bg-indigo-500" },
//   package: { icon: Package, box: "bg-violet-500/15 text-violet-600", bar: "bg-violet-500" },
//   wallet: { icon: Wallet, box: "bg-teal-500/15 text-teal-600", bar: "bg-teal-500" },
//   car_sold: { icon: BadgeCheck, box: "bg-emerald-500/15 text-emerald-600", bar: "bg-emerald-500" },
//   dealer: { icon: UserPlus, box: "bg-blue-500/15 text-blue-600", bar: "bg-blue-500" },
//   listing: { icon: Car, box: "bg-orange-500/15 text-orange-600", bar: "bg-orange-500" },
// };
// const DEFAULT_STYLE = { icon: Info, box: "bg-primary/15 text-primary", bar: "bg-primary" };

// const styleFor = (type?: string) => (type && TYPE_STYLES[type]) || DEFAULT_STYLE;

// const timeAgo = (iso: string) => {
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

// const NotificationBell = ({ apiUrl, token, onNavigate }: Props) => {
//   const [items, setItems] = useState<NotificationItem[]>([]);
//   const [unread, setUnread] = useState(0);
//   const [open, setOpen] = useState(false);
//   const [toasts, setToasts] = useState<NotificationItem[]>([]);
//   const [ringKey, setRingKey] = useState(0); // har nayi notification par bell animation dobara chale

//   const openRef = useRef(open);
//   openRef.current = open;
//   const seenRef = useRef<Set<string>>(new Set()); // jo notifications pehle dikh chuki hain

//   const base = `${apiUrl}/api/v1/notifications`;
//   const headers = {
//     "Content-Type": "application/json",
//     Authorization: `Bearer ${token}`,
//   };

//   const load = async () => {
//     try {
//       const res = await fetch(base, { headers });
//       const data = await res.json();
//       if (data.success) {
//         data.notifications.forEach((x: NotificationItem) => seenRef.current.add(x._id));
//         setItems(data.notifications);
//         setUnread(data.unreadCount);
//       }
//     } catch (e) {
//       console.error("Notification load failed", e);
//     }
//   };

//   useEffect(() => {
//     if (!token) return;
//     load();

//     const socket = io(apiUrl, {
//       auth: { token },
//       transports: ["websocket"],
//     });

//     socket.on("new-notification", (n: NotificationItem) => {
//       if (seenRef.current.has(n._id)) return; // duplicate event roko
//       seenRef.current.add(n._id);

//       setItems((prev) => [n, ...prev]);
//       setUnread((c) => c + 1);
//       setRingKey((k) => k + 1);
//       if (!openRef.current) {
//         setToasts((prev) => [n, ...prev].slice(0, MAX_TOASTS));
//       }
//     });

//     socket.on("connect_error", (e) => console.error("Socket error:", e.message));

//     return () => {
//       socket.disconnect();
//     };
//   }, [token, apiUrl]);

//   const dismissToast = (id: string) => setToasts((prev) => prev.filter((t) => t._id !== id));

//   const markRead = async (n: NotificationItem) => {
//     if (n.isRead) return;
//     try {
//       await fetch(`${base}/${n._id}/read`, { method: "PATCH", headers });
//       setItems((prev) => prev.map((x) => (x._id === n._id ? { ...x, isRead: true } : x)));
//       setUnread((c) => Math.max(0, c - 1));
//     } catch (e) {
//       console.error(e);
//     }
//   };

//   const handleClick = async (n: NotificationItem) => {
//     await markRead(n);
//     dismissToast(n._id);
//     setOpen(false);
//     if (n.link && onNavigate) onNavigate(n.link);
//   };

//   const readAll = async () => {
//     try {
//       await fetch(`${base}/read-all`, { method: "PATCH", headers });
//       setItems((prev) => prev.map((x) => ({ ...x, isRead: true })));
//       setUnread(0);
//       setToasts([]);
//     } catch (e) {
//       console.error(e);
//     }
//   };

//   return (
//     <div className="relative">
//       {/* Animations (Tailwind config me kuch add karne ki zaroorat nahi) */}
//       <style>{`
//         @keyframes nb-ring {
//           0%, 100% { transform: rotate(0); }
//           15% { transform: rotate(14deg); }
//           30% { transform: rotate(-12deg); }
//           45% { transform: rotate(9deg); }
//           60% { transform: rotate(-6deg); }
//           75% { transform: rotate(3deg); }
//         }
//         @keyframes nb-toast-in {
//           from { opacity: 0; transform: translateY(-10px) scale(.96); }
//           to { opacity: 1; transform: translateY(0) scale(1); }
//         }
//         @keyframes nb-progress {
//           from { transform: scaleX(1); }
//           to { transform: scaleX(0); }
//         }
//         @keyframes nb-ping {
//           0% { transform: scale(1); opacity: .6; }
//           100% { transform: scale(2.2); opacity: 0; }
//         }
//         .nb-ring { animation: nb-ring .9s ease-in-out; transform-origin: 50% 0; }
//         .nb-toast { animation: nb-toast-in .28s cubic-bezier(.2,.8,.2,1); }
//         .nb-progress { transform-origin: left; animation: nb-progress ${TOAST_DURATION_MS}ms linear forwards; }
//         .nb-toast:hover .nb-progress { animation-play-state: paused; }
//         .nb-ping { animation: nb-ping 1.4s ease-out 2; }
//         @media (prefers-reduced-motion: reduce) {
//           .nb-ring, .nb-toast, .nb-ping { animation: none; }
//         }
//       `}</style>

//       <DropdownMenu
//         open={open}
//         onOpenChange={(v) => {
//           setOpen(v);
//           if (v) setToasts([]); // dropdown khulte hi popups hata do
//         }}
//       >
//         <DropdownMenuTrigger asChild>
//           <Button
//             variant="ghost"
//             size="icon"
//             aria-label={unread > 0 ? `${unread} unread notifications` : "Notifications"}
//             className="relative transition-all duration-300 hover:glass-card hover:scale-110"
//           >
//             <span key={ringKey} className={ringKey > 0 ? "nb-ring inline-flex" : "inline-flex"}>
//               {unread > 0 ? <BellRing className="h-5 w-5" /> : <Bell className="h-5 w-5" />}
//             </span>
//             {unread > 0 && (
//               <>
//                 <span
//                   key={`ping-${ringKey}`}
//                   className="nb-ping absolute -top-1 -right-1 h-[18px] w-[18px] rounded-full bg-destructive"
//                 />
//                 <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-destructive text-destructive-foreground text-[10px] font-semibold rounded-full flex items-center justify-center shadow-sm">
//                   {unread > 99 ? "99+" : unread}
//                 </span>
//               </>
//             )}
//           </Button>
//         </DropdownMenuTrigger>

//         <DropdownMenuContent
//           className="w-96 max-w-[92vw] p-0 glass-card border-border/50 backdrop-blur-xl overflow-hidden"
//           align="end"
//           sideOffset={8}
//         >
//           <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
//             <div className="flex items-center gap-2">
//               <h4 className="text-sm font-semibold">Notifications</h4>
//               {unread > 0 && (
//                 <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-semibold text-primary">
//                   {unread} new
//                 </span>
//               )}
//             </div>
//             {unread > 0 && (
//               <button
//                 onClick={readAll}
//                 className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
//               >
//                 <CheckCheck className="h-3.5 w-3.5" />
//                 Mark all read
//               </button>
//             )}
//           </div>

//           <div className="max-h-[26rem] overflow-y-auto">
//             {items.length === 0 ? (
//               <div className="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center">
//                 <div className="rounded-full bg-muted p-3">
//                   <Bell className="h-5 w-5 text-muted-foreground" />
//                 </div>
//                 <p className="text-sm font-medium">You're all caught up</p>
//                 <p className="text-xs text-muted-foreground">Nayi notifications yahan dikhengi.</p>
//               </div>
//             ) : (
//               items.map((n) => {
//                 const s = styleFor(n.type);
//                 const Icon = s.icon;
//                 return (
//                   <div
//                     key={n._id}
//                     onClick={() => handleClick(n)}
//                     className={`relative flex cursor-pointer items-start gap-3 border-b border-border/30 px-4 py-3 transition-colors hover:bg-primary/10 ${
//                       n.isRead ? "" : "bg-primary/5"
//                     }`}
//                   >
//                     {!n.isRead && <span className={`absolute left-0 top-0 h-full w-0.5 ${s.bar}`} />}
//                     <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${s.box}`}>
//                       <Icon className="h-4 w-4" />
//                     </div>
//                     <div className="min-w-0 flex-1">
//                       <div className="flex items-start justify-between gap-2">
//                         <p className={`text-sm leading-snug ${n.isRead ? "font-medium" : "font-semibold"}`}>
//                           {n.title}
//                         </p>
//                         {!n.isRead && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />}
//                       </div>
//                       <p className="mt-0.5 text-xs text-muted-foreground whitespace-pre-line break-words line-clamp-3">
//                         {n.message}
//                       </p>
//                       <p className="mt-1 text-[10px] text-muted-foreground">{timeAgo(n.createdAt)}</p>
//                     </div>
//                   </div>
//                 );
//               })
//             )}
//           </div>
//         </DropdownMenuContent>
//       </DropdownMenu>

//       {/* Bell ke neeche aane wala popup (naya notification aate hi) */}
//       {toasts.length > 0 && (
//         <div
//           className="absolute right-0 top-full z-[70] mt-3 flex w-80 max-w-[92vw] flex-col gap-2"
//           aria-live="polite"
//         >
//           {toasts.map((t) => {
//             const s = styleFor(t.type);
//             const Icon = s.icon;
//             return (
//               <div
//                 key={t._id}
//                 role="status"
//                 onClick={() => handleClick(t)}
//                 className="nb-toast group relative cursor-pointer overflow-hidden rounded-xl border border-border/60 bg-background/95 shadow-xl backdrop-blur-xl"
//               >
//                 {/* bell ki taraf ishara karta chhota arrow */}
//                 <span className="absolute -top-1 right-4 h-2 w-2 rotate-45 border-l border-t border-border/60 bg-background" />

//                 <div className="flex items-start gap-3 p-3 pr-8">
//                   <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${s.box}`}>
//                     <Icon className="h-4 w-4" />
//                   </div>
//                   <div className="min-w-0">
//                     <p className="text-sm font-semibold leading-snug">{t.title}</p>
//                     <p className="mt-0.5 text-xs text-muted-foreground whitespace-pre-line break-words line-clamp-2">
//                       {t.message}
//                     </p>
//                     <p className="mt-1 text-[10px] font-medium text-primary">Click to view</p>
//                   </div>
//                 </div>

//                 <button
//                   aria-label="Dismiss"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     dismissToast(t._id);
//                   }}
//                   className="absolute right-2 top-2 rounded-full p-1 text-muted-foreground opacity-60 transition hover:bg-muted hover:opacity-100"
//                 >
//                   <X className="h-3.5 w-3.5" />
//                 </button>

//                 {/* auto-dismiss progress bar; hover par ruk jata hai */}
//                 <div className="h-0.5 w-full bg-muted">
//                   <div
//                     className={`nb-progress h-full w-full ${s.bar}`}
//                     onAnimationEnd={() => dismissToast(t._id)}
//                   />
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// };

// export default NotificationBell;  

import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { ArrowRight, Bell, BellRing, CheckCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NB_CHANGED_EVENT,
  NB_NEW_EVENT,
  NotificationItem,
  styleFor,
  timeAgo,
} from "@/components/notification-utils";

interface Props {
  apiUrl: string;
  token: string | null;
  onNavigate?: (link: string) => void;
  viewAllLink?: string; // jaise "/admin/notifications"
}

const TOAST_DURATION_MS = 6000;
const MAX_TOASTS = 3;

const NotificationBell = ({ apiUrl, token, onNavigate, viewAllLink }: Props) => {
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [unread, setUnread] = useState(0);
  const [open, setOpen] = useState(false);
  const [toasts, setToasts] = useState<NotificationItem[]>([]);
  const [ringKey, setRingKey] = useState(0); // har nayi notification par bell animation dobara chale

  const openRef = useRef(open);
  openRef.current = open;
  const seenRef = useRef<Set<string>>(new Set()); // jo notifications pehle dikh chuki hain

  const base = `${apiUrl}/api/v1/notifications`;
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  const load = async () => {
    try {
      const res = await fetch(base, { headers });
      const data = await res.json();
      if (data.success) {
        data.notifications.forEach((x: NotificationItem) => seenRef.current.add(x._id));
        setItems(data.notifications);
        setUnread(data.unreadCount);
      }
    } catch (e) {
      console.error("Notification load failed", e);
    }
  };

  useEffect(() => {
    if (!token) return;
    load();

    const socket = io(apiUrl, {
      auth: { token },
      transports: ["websocket"],
    });

    socket.on("new-notification", (n: NotificationItem) => {
      if (seenRef.current.has(n._id)) return; // duplicate event roko
      seenRef.current.add(n._id);

      setItems((prev) => [n, ...prev]);
      setUnread((c) => c + 1);
      setRingKey((k) => k + 1);
      if (!openRef.current) {
        setToasts((prev) => [n, ...prev].slice(0, MAX_TOASTS));
      }
      // Notifications page khula ho to use bhi batao
      window.dispatchEvent(new CustomEvent(NB_NEW_EVENT, { detail: n }));
    });

    socket.on("connect_error", (e) => console.error("Socket error:", e.message));

    // Notifications page me read/unread badla to bell ko dobara sync karo
    const onChanged = () => load();
    window.addEventListener(NB_CHANGED_EVENT, onChanged);

    return () => {
      window.removeEventListener(NB_CHANGED_EVENT, onChanged);
      socket.disconnect();
    };
  }, [token, apiUrl]);

  const dismissToast = (id: string) => setToasts((prev) => prev.filter((t) => t._id !== id));

  const markRead = async (n: NotificationItem) => {
    if (n.isRead) return;
    try {
      await fetch(`${base}/${n._id}/read`, { method: "PATCH", headers });
      setItems((prev) => prev.map((x) => (x._id === n._id ? { ...x, isRead: true } : x)));
      setUnread((c) => Math.max(0, c - 1));
      window.dispatchEvent(new Event(NB_CHANGED_EVENT));
    } catch (e) {
      console.error(e);
    }
  };

  const handleClick = async (n: NotificationItem) => {
    await markRead(n);
    dismissToast(n._id);
    setOpen(false);
    if (n.link && onNavigate) onNavigate(n.link);
  };

  const readAll = async () => {
    try {
      await fetch(`${base}/read-all`, { method: "PATCH", headers });
      setItems((prev) => prev.map((x) => ({ ...x, isRead: true })));
      setUnread(0);
      setToasts([]);
      window.dispatchEvent(new Event(NB_CHANGED_EVENT));
    } catch (e) {
      console.error(e);
    }
  };

  const goViewAll = () => {
    setOpen(false);
    if (viewAllLink && onNavigate) onNavigate(viewAllLink);
  };

  return (
    <div className="relative">
      {/* Animations (Tailwind config me kuch add karne ki zaroorat nahi) */}
      <style>{`
        @keyframes nb-ring {
          0%, 100% { transform: rotate(0); }
          15% { transform: rotate(14deg); }
          30% { transform: rotate(-12deg); }
          45% { transform: rotate(9deg); }
          60% { transform: rotate(-6deg); }
          75% { transform: rotate(3deg); }
        }
        @keyframes nb-toast-in {
          from { opacity: 0; transform: translateY(-10px) scale(.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes nb-progress {
          from { transform: scaleX(1); }
          to { transform: scaleX(0); }
        }
        @keyframes nb-ping {
          0% { transform: scale(1); opacity: .6; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        .nb-ring { animation: nb-ring .9s ease-in-out; transform-origin: 50% 0; }
        .nb-toast { animation: nb-toast-in .28s cubic-bezier(.2,.8,.2,1); }
        .nb-progress { transform-origin: left; animation: nb-progress ${TOAST_DURATION_MS}ms linear forwards; }
        .nb-toast:hover .nb-progress { animation-play-state: paused; }
        .nb-ping { animation: nb-ping 1.4s ease-out 2; }
        @media (prefers-reduced-motion: reduce) {
          .nb-ring, .nb-toast, .nb-ping { animation: none; }
        }
      `}</style>

      <DropdownMenu
        open={open}
        onOpenChange={(v) => {
          setOpen(v);
          if (v) setToasts([]); // dropdown khulte hi popups hata do
        }}
      >
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label={unread > 0 ? `${unread} unread notifications` : "Notifications"}
            className="relative transition-all duration-300 hover:glass-card hover:scale-110"
          >
            <span key={ringKey} className={ringKey > 0 ? "nb-ring inline-flex" : "inline-flex"}>
              {unread > 0 ? <BellRing className="h-5 w-5" /> : <Bell className="h-5 w-5" />}
            </span>
            {unread > 0 && (
              <>
                <span
                  key={`ping-${ringKey}`}
                  className="nb-ping absolute -top-1 -right-1 h-[18px] w-[18px] rounded-full bg-destructive"
                />
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-destructive text-destructive-foreground text-[10px] font-semibold rounded-full flex items-center justify-center shadow-sm">
                  {unread > 99 ? "99+" : unread}
                </span>
              </>
            )}
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          className="w-96 max-w-[92vw] p-0 glass-card border-border/50 backdrop-blur-xl overflow-hidden"
          align="end"
          sideOffset={8}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-semibold">Notifications</h4>
              {unread > 0 && (
                <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-semibold text-primary">
                  {unread} new
                </span>
              )}
            </div>
            {unread > 0 && (
              <button
                onClick={readAll}
                className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                Mark all read
              </button>
            )}
          </div>

          <div className="max-h-[22rem] overflow-y-auto">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center">
                <div className="rounded-full bg-muted p-3">
                  <Bell className="h-5 w-5 text-muted-foreground" />
                </div>
                <p className="text-sm font-medium">You're all caught up</p>
                <p className="text-xs text-muted-foreground">Nayi notifications yahan dikhengi.</p>
              </div>
            ) : (
              items.slice(0, 10).map((n) => {
                const s = styleFor(n.type);
                const Icon = s.icon;
                return (
                  <div
                    key={n._id}
                    onClick={() => handleClick(n)}
                    className={`relative flex cursor-pointer items-start gap-3 border-b border-border/30 px-4 py-3 transition-colors hover:bg-primary/10 ${
                      n.isRead ? "" : "bg-primary/5"
                    }`}
                  >
                    {!n.isRead && <span className={`absolute left-0 top-0 h-full w-0.5 ${s.bar}`} />}
                    <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${s.box}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className={`text-sm leading-snug ${n.isRead ? "font-medium" : "font-semibold"}`}>
                          {n.title}
                        </p>
                        {!n.isRead && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />}
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground whitespace-pre-line break-words line-clamp-3">
                        {n.message}
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{timeAgo(n.createdAt)}</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {viewAllLink && (
            <button
              onClick={goViewAll}
              className="flex w-full items-center justify-center gap-1.5 border-t border-border/50 px-4 py-2.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/10"
            >
              View all notifications
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Bell ke neeche aane wala popup (naya notification aate hi) */}
      {toasts.length > 0 && (
        <div
          className="absolute right-0 top-full z-[70] mt-3 flex w-80 max-w-[92vw] flex-col gap-2"
          aria-live="polite"
        >
          {toasts.map((t) => {
            const s = styleFor(t.type);
            const Icon = s.icon;
            return (
              <div
                key={t._id}
                role="status"
                onClick={() => handleClick(t)}
                className="nb-toast group relative cursor-pointer overflow-hidden rounded-xl border border-border/60 bg-background/95 shadow-xl backdrop-blur-xl"
              >
                {/* bell ki taraf ishara karta chhota arrow */}
                <span className="absolute -top-1 right-4 h-2 w-2 rotate-45 border-l border-t border-border/60 bg-background" />

                <div className="flex items-start gap-3 p-3 pr-8">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${s.box}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-snug">{t.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground whitespace-pre-line break-words line-clamp-2">
                      {t.message}
                    </p>
                    <p className="mt-1 text-[10px] font-medium text-primary">Click to view</p>
                  </div>
                </div>

                <button
                  aria-label="Dismiss"
                  onClick={(e) => {
                    e.stopPropagation();
                    dismissToast(t._id);
                  }}
                  className="absolute right-2 top-2 rounded-full p-1 text-muted-foreground opacity-60 transition hover:bg-muted hover:opacity-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>

                {/* auto-dismiss progress bar; hover par ruk jata hai */}
                <div className="h-0.5 w-full bg-muted">
                  <div
                    className={`nb-progress h-full w-full ${s.bar}`}
                    onAnimationEnd={() => dismissToast(t._id)}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default NotificationBell;