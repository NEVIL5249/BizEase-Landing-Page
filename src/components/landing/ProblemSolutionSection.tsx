import { motion } from "framer-motion";
import { FileSpreadsheet, Eye, Calculator, ArrowRight, Check } from "lucide-react";
import { AnimatedSection, StaggerContainer, StaggerItem, HoverScale } from "@/components/animations/AnimatedComponents";

const problems = [
  {
    icon: FileSpreadsheet,
    problem: "Manual Billing Chaos",
    description: "Spending hours on spreadsheets and basic billing software that doesn't scale.",
    solution: "GST-ready invoicing in seconds with automatic calculations and compliance.",
  },
  {
    icon: Eye,
    problem: "No Business Visibility",
    description: "Flying blind without real-time insights into sales, inventory, and cash flow.",
    solution: "Live dashboard showing exactly where your money is—and where it's going.",
  },
  {
    icon: Calculator,
    problem: "GST Confusion",
    description: "Dreading tax season with scattered records and compliance uncertainty.",
    solution: "Auto-generated GST reports and CA-friendly exports. Filing made simple.",
  },
];

export function ProblemSolutionSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge-primary mb-4 inline-block">Why SMBs Switch</span>
          <h2 className="text-display-sm md:text-display-md font-bold text-foreground mb-4">
            Stop Fighting Your Tools.{" "}
            <span className="text-muted-foreground">Start Running Your Business.</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Most SMB owners waste 10+ hours weekly on manual processes. BizEase gives you that time back.
          </p>
        </AnimatedSection>

        {/* Problem → Solution Cards */}
        <StaggerContainer className="grid md:grid-cols-3 gap-6">
          {problems.map((item, index) => (
            <StaggerItem key={index}>
              <HoverScale>
                <motion.div 
                  className="card-elevated p-6 md:p-8 h-full"
                  whileHover={{ borderColor: "hsl(var(--primary) / 0.3)" }}
                >
                  {/* Icon */}
                  <motion.div 
                    className="feature-icon mb-6"
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <item.icon className="w-6 h-6" />
                  </motion.div>

                  {/* Problem */}
                  <div className="mb-6">
                    <span className="text-xs font-medium text-destructive uppercase tracking-wide">The Problem</span>
                    <h3 className="text-xl font-bold text-foreground mt-2 mb-2">{item.problem}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>

                  {/* Arrow */}
                  <motion.div 
                    className="flex justify-center my-4"
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="w-5 h-5 text-primary rotate-90" />
                  </motion.div>

                  {/* Solution */}
                  <div className="bg-accent/50 rounded-xl p-4">
                    <span className="text-xs font-medium text-success uppercase tracking-wide flex items-center gap-1">
                      <Check className="w-3 h-3" /> The Solution
                    </span>
                    <p className="text-foreground text-sm mt-2 font-medium">{item.solution}</p>
                  </div>
                </motion.div>
              </HoverScale>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
