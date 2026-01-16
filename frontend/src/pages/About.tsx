import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Heart,
  Users,
  Building2,
  Shield,
  Zap,
  Clock,
  Award,
  Target,
  Lightbulb,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const teamMembers = [
  { name: "Dr. Sarah Mitchell", role: "Founder & CEO", image: "SM" },
  { name: "James Peterson", role: "CTO", image: "JP" },
  { name: "Dr. Priya Sharma", role: "Medical Director", image: "PS" },
  { name: "Michael Torres", role: "Operations Lead", image: "MT" },
];

const values = [
  { icon: Heart, title: "Life First", description: "Every decision we make prioritizes saving lives above all else." },
  { icon: Zap, title: "Speed Matters", description: "In emergencies, every second counts. We optimize for rapid response." },
  { icon: Shield, title: "Trust & Safety", description: "Rigorous verification ensures reliable donors and safe donations." },
  { icon: Users, title: "Community", description: "Building a network of heroes who make a difference together." },
];

const milestones = [
  { year: "2022", title: "Founded", description: "BloodLink was born from a mission to modernize blood donation." },
  { year: "2023", title: "10K Donors", description: "Reached 10,000 verified donors across the nation." },
  { year: "2024", title: "AI Matching", description: "Launched smart auto-matching with 4-minute average response time." },
  { year: "2025", title: "500+ Hospitals", description: "Partnered with over 500 hospitals nationwide." },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Badge variant="outline" className="mb-4 px-4 py-1.5">
              <Heart className="h-3.5 w-3.5 mr-1.5 text-primary fill-primary" />
              Our Story
            </Badge>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Connecting <span className="text-gradient">Hearts</span> to Save Lives
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              BloodLink was founded with a simple mission: to ensure no one dies waiting for blood. 
              We use cutting-edge technology to instantly connect donors with those in need.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/find-donor">
                  Join Our Mission
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
              <Button variant="outline" size="lg">
                Contact Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "10,000+", label: "Active Donors" },
              { value: "5,800+", label: "Lives Saved" },
              { value: "500+", label: "Partner Hospitals" },
              { value: "4.2 min", label: "Avg Match Time" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <p className="text-3xl md:text-4xl font-bold font-display text-gradient">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card variant="elevated" className="h-full">
                <CardContent className="p-8">
                  <div className="h-14 w-14 rounded-2xl bg-gradient-hero flex items-center justify-center mb-6">
                    <Target className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-4">Our Mission</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    To revolutionize blood donation by creating a seamless, instant connection between 
                    donors and recipients. We believe technology can save lives by eliminating delays 
                    and ensuring the right blood reaches the right person at the right time.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card variant="elevated" className="h-full">
                <CardContent className="p-8">
                  <div className="h-14 w-14 rounded-2xl bg-gradient-trust flex items-center justify-center mb-6">
                    <Lightbulb className="h-7 w-7 text-trust-foreground" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-4">Our Vision</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    A world where no one dies due to blood shortage. We envision a global network 
                    of engaged donors, smart hospitals, and AI-powered matching that makes blood 
                    available within minutes, anywhere, anytime.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              The principles that guide everything we do at BloodLink.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card variant="elevated" className="h-full text-center">
                  <CardContent className="p-6">
                    <div className="h-12 w-12 rounded-xl bg-gradient-hero flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Journey
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Key milestones in our mission to transform blood donation.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="h-12 w-12 rounded-full bg-gradient-hero flex items-center justify-center text-primary-foreground font-bold text-sm">
                    {milestone.year.slice(2)}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 flex-1 bg-border mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <p className="text-sm text-primary font-semibold mb-1">{milestone.year}</p>
                  <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Passionate individuals working together to save lives.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="h-24 w-24 md:h-32 md:w-32 rounded-full bg-gradient-hero flex items-center justify-center text-primary-foreground font-bold text-2xl md:text-3xl mx-auto mb-4">
                  {member.image}
                </div>
                <h3 className="font-display font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ready to Make a Difference?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Join thousands of donors and become a hero. Your single donation can save up to three lives.
            </p>
            <Button variant="hero" size="xl" asChild>
              <Link to="/">
                Become a Donor Today
                <Heart className="h-5 w-5 ml-2 fill-current" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
