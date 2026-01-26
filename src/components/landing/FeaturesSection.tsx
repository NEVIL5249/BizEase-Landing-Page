import { motion } from "framer-motion";
import { Receipt, Package, Users, TrendingUp, Sparkles, FileText } from "lucide-react";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animations/AnimatedComponents";

const features = [
  {
    icon: Receipt,
    title: "Smart Billing & GST Compliance",
    description: "Create GST-compliant invoices in seconds. Automatic tax calculations, e-invoicing ready, and seamless payment tracking.",
    outcome: "Get paid faster with professional invoices",
  },
  {
    icon: Package,
    title: "Inventory Intelligence",
    description: "Real-time stock tracking with low-stock alerts, reorder points, and batch management. Never run out of fast-moving items.",
    outcome: "Reduce stockouts by 40%",
  },
  {
    icon: Users,
    title: "Customer & Ledger Tracking",
    description: "Complete customer profiles with purchase history, outstanding balances, and payment reminders. Know who owes what.",
    outcome: "Reduce receivables collection time",
  },
  {
    icon: TrendingUp,
    title: "Profitability Analytics",
    description: "See margin by product, customer, and time period. Identify your most profitable items and biggest cash drains.",
    outcome: "Make data-driven pricing decisions",
  },
  {
    icon: Sparkles,
    title: "AI Business Insights",
    description: "Ask questions in plain English. \"Why is profit down?\" \"Which customers delay payments?\" Get instant, actionable answers.",
    outcome: "Decisions backed by data, not guesswork",
  },
  {
    icon: FileText,
    title: "Reports & Compliance",
    description: "One-click GST summaries, profit & loss statements, and CA-friendly exports. Tax season becomes stress-free.",
    outcome: "Hours of prep work → minutes",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-28 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge-primary mb-4 inline-block">Core Features</span>
          <h2 className="text-display-sm md:text-display-md font-bold text-foreground mb-4">
            Everything Your Team Needs{" "}
            <span className="text-primary">in One Place</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Built for Indian SMBs who want clarity, not complexity. Every feature designed around real business outcomes.
          </p>
        </AnimatedSection>

        {/* Features Grid */}
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <StaggerItem key={index}>
              <motion.div
                className="group bg-card rounded-2xl border border-border p-6 h-full cursor-pointer"
                whileHover={{ 
                  y: -8, 
                  boxShadow: "0 20px 40px -15px rgba(242, 166, 13, 0.15)",
                  borderColor: "hsl(var(--primary) / 0.3)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* Icon */}
                <motion.div 
                  className="feature-icon mb-5"
                  whileHover={{ rotate: 10, scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <feature.icon className="w-6 h-6" />
                </motion.div>

                {/* Content */}
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{feature.description}</p>

                {/* Outcome Badge */}
                <motion.div 
                  className="inline-flex items-center gap-2 text-xs font-medium text-primary bg-accent rounded-full px-3 py-1"
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.span 
                    className="w-1.5 h-1.5 rounded-full bg-primary"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  {feature.outcome}
                </motion.div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
