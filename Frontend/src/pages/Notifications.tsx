// import { useCallback, useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Bell, CheckCheck, Loader2 } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import {
//   NB_CHANGED_EVENT,
//   NB_NEW_EVENT,
//   NotificationItem,
//   styleFor,
//   timeAgo,
// } from "@/components/notification-utils";
// // @ts-ignore (api.js hai, TS error na aaye to ye line hata sakte ho)
// import { BASE_URL } from "@/authapi/api";

// // BASE_URL = http://localhost:3010/api/v1/auth  ->  http://localhost:3010
// const API_URL = String(BASE_URL).replace("/api/v1/auth", "");
// const PAGE_SIZE = 20;

// type Tab = "all" | "unread";

// const dayLabel = (iso: string) => {
//   const d = new Date(iso);
//   const today = new Date();
//   const startOf = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
//   const diffDays = Math.round((startOf(today) - startOf(d)) / 86400000);
//   if (diffDays <= 0) return "Today";
//   if (diffDays === 1) return "Yesterday";
//   return d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
// };

// const Notifications = () => {
//   const navigate = useNavigate();
//   const token = localStorage.getItem("token");

//   const [tab, setTab] = useState<Tab>("all");
//   const [items, setItems] = useState<NotificationItem[]>([]);
//   const [page, setPage] = useState(1);
//   const [hasMore, setHasMore] = useState(false);
//   const [unreadCount, setUnreadCount] = useState(0);
//   const [total, setTotal] = useState(0);
//   const [loading, setLoading] = useState(true);
//   const [loadingMore, setLoadingMore] = useState(false);

//   const base = `${API_URL}/api/v1/notifications`;
//   const headers = useMemo(
//     () => ({ "Content-Type": "application/json", Authorization: `Bearer ${token}` }),
//     [token]
//   );

//   const fetchPage = useCallback(
//     async (p: number, t: Tab) => {
//       const qs = `?page=${p}&limit=${PAGE_SIZE}${t === "unread" ? "&unread=true" : ""}`;
//       const res = await fetch(`${base}${qs}`, { headers });
//       const data = await res.json();
//       if (!data.success) throw new Error(data.message || "Failed to load");
//       return data;
//     },
//     [base, headers]
//   );

//   // tab badalne par ya pehli baar: shuru se load
//   const reload = useCallback(async () => {
//     if (!token) return;
//     try {
//       setLoading(true);
//       const data = await fetchPage(1, tab);
//       setItems(data.notifications);
//       setPage(1);
//       setHasMore(data.hasMore);
//       setUnreadCount(data.unreadCount);
//       setTotal(data.total);
//     } catch (e) {
//       console.error("Notifications load failed", e);
//     } finally {
//       setLoading(false);
//     }
//   }, [fetchPage, tab, token]);

//   useEffect(() => {
//     reload();
//   }, [reload]);

//   // Bell se naya notification aaye to list me upar jodo (page khula ho tab bhi live dikhe)
//   useEffect(() => {
//     const onNew = (e: Event) => {
//       const n = (e as CustomEvent<NotificationItem>).detail;
//       setUnreadCount((c) => c + 1);
//       setTotal((t) => t + 1);
//       setItems((prev) => (prev.some((x) => x._id === n._id) ? prev : [n, ...prev]));
//     };
//     window.addEventListener(NB_NEW_EVENT, onNew);
//     return () => window.removeEventListener(NB_NEW_EVENT, onNew);
//   }, []);

//   const loadMore = async () => {
//     try {
//       setLoadingMore(true);
//       const next = page + 1;
//       const data = await fetchPage(next, tab);
//       setItems((prev) => {
//         const ids = new Set(prev.map((x) => x._id));
//         return [...prev, ...data.notifications.filter((x: NotificationItem) => !ids.has(x._id))];
//       });
//       setPage(next);
//       setHasMore(data.hasMore);
//     } catch (e) {
//       console.error(e);
//     } finally {
//       setLoadingMore(false);
//     }
//   };

//   const openItem = async (n: NotificationItem) => {
//     if (!n.isRead) {
//       try {
//         await fetch(`${base}/${n._id}/read`, { method: "PATCH", headers });
//         setItems((prev) =>
//           tab === "unread"
//             ? prev.filter((x) => x._id !== n._id)
//             : prev.map((x) => (x._id === n._id ? { ...x, isRead: true } : x))
//         );
//         setUnreadCount((c) => Math.max(0, c - 1));
//         window.dispatchEvent(new Event(NB_CHANGED_EVENT)); // bell ka badge sync
//       } catch (e) {
//         console.error(e);
//       }
//     }
//     if (n.link) navigate(n.link);
//   };

//   const markAllRead = async () => {
//     try {
//       await fetch(`${base}/read-all`, { method: "PATCH", headers });
//       setItems((prev) => (tab === "unread" ? [] : prev.map((x) => ({ ...x, isRead: true }))));
//       setUnreadCount(0);
//       setHasMore(false);
//       window.dispatchEvent(new Event(NB_CHANGED_EVENT));
//     } catch (e) {
//       console.error(e);
//     }
//   };

//   // Today / Yesterday / date ke hisaab se group
//   const groups = useMemo(() => {
//     const map = new Map<string, NotificationItem[]>();
//     items.forEach((n) => {
//       const key = dayLabel(n.createdAt);
//       map.set(key, [...(map.get(key) || []), n]);
//     });
//     return Array.from(map.entries());
//   }, [items]);

//   return (
//     <div className="mx-auto w-full max-w-3xl space-y-5">
//       {/* Header */}
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
//           <p className="text-sm text-muted-foreground">
//             {unreadCount > 0
//               ? `${unreadCount} unread · ${total} ${tab === "unread" ? "shown" : "total"}`
//               : "Sab notifications padh li gayi hain"}
//           </p>
//         </div>
//         <Button
//           variant="outline"
//           size="sm"
//           onClick={markAllRead}
//           disabled={unreadCount === 0}
//           className="gap-1.5"
//         >
//           <CheckCheck className="h-4 w-4" />
//           Mark all read
//         </Button>
//       </div>

//       {/* Tabs */}
//       <div className="inline-flex rounded-lg border border-border/60 bg-muted/40 p-1">
//         {(["all", "unread"] as Tab[]).map((t) => (
//           <button
//             key={t}
//             onClick={() => setTab(t)}
//             className={`flex items-center gap-1.5 rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
//               tab === t
//                 ? "bg-background text-foreground shadow-sm"
//                 : "text-muted-foreground hover:text-foreground"
//             }`}
//           >
//             {t === "all" ? "All" : "Unread"}
//             {t === "unread" && unreadCount > 0 && (
//               <span className="rounded-full bg-primary px-1.5 text-[10px] font-semibold text-primary-foreground">
//                 {unreadCount > 99 ? "99+" : unreadCount}
//               </span>
//             )}
//           </button>
//         ))}
//       </div>

//       {/* List */}
//       <div className="overflow-hidden rounded-xl border border-border/60 glass-card">
//         {loading ? (
//           <div className="flex items-center justify-center gap-2 py-16 text-sm text-muted-foreground">
//             <Loader2 className="h-4 w-4 animate-spin" />
//             Loading...
//           </div>
//         ) : items.length === 0 ? (
//           <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
//             <div className="rounded-full bg-muted p-4">
//               <Bell className="h-6 w-6 text-muted-foreground" />
//             </div>
//             <p className="text-sm font-semibold">
//               {tab === "unread" ? "Koi unread notification nahi" : "Abhi koi notification nahi"}
//             </p>
//             <p className="text-xs text-muted-foreground">Nayi notifications yahan apne aap dikhengi.</p>
//           </div>
//         ) : (
//           groups.map(([label, list]) => (
//             <div key={label}>
//               <div className="sticky top-0 z-10 border-b border-border/40 bg-muted/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground backdrop-blur">
//                 {label}
//               </div>
//               {list.map((n) => {
//                 const s = styleFor(n.type);
//                 const Icon = s.icon;
//                 return (
//                   <div
//                     key={n._id}
//                     onClick={() => openItem(n)}
//                     className={`relative flex cursor-pointer items-start gap-3 border-b border-border/30 px-4 py-4 transition-colors hover:bg-primary/10 ${
//                       n.isRead ? "" : "bg-primary/5"
//                     }`}
//                   >
//                     {!n.isRead && <span className={`absolute left-0 top-0 h-full w-1 ${s.bar}`} />}
//                     <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${s.box}`}>
//                       <Icon className="h-5 w-5" />
//                     </div>
//                     <div className="min-w-0 flex-1">
//                       <div className="flex flex-wrap items-center gap-2">
//                         <p className={`text-sm ${n.isRead ? "font-medium" : "font-semibold"}`}>{n.title}</p>
//                         <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${s.box}`}>
//                           {s.label}
//                         </span>
//                         {!n.isRead && <span className="h-2 w-2 rounded-full bg-primary" />}
//                       </div>
//                       <p className="mt-1 whitespace-pre-line break-words text-sm text-muted-foreground">
//                         {n.message}
//                       </p>
//                       <p className="mt-1.5 text-[11px] text-muted-foreground">
//                         {timeAgo(n.createdAt)} · {new Date(n.createdAt).toLocaleString()}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           ))
//         )}
//       </div>

//       {/* Load more */}
//       {!loading && hasMore && (
//         <div className="flex justify-center">
//           <Button variant="outline" onClick={loadMore} disabled={loadingMore} className="gap-2">
//             {loadingMore && <Loader2 className="h-4 w-4 animate-spin" />}
//             Load more
//           </Button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Notifications;
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, Check, CheckCheck, Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NB_CHANGED_EVENT,
  NB_NEW_EVENT,
  NotificationItem,
  styleFor,
  timeAgo,
} from "@/components/notification-utils";
// @ts-ignore (api.js hai, TS error na aaye to ye line hata sakte ho)
import { BASE_URL } from "@/authapi/api";

// BASE_URL = http://localhost:3010/api/v1/auth  ->  http://localhost:3010
const API_URL = String(BASE_URL).replace("/api/v1/auth", "");
const PAGE_SIZE = 20;

type Tab = "all" | "unread";

const dayLabel = (iso: string) => {
  const d = new Date(iso);
  const today = new Date();
  const startOf = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diffDays = Math.round((startOf(today) - startOf(d)) / 86400000);
  if (diffDays <= 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  return d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
};

const SkeletonRow = () => (
  <div className="flex items-start gap-3 border-b border-border/30 px-4 py-4">
    <div className="h-10 w-10 shrink-0 animate-pulse rounded-full bg-muted" />
    <div className="flex-1 space-y-2">
      <div className="h-3.5 w-1/3 animate-pulse rounded bg-muted" />
      <div className="h-3 w-3/4 animate-pulse rounded bg-muted/70" />
    </div>
  </div>
);

const Notifications = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [tab, setTab] = useState<Tab>("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const base = `${API_URL}/api/v1/notifications`;
  const headers = useMemo(
    () => ({ "Content-Type": "application/json", Authorization: `Bearer ${token}` }),
    [token]
  );

  const fetchPage = useCallback(
    async (p: number, t: Tab) => {
      const qs = `?page=${p}&limit=${PAGE_SIZE}${t === "unread" ? "&unread=true" : ""}`;
      const res = await fetch(`${base}${qs}`, { headers });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Failed to load");
      return data;
    },
    [base, headers]
  );

  const reload = useCallback(async () => {
    if (!token) return;
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPage(1, tab);
      setItems(data.notifications);
      setPage(1);
      setHasMore(data.hasMore);
      setUnreadCount(data.unreadCount);
    } catch (e: any) {
      console.error("Notifications load failed", e);
      setError(e?.message || "Could not load notifications");
    } finally {
      setLoading(false);
    }
  }, [fetchPage, tab, token]);

  useEffect(() => {
    reload();
  }, [reload]);

  // Bell se naya notification aaye to list me upar jodo
  useEffect(() => {
    const onNew = (e: Event) => {
      const n = (e as CustomEvent<NotificationItem>).detail;
      setUnreadCount((c) => c + 1);
      setItems((prev) => (prev.some((x) => x._id === n._id) ? prev : [n, ...prev]));
    };
    window.addEventListener(NB_NEW_EVENT, onNew);
    return () => window.removeEventListener(NB_NEW_EVENT, onNew);
  }, []);

  const loadMore = async () => {
    try {
      setLoadingMore(true);
      const next = page + 1;
      const data = await fetchPage(next, tab);
      setItems((prev) => {
        const ids = new Set(prev.map((x) => x._id));
        return [...prev, ...data.notifications.filter((x: NotificationItem) => !ids.has(x._id))];
      });
      setPage(next);
      setHasMore(data.hasMore);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingMore(false);
    }
  };

  const markRead = async (n: NotificationItem) => {
    if (n.isRead) return;
    try {
      await fetch(`${base}/${n._id}/read`, { method: "PATCH", headers });
      setItems((prev) =>
        tab === "unread"
          ? prev.filter((x) => x._id !== n._id)
          : prev.map((x) => (x._id === n._id ? { ...x, isRead: true } : x))
      );
      setUnreadCount((c) => Math.max(0, c - 1));
      window.dispatchEvent(new Event(NB_CHANGED_EVENT)); // bell ka badge sync
    } catch (e) {
      console.error(e);
    }
  };

  const openItem = async (n: NotificationItem) => {
    await markRead(n);
    if (n.link) navigate(n.link);
  };

  const markAllRead = async () => {
    try {
      await fetch(`${base}/read-all`, { method: "PATCH", headers });
      setItems((prev) => (tab === "unread" ? [] : prev.map((x) => ({ ...x, isRead: true }))));
      setUnreadCount(0);
      setHasMore(false);
      window.dispatchEvent(new Event(NB_CHANGED_EVENT));
    } catch (e) {
      console.error(e);
    }
  };

  // sirf tab type ek se zyada ho tabhi dropdown dikhega
  const types = useMemo(() => Array.from(new Set(items.map((n) => n.type))), [items]);

  useEffect(() => {
    if (typeFilter !== "all" && !types.includes(typeFilter)) setTypeFilter("all");
  }, [types, typeFilter]);

  const visible = useMemo(
    () => (typeFilter === "all" ? items : items.filter((n) => n.type === typeFilter)),
    [items, typeFilter]
  );

  const groups = useMemo(() => {
    const map = new Map<string, NotificationItem[]>();
    visible.forEach((n) => {
      const key = dayLabel(n.createdAt);
      map.set(key, [...(map.get(key) || []), n]);
    });
    return Array.from(map.entries());
  }, [visible]);

  return (
    <div className="w-full space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={reload}
            disabled={loading}
            aria-label="Refresh"
            title="Refresh"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={markAllRead}
            disabled={unreadCount === 0}
            className="gap-1.5"
          >
            <CheckCheck className="h-4 w-4" />
            Mark all as read
          </Button>
        </div>
      </div>

      {/* Tabs + optional type filter */}
      <div className="flex items-center justify-between gap-2">
        <div role="tablist" className="inline-flex rounded-lg border border-border/60 bg-muted/40 p-1">
          {(["all", "unread"] as Tab[]).map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`flex select-none items-center gap-1.5 rounded-md px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
                tab === t
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t === "all" ? "All" : "Unread"}
              {t === "unread" && unreadCount > 0 && (
                <span className="rounded-full bg-primary px-1.5 text-[10px] font-semibold text-primary-foreground">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {types.length > 1 && (
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            aria-label="Filter by type"
            className="h-9 rounded-lg border border-border/60 bg-background/60 px-3 text-sm text-foreground outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
          >
            <option value="all">All types</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {styleFor(t).label}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* List */}
      <div className="overflow-hidden rounded-xl border border-border/60 glass-card">
        {loading ? (
          Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
        ) : error ? (
          <div className="flex flex-col items-center gap-3 px-6 py-14 text-center">
            <p className="text-sm font-semibold">Couldn't load notifications</p>
            <p className="text-xs text-muted-foreground">{error}</p>
            <Button size="sm" variant="outline" onClick={reload}>
              Try again
            </Button>
          </div>
        ) : visible.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
            <div className="rounded-full bg-muted p-4">
              <Bell className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-sm font-semibold">
              {tab === "unread" ? "No unread notifications" : "No notifications yet"}
            </p>
            <p className="text-xs text-muted-foreground">New notifications will show up here.</p>
          </div>
        ) : (
          groups.map(([label, list]) => (
            <div key={label}>
              <div className="sticky top-0 z-10 border-b border-border/40 bg-muted/60 px-4 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur">
                {label}
              </div>
              {list.map((n) => {
                const s = styleFor(n.type);
                const Icon = s.icon;
                return (
                  <div
                    key={n._id}
                    onClick={() => openItem(n)}
                    className={`group relative flex cursor-pointer items-start gap-3 border-b border-border/30 px-4 py-3.5 transition-colors hover:bg-primary/10 ${
                      n.isRead ? "" : "bg-primary/5"
                    }`}
                  >
                    {!n.isRead && <span className={`absolute left-0 top-0 h-full w-1 ${s.bar}`} />}
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${s.box}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className={`truncate text-sm ${n.isRead ? "font-medium" : "font-semibold"}`}>
                          {n.title}
                        </p>
                        {!n.isRead && <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />}
                      </div>
                      <p className="mt-0.5 line-clamp-2 whitespace-pre-line break-words text-sm text-muted-foreground">
                        {n.message}
                      </p>
                      <p className="mt-1 text-[11px] text-muted-foreground">{timeAgo(n.createdAt)}</p>
                    </div>
                    {!n.isRead && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 shrink-0 sm:opacity-0 sm:group-hover:opacity-100"
                        onClick={(e) => {
                          e.stopPropagation();
                          markRead(n);
                        }}
                        aria-label="Mark as read"
                        title="Mark as read"
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                );
              })}
            </div>
          ))
        )}
      </div>

      {/* Load more */}
      {!loading && !error && hasMore && (
        <div className="flex justify-center">
          <Button variant="outline" onClick={loadMore} disabled={loadingMore} className="gap-2">
            {loadingMore && <Loader2 className="h-4 w-4 animate-spin" />}
            Load more
          </Button>
        </div>
      )}
    </div>
  );
};

export default Notifications;