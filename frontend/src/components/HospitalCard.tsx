import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Bed, Activity, AlertCircle } from "lucide-react";

interface HospitalCardProps {
  name: string;
  distance: string;
  address: string;
  bedsAvailable: number;
  icuAvailable: number;
  emergencyStatus: "open" | "busy" | "full";
  phone: string;
  onNavigate?: () => void;
  onCall?: () => void;
}

const statusConfig = {
  open: { label: "Open", variant: "success" as const },
  busy: { label: "Busy", variant: "warning" as const },
  full: { label: "Full", variant: "destructive" as const },
};

export function HospitalCard({
  name,
  distance,
  address,
  bedsAvailable,
  icuAvailable,
  emergencyStatus,
  phone,
  onNavigate,
  onCall,
}: HospitalCardProps) {
  const status = statusConfig[emergencyStatus];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <Card variant="elevated" className="overflow-hidden">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-lg">{name}</CardTitle>
              <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                <MapPin className="h-3.5 w-3.5" />
                {distance} away
              </p>
            </div>
            <Badge variant={status.variant}>
              <Activity className="h-3 w-3 mr-1" />
              {status.label}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{address}</p>

          {/* Availability stats */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="rounded-lg bg-secondary/50 p-3 text-center">
              <div className="flex items-center justify-center gap-1 text-muted-foreground text-xs mb-1">
                <Bed className="h-3.5 w-3.5" />
                Beds
              </div>
              <p className={`text-xl font-bold ${bedsAvailable > 5 ? "text-success" : bedsAvailable > 0 ? "text-warning" : "text-destructive"}`}>
                {bedsAvailable}
              </p>
            </div>
            <div className="rounded-lg bg-secondary/50 p-3 text-center">
              <div className="flex items-center justify-center gap-1 text-muted-foreground text-xs mb-1">
                <AlertCircle className="h-3.5 w-3.5" />
                ICU
              </div>
              <p className={`text-xl font-bold ${icuAvailable > 2 ? "text-success" : icuAvailable > 0 ? "text-warning" : "text-destructive"}`}>
                {icuAvailable}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex-1" onClick={onCall}>
              <Phone className="h-4 w-4 mr-1" />
              Call
            </Button>
            <Button variant="trust" size="sm" className="flex-1" onClick={onNavigate}>
              <MapPin className="h-4 w-4 mr-1" />
              Navigate
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
