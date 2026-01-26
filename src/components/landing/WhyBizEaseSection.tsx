import { motion } from "framer-motion";
import { Building2, Zap, RefreshCw, Shield, Check } from "lucide-react";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animations/AnimatedComponents";

const differentiators = [
  {
    icon: Building2,
    title: "Built for SMBs, Not Enterprises",
    description: "No bloated features you'll never use. Everything designed for businesses with 1-50 employees.",
  },
  {
    icon: Zap,
    title: "Simple, Fast, Decision-Oriented",
    description: "See what matters in seconds, not hours. Every screen answers a business question.",
  },
  {
    icon: RefreshCw,
    title: "Replaces Basic Billing Software",
    description: "Outgrown Tally or spreadsheets? BizEase gives you the next level without enterprise complexity.",
  },
  {
    icon: Shield,
    title: "Indian Compliance Built-In",
    description: "GST, e-invoicing, TDS—all handled automatically. Stay compliant without thinking about it.",
  },
];

const comparisonPoints = [
  { feature: "GST-compliant invoicing", bizease: true, others: "partial" },
  { feature: "Inventory management", bizease: true, others: false },
  { feature: "Customer ledger tracking", bizease: true, others: "partial" },
  { feature: "AI business insights", bizease: true, others: false },
  { feature: "Real-time profitability", bizease: true, others: false },
  { feature: "CA-ready exports", bizease: true, others: true },
];

export function WhyBizEaseSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge-primary mb-4 inline-block">Why BizEase</span>
          <h2 className="text-display-sm md:text-display-md font-bold text-foreground mb-4">
            The Right Tool for{" "}
            <span className="text-primary">Growing Businesses</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We're not trying to be everything for everyone. BizEase is purpose-built for Indian SMBs who want clarity and control.
          </p>
        </AnimatedSection>

        {/* Differentiators Grid */}
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {differentiators.map((item, index) => (
            <StaggerItem key={index}>
              <motion.div
                className="text-center p-6"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div 
                  className="feature-icon mx-auto mb-4"
                  whileHover={{ rotate: 10, scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <item.icon className="w-6 h-6" />
                </motion.div>
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Comparison Table */}
        <AnimatedSection>
          <motion.div 
            className="card-elevated p-6 md:p-8 max-w-3xl mx-auto"
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h3 className="text-xl font-bold text-foreground mb-6 text-center">BizEase vs Basic Billing Software</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 text-muted-foreground font-medium text-sm">Feature</th>
                    <th className="text-center py-3 px-4">
                      <motion.span 
                        className="inline-flex items-center gap-2 text-primary font-bold"
                        whileHover={{ scale: 1.05 }}
                      >
                        <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
                          <span className="text-primary-foreground text-xs font-bold">B</span>
                        </div>
                        BizEase
                      </motion.span>
                    </th>
                    <th className="text-center py-3 px-4 text-muted-foreground font-medium text-sm">Others</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonPoints.map((point, index) => (
                    <motion.tr 
                      key={index} 
                      className="border-b border-border/50"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ backgroundColor: "hsl(var(--accent) / 0.3)" }}
                    >
                      <td className="py-3 text-sm text-foreground">{point.feature}</td>
                      <td className="py-3 text-center">
                        {point.bizease && (
                          <motion.span 
                            className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-success/10"
                            whileHover={{ scale: 1.2 }}
                          >
                            <Check className="w-4 h-4 text-success" />
                          </motion.span>
                        )}
                      </td>
                      <td className="py-3 text-center">
                        {point.others === true ? (
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-muted">
                            <Check className="w-4 h-4 text-muted-foreground" />
                          </span>
                        ) : point.others === "partial" ? (
                          <span className="text-xs text-muted-foreground">Partial</span>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}
