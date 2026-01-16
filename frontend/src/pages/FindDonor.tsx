import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DonorCard } from "@/components/DonorCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MapPin, Filter, Droplets } from "lucide-react";
import { useState } from "react";

import { toast } from "sonner";

const allDonors = [
  { name: "Sarah Johnson", bloodType: "O-", distance: "2.3 km", lastDonation: "4 months ago", status: "available" as const, trustScore: 98, badge: "platinum" as const },
  { name: "Michael Chen", bloodType: "A+", distance: "3.8 km", lastDonation: "5 months ago", status: "available" as const, trustScore: 92, badge: "gold" as const },
  { name: "Emily Rodriguez", bloodType: "B+", distance: "5.1 km", lastDonation: "3 months ago", status: "busy" as const, trustScore: 85, badge: "silver" as const },
  { name: "David Kim", bloodType: "AB+", distance: "1.5 km", lastDonation: "6 months ago", status: "available" as const, trustScore: 88, badge: "gold" as const },
  { name: "Jessica Brown", bloodType: "O+", distance: "4.2 km", lastDonation: "4 months ago", status: "available" as const, trustScore: 95, badge: "platinum" as const },
  { name: "Robert Wilson", bloodType: "A-", distance: "6.7 km", lastDonation: "5 months ago", status: "unavailable" as const, trustScore: 78, badge: "bronze" as const },
  { name: "Amanda Taylor", bloodType: "B-", distance: "3.1 km", lastDonation: "7 months ago", status: "available" as const, trustScore: 82, badge: "silver" as const },
  { name: "James Martinez", bloodType: "AB-", distance: "8.2 km", lastDonation: "4 months ago", status: "busy" as const, trustScore: 90, badge: "gold" as const },
];

const bloodTypes = ["All", "O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"];

// ... existing imports

const FindDonor = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBloodType, setSelectedBloodType] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const filteredDonors = allDonors.filter((donor) => {
    const matchesSearch = donor.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBloodType = selectedBloodType === "All" || donor.bloodType === selectedBloodType;
    const matchesStatus = selectedStatus === "All" || donor.status === selectedStatus;
    return matchesSearch && matchesBloodType && matchesStatus;
  });

  const handleContact = (name: string) => {
    toast.success(`Contacting ${name}...`, {
      description: "Redirecting to phone dialer.",
    });
  };

  const handleRequest = (name: string) => {
    toast.success("Request Sent!", {
      description: `A donation request has been sent to ${name}.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-24 pb-8 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <Badge variant="outline" className="mb-4 px-4 py-1.5">
              <Droplets className="h-3.5 w-3.5 mr-1.5 text-primary" />
              Smart Matching
            </Badge>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Find a <span className="text-gradient">Blood Donor</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Search from thousands of verified donors near you. Our smart system matches you with the best compatible donor.
            </p>
          </motion.div>

          {/* Search & Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card variant="elevated" className="max-w-4xl mx-auto">
              <CardContent className="p-4 md:p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search donors by name..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={selectedBloodType} onValueChange={setSelectedBloodType}>
                    <SelectTrigger className="w-full md:w-[140px]">
                      <SelectValue placeholder="Blood Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {bloodTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type === "All" ? "All Types" : type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger className="w-full md:w-[140px]">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Status</SelectItem>
                      <SelectItem value="available">Available</SelectItem>
                      <SelectItem value="busy">Busy</SelectItem>
                      <SelectItem value="unavailable">Unavailable</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="hero">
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
              <span className="font-semibold text-foreground">{filteredDonors.length}</span> donors found
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              Sorted by distance
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDonors.map((donor, index) => (
              <DonorCard
                key={index}
                {...donor}
                isMatched={index === 0}
                onContact={() => handleContact(donor.name)}
                onRequest={() => handleRequest(donor.name)}
              />
            ))}
          </div>

          {filteredDonors.length === 0 && (
            <div className="text-center py-12">
              <Droplets className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">No donors found</h3>
              <p className="text-muted-foreground">Try adjusting your filters to find more donors.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FindDonor;
