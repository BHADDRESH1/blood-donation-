import { motion } from "framer-motion";
import { Heart, Droplet, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const footerLinks = {
  product: [
    { label: "Find Donor", href: "/find-donor" },
    { label: "Hospitals", href: "/hospitals" },
    { label: "Emergency SOS", href: "/sos" },
    { label: "Blood Camps", href: "/camps" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/blog" },
  ],
  support: [
    { label: "Help Center", href: "/help" },
    { label: "FAQs", href: "/faq" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "#" },
  { icon: Twitter, href: "#" },
  { icon: Instagram, href: "#" },
  { icon: Linkedin, href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Droplet className="h-5 w-5 text-primary fill-current" />
              </div>
              <span className="font-display font-bold text-lg">
                Blood<span className="text-primary">Link</span>
              </span>
            </Link>
            <p className="text-muted-foreground mb-4 max-w-sm">
              Smart blood donor matching system connecting donors with patients instantly. Every drop counts, every second matters.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="h-10 w-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-muted-foreground hover:text-background transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-muted-foreground hover:text-background transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-muted-foreground hover:text-background transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Bar */}
        <div className="flex flex-wrap gap-6 py-6 border-t border-background/10 mb-6">
          <a href="mailto:help@bloodlink.com" className="flex items-center gap-2 text-muted-foreground hover:text-background text-sm">
            <Mail className="h-4 w-4" />
            help@bloodlink.com
          </a>
          <a href="tel:+1800123456" className="flex items-center gap-2 text-muted-foreground hover:text-background text-sm">
            <Phone className="h-4 w-4" />
            1-800-BLOOD-LINK
          </a>
          <span className="flex items-center gap-2 text-muted-foreground text-sm">
            <MapPin className="h-4 w-4" />
            Available Nationwide
          </span>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-background/10">
          <p className="text-sm text-muted-foreground">
            © 2024 BloodLink. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Made with <Heart className="h-3 w-3 inline text-primary fill-primary" /> for saving lives
          </p>
        </div>
      </div>
    </footer>
  );
}
