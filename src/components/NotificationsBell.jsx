import { useEffect, useState } from "react";
import axios from "axios";
import { Bell } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

export default function NotificationsBell() {
  const { API, user } = useAuth();
  const [items, setItems] = useState([]);
  const [unread, setUnread] = useState(0);
  const [open, setOpen] = useState(false);

  const load = async () => {
    if (!user) return;
    try {
      const { data } = await axios.get(`${API}/notifications`);
      setItems(data.items);
      setUnread(data.unread);
    } catch (e) {}
  };

  useEffect(() => {
    load();
    const t = setInterval(load, 30000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const markRead = async () => {
    if (unread === 0) return;
    try {
      await axios.put(`${API}/notifications/read-all`);
      setItems((prev) => prev.map((n) => ({ ...n, read: true })));
      setUnread(0);
    } catch (e) {}
  };

  if (!user) return null;

  return (
    <Popover open={open} onOpenChange={(o) => { setOpen(o); if (o) markRead(); }}>
      <PopoverTrigger asChild>
        <button className="relative h-10 w-10 rounded-full inline-flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" data-testid="notifications-bell">
          <Bell className="h-5 w-5" strokeWidth={1.5} />
          {unread > 0 && (
            <span className="absolute top-1.5 right-1.5 h-4 min-w-4 px-1 rounded-full bg-rose-500 text-[10px] font-semibold text-white flex items-center justify-center">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="p-3 border-b border-slate-100 dark:border-slate-800">
          <div className="font-semibold text-sm">Notifications</div>
        </div>
        <div className="max-h-96 overflow-y-auto">
          {items.length === 0 && <div className="p-6 text-center text-sm text-slate-500">No notifications yet</div>}
          {items.map((n) => (
            <div key={n.notification_id} className={`p-3 border-b last:border-b-0 border-slate-100 dark:border-slate-800 text-sm ${!n.read ? "bg-[#CAA952]/5" : ""}`}>
              <div className="text-slate-900 dark:text-slate-100">{n.message}</div>
              <div className="mt-1 text-xs text-slate-500">{new Date(n.created_at).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
