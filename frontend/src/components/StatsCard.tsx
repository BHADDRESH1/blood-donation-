import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: { value: number; isPositive: boolean };
  gradient?: "hero" | "trust" | "success" | "warning";
}

const gradientClasses = {
  hero: "bg-gradient-hero",
  trust: "bg-gradient-trust",
  success: "bg-gradient-success",
  warning: "from-warning to-amber-400 bg-gradient-to-br",
};

export function StatsCard({ title, value, subtitle, icon: Icon, trend, gradient = "hero" }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <Card variant="elevated" className="overflow-hidden">
        <CardContent className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium mb-1">{title}</p>
              <p className="text-3xl font-bold font-display text-foreground">{value}</p>
              {subtitle && (
                <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
              )}
              {trend && (
                <p className={`text-sm mt-2 font-medium ${trend.isPositive ? "text-success" : "text-destructive"}`}>
                  {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}% this month
                </p>
              )}
            </div>
            <div className={`p-3 rounded-xl ${gradientClasses[gradient]}`}>
              <Icon className="h-6 w-6 text-primary-foreground" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
