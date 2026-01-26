import { motion } from "framer-motion";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animations/AnimatedComponents";

const companies = [
  "Kumar Traders",
  "Sharma Electronics", 
  "Delhi Hardware",
  "Patel & Sons",
  "Mumbai Supplies",
  "Chennai Retail",
];

export function TrustedBySection() {
  return (
    <section className="py-12 bg-background border-y border-border overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <AnimatedSection>
          <p className="text-center text-sm text-muted-foreground mb-8">
            Trusted by 5,000+ SMBs across India
          </p>
        </AnimatedSection>
        
        <StaggerContainer className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {companies.map((company, index) => (
            <StaggerItem key={index}>
              <motion.div
                className="text-lg font-semibold text-muted-foreground/40 hover:text-primary transition-colors cursor-default"
                whileHover={{ scale: 1.1, color: "hsl(var(--primary))" }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                {company}
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
