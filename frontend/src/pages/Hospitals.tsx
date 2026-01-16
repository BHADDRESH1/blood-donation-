import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HospitalCard } from "@/components/HospitalCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Building2, MapPin, Filter } from "lucide-react";
import { useState } from "react";

import { toast } from "sonner";

const allHospitals = [
  { name: "City General Hospital", distance: "1.2 km", address: "123 Medical Center Drive, Downtown", bedsAvailable: 12, icuAvailable: 3, emergencyStatus: "open" as const, phone: "+1-800-123-4567" },
  { name: "St. Mary's Medical Center", distance: "2.8 km", address: "456 Healthcare Boulevard, Midtown", bedsAvailable: 5, icuAvailable: 1, emergencyStatus: "busy" as const, phone: "+1-800-234-5678" },
  { name: "Metro Health Hospital", distance: "3.5 km", address: "789 Wellness Avenue, Uptown", bedsAvailable: 18, icuAvailable: 5, emergencyStatus: "open" as const, phone: "+1-800-345-6789" },
  { name: "Unity Medical Center", distance: "4.1 km", address: "321 Care Street, Eastside", bedsAvailable: 0, icuAvailable: 0, emergencyStatus: "full" as const, phone: "+1-800-456-7890" },
  { name: "Sunrise Hospital", distance: "5.2 km", address: "654 Hope Lane, Westside", bedsAvailable: 8, icuAvailable: 2, emergencyStatus: "open" as const, phone: "+1-800-567-8901" },
  { name: "Memorial Healthcare", distance: "6.8 km", address: "987 Life Road, Northside", bedsAvailable: 3, icuAvailable: 1, emergencyStatus: "busy" as const, phone: "+1-800-678-9012" },
];

const Hospitals = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const filteredHospitals = allHospitals.filter((hospital) => {
    const matchesSearch = hospital.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hospital.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "All" || hospital.emergencyStatus === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const handleCall = (name: string, phone: string) => {
    toast.success(`Calling ${name}...`, {
      description: `Dialing ${phone}`,
    });
    window.location.href = `tel:${phone}`;
  };

  const handleNavigate = (name: string) => {
    toast.success(`Navigating to ${name}`, {
      description: "Opening Maps...",
    });
    // Mock navigation
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-24 pb-8 bg-gradient-to-br from-trust/5 to-primary/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <Badge variant="outline" className="mb-4 px-4 py-1.5">
              <Building2 className="h-3.5 w-3.5 mr-1.5 text-trust" />
              Partner Network
            </Badge>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Find <span className="text-gradient-trust">Nearby Hospitals</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              View real-time bed availability and emergency status from our partner hospitals.
            </p>
          </motion.div>

          {/* Search & Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card variant="elevated" className="max-w-3xl mx-auto">
              <CardContent className="p-4 md:p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search hospitals by name or location..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger className="w-full md:w-[160px]">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Status</SelectItem>
                      <SelectItem value="open">Open</SelectItem>
                      <SelectItem value="busy">Busy</SelectItem>
                      <SelectItem value="full">Full</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="trust">
                    <Filter className="h-4 w-4 mr-2" />
                    Search
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">{filteredHospitals.length}</span> hospitals found
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              Sorted by distance
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHospitals.map((hospital, index) => (
              <HospitalCard
                key={index}
                {...hospital}
                onCall={() => handleCall(hospital.name, hospital.phone)}
                onNavigate={() => handleNavigate(hospital.name)}
              />
            ))}
          </div>

          {filteredHospitals.length === 0 && (
            <div className="text-center py-12">
              <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">No hospitals found</h3>
              <p className="text-muted-foreground">Try adjusting your filters to find more hospitals.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Hospitals;
