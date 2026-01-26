import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Twitter, Linkedin, Youtube, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "AI Insights", href: "#ai-insights" },
    { label: "Reports", href: "#reports" },
    { label: "Pricing", href: "#pricing" },
  ],
  Resources: [
    { label: "Documentation", href: "#" },
    { label: "Help Center", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Blog", href: "#" },
  ],
  Company: [
    { label: "About Us", href: "#about" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Partners", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Security", href: "#" },
  ],
};

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/20 rounded-full blur-[100px] -z-0" />

      {/* Newsletter Section */}
      <div className="relative border-b border-background/10">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <motion.div 
            className="flex flex-col md:flex-row items-center justify-between gap-6 bg-background/5 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-background/10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ borderColor: "rgba(255,255,255,0.2)" }}
          >
            <div>
              <h3 className="text-xl md:text-2xl font-bold mb-2">Stay Updated</h3>
              <p className="text-background/70 text-sm">Get the latest updates on features and business tips.</p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <motion.input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-3 rounded-full bg-background/10 border border-background/20 text-background placeholder:text-background/50 text-sm focus:outline-none focus:border-primary"
                whileFocus={{ borderColor: "hsl(var(--primary))" }}
              />
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="default" className="rounded-full">Subscribe</Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="relative max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.a 
              href="/" 
              className="flex items-center gap-2 mb-4"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold">B</span>
              </div>
              <span className="font-bold text-xl">BizEase</span>
            </motion.a>
            <p className="text-background/70 text-sm mb-6 max-w-xs leading-relaxed">
              All-in-one business management for Indian SMBs. Billing, inventory, accounting, and AI insights—simplified.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 text-sm text-background/70 mb-6">
              <motion.a 
                href="mailto:nevilg8690@gmail.com" 
                className="flex items-center gap-2 hover:text-background transition-colors"
                whileHover={{ x: 3 }}
              >
                <Mail className="w-4 h-4" />
                nevilg8690@gmail.com
              </motion.a>
              <motion.a 
                href="tel:+917878805151S" 
                className="flex items-center gap-2 hover:text-background transition-colors"
                whileHover={{ x: 3 }}
              >
                <Phone className="w-4 h-4" />
                +91 78788 05151
              </motion.a>
              <motion.div 
                className="flex items-center gap-2"
                whileHover={{ x: 3 }}
              >
                <MapPin className="w-4 h-4" />
                Rajkot, India
              </motion.div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold mb-4 text-background">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      className="text-sm text-background/70 hover:text-background transition-colors inline-flex items-center gap-1 group"
                      whileHover={{ x: 3 }}
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <motion.div 
          className="pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <p className="text-sm text-background/50">
            © 2026 BizEase Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-background/50">
            <span>Made with</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              ❤️
            </motion.span>
            <span>in India</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
