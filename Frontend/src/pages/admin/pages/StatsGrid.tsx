import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AnimatedCounter = ({ value, prefix = "" }: { value: number; prefix?: string }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTime: number;
    let animationFrame: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / 2000, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) animationFrame = requestAnimationFrame(animate);
      else setCount(value);
    };
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [value]);
  return <>{prefix}{count.toLocaleString("en-IN")}</>;
};

export const StatsGrid = ({ statsData }: { statsData: any[] }) => {
  const navigate = useNavigate();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {statsData.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card 
              onClick={() => stat.path && navigate(stat.path)}
              className={`relative overflow-hidden group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card ${stat.path ? 'cursor-pointer' : ''}`}
            >
              <div
                className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity"
                style={{ background: `linear-gradient(135deg, hsl(var(--${stat.color})) 0%, transparent 100%)` }}
              />
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 rounded-xl" style={{ backgroundColor: `hsl(var(--${stat.color}) / 0.1)` }}>
                    <Icon className="h-5 w-5" style={{ color: `hsl(var(--${stat.color}))` }} />
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${stat.trendUp ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}`}>
                    {stat.trendUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {stat.trend}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-foreground">
                  <AnimatedCounter value={stat.value} prefix={stat.prefix || ""} />
                </p>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
};