import { motion } from "framer-motion";
import { FileText, Download, Calculator, CheckCircle2, BarChart3, PieChart, FileSpreadsheet } from "lucide-react";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animations/AnimatedComponents";

const reports = [
  {
    icon: FileText,
    title: "GST Summaries",
    description: "Auto-generated GSTR-1, GSTR-3B summaries with invoice matching. Filing-ready in one click.",
    features: ["Monthly & quarterly views", "Invoice-wise breakdown", "ITC reconciliation"],
  },
  {
    icon: Download,
    title: "CA-Friendly Exports",
    description: "Export in formats your accountant loves—Excel, Tally-compatible, and custom templates.",
    features: ["Tally integration", "Excel & PDF exports", "Customizable formats"],
  },
  {
    icon: BarChart3,
    title: "Profit & Loss Reports",
    description: "See exactly where you're making and losing money. By product, customer, or time period.",
    features: ["Margin analysis", "Trend comparisons", "Custom date ranges"],
  },
  {
    icon: PieChart,
    title: "Inventory Reports",
    description: "Stock valuation, aging analysis, and movement reports. Know your inventory health.",
    features: ["Stock aging", "Dead stock alerts", "Valuation methods"],
  },
];

const complianceFeatures = [
  "e-Invoice ready",
  "HSN/SAC codes",
  "Multi-GSTIN support",
  "TDS tracking",
  "Audit trails",
  "Auto-backup",
];

export function ReportsSection() {
  return (
    <section id="reports" className="py-20 md:py-28 bg-muted/30 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            className="badge-primary mb-4 inline-flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <FileSpreadsheet className="w-3 h-3" />
            Reports & Compliance
          </motion.span>
          <h2 className="text-display-sm md:text-display-md font-bold text-foreground mb-4">
            Tax Season?{" "}
            <span className="text-primary">Bring It On.</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Every report your CA needs, generated in seconds. Stay compliant without the headache.
          </p>
        </AnimatedSection>

        {/* Reports Grid */}
        <StaggerContainer className="grid md:grid-cols-2 gap-6 mb-16">
          {reports.map((report, index) => (
            <StaggerItem key={index}>
              <motion.div
                className="bg-card rounded-2xl border border-border p-6 md:p-8 h-full"
                whileHover={{ 
                  y: -5, 
                  boxShadow: "0 20px 40px -15px rgba(242, 166, 13, 0.12)",
                  borderColor: "hsl(var(--primary) / 0.2)"
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="flex items-start gap-4">
                  <motion.div 
                    className="feature-icon shrink-0"
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <report.icon className="w-6 h-6" />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">{report.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{report.description}</p>
                    
                    {/* Features list */}
                    <div className="flex flex-wrap gap-2">
                      {report.features.map((feature, i) => (
                        <motion.span
                          key={i}
                          className="inline-flex items-center gap-1 text-xs bg-accent text-accent-foreground px-2 py-1 rounded-full"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                          whileHover={{ scale: 1.05 }}
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          {feature}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Compliance Banner */}
        <AnimatedSection>
          <motion.div 
            className="bg-gradient-to-r from-foreground to-foreground/90 rounded-3xl p-8 md:p-12 text-background"
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <motion.div 
                  className="inline-flex items-center gap-2 bg-background/10 backdrop-blur-sm rounded-full px-3 py-1 text-sm mb-4"
                  animate={{ 
                    boxShadow: [
                      "0 0 0 0 rgba(255,255,255,0.1)",
                      "0 0 0 8px rgba(255,255,255,0)",
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Calculator className="w-4 h-4" />
                  100% GST Compliant
                </motion.div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  Built for Indian Business Compliance
                </h3>
                <p className="text-background/80">
                  Every feature designed with GST, TDS, and Indian accounting standards in mind. 
                  Your CA will thank you.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {complianceFeatures.map((feature, index) => (
                  <motion.div
                    key={feature}
                    className="flex items-center gap-2 bg-background/10 backdrop-blur-sm rounded-lg px-3 py-2"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    <span className="text-sm">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}
