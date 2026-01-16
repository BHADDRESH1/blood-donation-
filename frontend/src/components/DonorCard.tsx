import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Award, Phone, CheckCircle } from "lucide-react";

interface DonorCardProps {
  name: string;
  bloodType: string;
  distance: string;
  lastDonation: string;
  status: "available" | "busy" | "unavailable";
  trustScore: number;
  badge: "bronze" | "silver" | "gold" | "platinum";
  avatarUrl?: string;
  onContact?: () => void;
  onRequest?: () => void;
  isMatched?: boolean;
}

const statusLabels = {
  available: "Available",
  busy: "Busy",
  unavailable: "Not Available",
};

export function DonorCard({
  name,
  bloodType,
  distance,
  lastDonation,
  status,
  trustScore,
  badge,
  avatarUrl,
  onContact,
  onRequest,
  isMatched = false,
}: DonorCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <Card variant={isMatched ? "elevated" : "default"} className={`overflow-hidden ${isMatched ? "ring-2 ring-success" : ""}`}>
        {isMatched && (
          <div className="bg-gradient-success px-4 py-2 flex items-center gap-2 text-success-foreground text-sm font-medium">
            <CheckCircle className="h-4 w-4" />
            Best Match Found
          </div>
        )}
        <CardContent className="p-5">
          <div className="flex items-start gap-4">
            {/* Avatar */}
            <div className="relative">
              <div className="h-14 w-14 rounded-full bg-gradient-hero flex items-center justify-center text-primary-foreground font-bold text-lg">
                {avatarUrl ? (
                  <img src={avatarUrl} alt={name} className="h-full w-full rounded-full object-cover" />
                ) : (
                  name.charAt(0)
                )}
              </div>
              <div className="absolute -bottom-1 -right-1">
                <Badge variant={status} className="text-[10px] px-1.5 py-0.5">
                  {status === "available" && <span className="inline-block h-1.5 w-1.5 rounded-full bg-success mr-1 animate-pulse" />}
                  {statusLabels[status]}
                </Badge>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold font-display text-foreground truncate">{name}</h3>
                <Badge variant={badge} className="text-[10px]">
                  <Award className="h-3 w-3 mr-0.5" />
                  {badge.charAt(0).toUpperCase() + badge.slice(1)}
                </Badge>
              </div>

              <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {distance}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  Last: {lastDonation}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Badge variant="bloodType">{bloodType}</Badge>
                <div className="flex items-center gap-1 text-sm">
                  <span className="text-muted-foreground">Trust:</span>
                  <span className="font-semibold text-trust">{trustScore}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          {status === "available" && (
            <div className="flex gap-2 mt-4">
              <Button variant="outline" size="sm" className="flex-1" onClick={onContact}>
                <Phone className="h-4 w-4 mr-1" />
                Contact
              </Button>
              <Button variant="hero" size="sm" className="flex-1" onClick={onRequest}>
                Request Donation
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
