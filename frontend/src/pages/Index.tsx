import { toast } from "sonner";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SOSButton, SOSButtonCompact } from "@/components/SOSButton";
import { DonorCard } from "@/components/DonorCard";
import { HospitalCard } from "@/components/HospitalCard";
import { StatsCard } from "@/components/StatsCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import heroBg from "@/assets/hero-bg.jpg";
import {
  Heart,
  Users,
  Building2,
  Clock,
  Shield,
  Zap,
  MapPin,
  Trophy,
  TrendingUp,
  CloudRain,
  Car,
  Award,
  ArrowRight,
  CheckCircle,
  Droplets,
} from "lucide-react";

// Mock data for donors
const featuredDonors = [
  {
    name: "Sarah Johnson",
    bloodType: "O-",
    distance: "2.3 km",
    lastDonation: "4 months ago",
    status: "available" as const,
    trustScore: 98,
    badge: "platinum" as const,
    isMatched: true,
  },
  {
    name: "Michael Chen",
    bloodType: "A+",
    distance: "3.8 km",
    lastDonation: "5 months ago",
    status: "available" as const,
    trustScore: 92,
    badge: "gold" as const,
  },
  {
    name: "Emily Rodriguez",
    bloodType: "B+",
    distance: "5.1 km",
    lastDonation: "3 months ago",
    status: "busy" as const,
    trustScore: 85,
    badge: "silver" as const,
  },
];

// Mock data for hospitals
const nearbyHospitals = [
  {
    name: "City General Hospital",
    distance: "1.2 km",
    address: "123 Medical Center Drive, Downtown",
    bedsAvailable: 12,
    icuAvailable: 3,
    emergencyStatus: "open" as const,
    phone: "+1-800-123-4567",
  },
  {
    name: "St. Mary's Medical Center",
    distance: "2.8 km",
    address: "456 Healthcare Boulevard, Midtown",
    bedsAvailable: 5,
    icuAvailable: 1,
    emergencyStatus: "busy" as const,
    phone: "+1-800-234-5678",
  },
];

// Features data
const features = [
  {
    icon: Zap,
    title: "Smart Auto-Match",
    description: "Uber-style instant matching with the nearest compatible donor based on availability, distance, and trust score.",
  },
  {
    icon: Shield,
    title: "Verified Donors",
    description: "All donors are verified and rated with a reliability score based on past donations and response rate.",
  },
  {
    icon: Clock,
    title: "Real-time Tracking",
    description: "Track donor response and arrival in real-time with weather and traffic impact analysis.",
  },
  {
    icon: Trophy,
    title: "Gamification",
    description: "Donors earn badges, points, and climb leaderboards to stay motivated and engaged.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const Index = () => {
  const handleSOS = () => {
    toast.error("Emergency Alert Activated!", {
      description: "Notifying nearby donors and emergency services...",
      duration: 5000,
    });
  };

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
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img
            src={heroBg}
            alt=""
            className="absolute right-0 top-0 h-full w-2/3 object-cover opacity-20 blur-sm"
          />
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="outline" className="mb-4 px-4 py-1.5 text-sm">
                <Droplets className="h-3.5 w-3.5 mr-1.5 text-primary" />
                Smart Blood Matching System
              </Badge>

              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
                Save Lives in{" "}
                <span className="text-gradient">Seconds</span>,
                <br />
                Not Hours
              </h1>

              <p className="text-lg text-muted-foreground mb-8 max-w-lg">
                BloodLink uses AI-powered matching to instantly connect patients with the nearest, most compatible blood donors. Like Uber, but for saving lives.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <Link to="/find-donor">
                  <Button variant="hero" size="xl">
                    Find a Donor Now
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="outline" size="xl">
                    Become a Donor
                  </Button>
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-success" />
                  10,000+ Verified Donors
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-success" />
                  500+ Partner Hospitals
                </span>
              </div>
            </motion.div>

            {/* Right content - SOS Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="text-center mb-8">
                <h2 className="font-display text-xl font-semibold text-foreground mb-2">
                  Emergency? One Tap is All You Need
                </h2>
                <p className="text-muted-foreground">
                  Press the SOS button to instantly alert nearby donors
                </p>
              </div>
              <SOSButton onPress={handleSOS} />
              <p className="text-sm text-muted-foreground mt-6 text-center max-w-xs">
                Automatically detects your location and finds the nearest compatible donors
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <StatsCard
              title="Active Donors"
              value="10,234"
              subtitle="Ready to help"
              icon={Users}
              trend={{ value: 12, isPositive: true }}
              gradient="hero"
            />
            <StatsCard
              title="Lives Saved"
              value="5,847"
              subtitle="This year"
              icon={Heart}
              trend={{ value: 24, isPositive: true }}
              gradient="success"
            />
            <StatsCard
              title="Partner Hospitals"
              value="523"
              subtitle="Nationwide"
              icon={Building2}
              gradient="trust"
            />
            <StatsCard
              title="Avg Response Time"
              value="4.2 min"
              subtitle="To find a match"
              icon={Clock}
              gradient="warning"
            />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge variant="outline" className="mb-4 px-4 py-1.5">
              <Zap className="h-3.5 w-3.5 mr-1.5 text-accent" />
              Smart Features
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Powered by Intelligent Matching
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our AI-driven system considers multiple factors to find the perfect donor match in seconds.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card variant="elevated" className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="h-12 w-12 rounded-xl bg-gradient-hero flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Smart Matching Visualization */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left - How it works */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="outline" className="mb-4 px-4 py-1.5">
                <TrendingUp className="h-3.5 w-3.5 mr-1.5 text-trust" />
                How It Works
              </Badge>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Smart Auto-Assign System
              </h2>
              <p className="text-muted-foreground mb-8">
                Our intelligent matching algorithm considers multiple factors to find the best donor for every request.
              </p>

              {/* Matching factors */}
              <div className="space-y-4">
                {[
                  { icon: MapPin, label: "Location & Distance", desc: "Nearest donors prioritized" },
                  { icon: Shield, label: "Blood Compatibility", desc: "ABO & Rh factor matching" },
                  { icon: Clock, label: "Donation Eligibility", desc: "3-month gap verified" },
                  { icon: Trophy, label: "Trust Score", desc: "Reliable donors ranked higher" },
                  { icon: CloudRain, label: "Weather Impact", desc: "Adjusted for conditions" },
                  { icon: Car, label: "Traffic Analysis", desc: "Real-time ETA calculation" },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-card shadow-sm"
                  >
                    <div className="h-10 w-10 rounded-lg bg-gradient-trust flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-5 w-5 text-trust-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right - Donor Cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold text-lg text-foreground">
                  Matched Donors
                </h3>
                <Badge variant="success">
                  <MapPin className="h-3 w-3 mr-1" />
                  Near You
                </Badge>
              </div>
              {featuredDonors.map((donor, index) => (
                <DonorCard
                  key={index}
                  {...donor}
                  onContact={() => handleContact(donor.name)}
                  onRequest={() => handleRequest(donor.name)}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Hospitals Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge variant="outline" className="mb-4 px-4 py-1.5">
              <Building2 className="h-3.5 w-3.5 mr-1.5 text-trust" />
              Partner Network
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nearby Hospitals & Bed Availability
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Real-time bed and ICU availability from our partner hospitals.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nearbyHospitals.map((hospital, index) => (
              <HospitalCard
                key={index}
                {...hospital}
                onCall={() => handleCall(hospital.name, hospital.phone)}
                onNavigate={() => handleNavigate(hospital.name)}
              />
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card variant="glass" className="h-full flex items-center justify-center min-h-[280px]">
                <CardContent className="text-center p-6">
                  <div className="h-12 w-12 rounded-xl bg-secondary mx-auto mb-4 flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">
                    View All Hospitals
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Find 500+ partner hospitals near you
                  </p>
                  <Button variant="trust" size="sm">
                    Explore Map
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gamification Preview */}
      <section className="py-20 bg-gradient-to-br from-warning/5 to-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="outline" className="mb-4 px-4 py-1.5">
                <Award className="h-3.5 w-3.5 mr-1.5 text-warning" />
                Donor Rewards
              </Badge>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Earn Badges & Climb the Leaderboard
              </h2>
              <p className="text-muted-foreground mb-8">
                Every donation earns points. Unlock exclusive badges and compete with other donors to save more lives.
              </p>

              {/* Badge showcase */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { variant: "bronze" as const, label: "Bronze", desc: "1+ Donations" },
                  { variant: "silver" as const, label: "Silver", desc: "5+ Donations" },
                  { variant: "gold" as const, label: "Gold", desc: "10+ Donations" },
                  { variant: "platinum" as const, label: "Platinum", desc: "20+ Donations" },
                ].map((badge, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 rounded-xl bg-card shadow-sm text-center"
                  >
                    <Badge variant={badge.variant} className="text-sm px-4 py-1.5 mb-2">
                      <Award className="h-4 w-4 mr-1" />
                      {badge.label}
                    </Badge>
                    <p className="text-sm text-muted-foreground">{badge.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Leaderboard Preview */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card variant="elevated">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-warning" />
                    This Month's Top Donors
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { rank: 1, name: "Alex Thompson", donations: 4, points: 1250, badge: "platinum" as const },
                      { rank: 2, name: "Maria Garcia", donations: 3, points: 980, badge: "gold" as const },
                      { rank: 3, name: "James Wilson", donations: 3, points: 920, badge: "gold" as const },
                      { rank: 4, name: "Priya Patel", donations: 2, points: 650, badge: "silver" as const },
                      { rank: 5, name: "David Kim", donations: 2, points: 580, badge: "silver" as const },
                    ].map((leader, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className={`flex items-center gap-4 p-3 rounded-lg ${leader.rank === 1 ? "bg-warning/10" : "bg-secondary/50"
                          }`}
                      >
                        <div
                          className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-sm ${leader.rank === 1
                            ? "bg-warning text-warning-foreground"
                            : leader.rank === 2
                              ? "bg-slate-400 text-white"
                              : leader.rank === 3
                                ? "bg-amber-600 text-white"
                                : "bg-secondary text-muted-foreground"
                            }`}
                        >
                          {leader.rank}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-foreground">{leader.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {leader.donations} donations this month
                          </p>
                        </div>
                        <Badge variant={leader.badge} className="text-xs">
                          <Award className="h-3 w-3 mr-0.5" />
                        </Badge>
                        <div className="text-right">
                          <p className="font-bold text-foreground">{leader.points}</p>
                          <p className="text-xs text-muted-foreground">points</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-hero p-8 md:p-12 text-center"
          >
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

            <div className="relative z-10">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                Ready to Save Lives?
              </h2>
              <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
                Join thousands of donors and help patients in need. Your one donation can save up to three lives.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/register">
                  <Button
                    variant="glass"
                    size="xl"
                    className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                  >
                    Become a Donor Today
                    <Heart className="h-5 w-5 ml-2 fill-current" />
                  </Button>
                </Link>
                <SOSButtonCompact onPress={handleSOS} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
