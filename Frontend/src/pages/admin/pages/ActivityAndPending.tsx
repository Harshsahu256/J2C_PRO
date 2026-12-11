import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Clock, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const ActivityAndPending = ({ recentActivities, pendingData }: { recentActivities: any[], pendingData: any[] }) => {
  const navigate = useNavigate();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2 border-border/50 bg-card">
        <CardHeader className="pb-2"><CardTitle className="text-lg font-semibold flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> Recent Activities</CardTitle></CardHeader>
        <CardContent>
          <ScrollArea className="h-[320px] pr-4">
            <div className="space-y-4">
            {recentActivities.map((activity, idx) => (
  <div
    key={idx}
    onClick={() => navigate("/admin/listings")}
    className="flex items-start gap-4 cursor-pointer hover:bg-muted/50 p-2 rounded-lg transition"
  >
    <div
      className={`w-3 h-3 mt-1 rounded-full border-2 ${
        activity.type === "success"
          ? "bg-success border-success"
          : activity.type === "warning"
          ? "bg-warning border-warning"
          : "bg-primary border-primary"
      }`}
    />
    <div className="flex-1 pb-4">
      <p className="text-sm font-medium">{activity.title}</p>
      <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
        <Clock className="h-3 w-3" />
        {activity.time}
      </p>
    </div>
  </div>
))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card">
        <CardHeader className="pb-2"><CardTitle className="text-lg font-semibold flex items-center gap-2"><AlertCircle className="h-4 w-4 text-warning" /> Pending Actions</CardTitle></CardHeader>
        <CardContent className="space-y-1">
          {pendingData.map((action, idx) => (
            <div key={idx} onClick={() => navigate(action.path)} className="flex items-center justify-between p-4 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer group">
              <span className="text-sm font-medium">{action.title}</span>
              <Badge variant="secondary" className="bg-warning/10 text-warning border-warning/20 font-bold">{action.count}</Badge>
            </div>
          ))}
          <div className="mt-6 p-4 rounded-xl bg-muted/30 border border-border/50">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total Pending</span>
              <span className="text-2xl font-bold text-warning">{pendingData.reduce((acc, i) => acc + i.count, 0)}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};