import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Sparkles, Shield, Clock, Bot } from "lucide-react";
import { AnimatedSection } from "@/components/animations/AnimatedComponents";

const benefits = [
  { icon: Clock, text: "Free 14-day trial" },
  { icon: Bot, text: "AI powered Insights" },
  { icon: Shield, text: "Bank-Grade Security" },
  { icon: CheckCircle2, text: "CA Recommended" },
  { icon: Sparkles, text: "GST-Ready" },
  { icon: CheckCircle2, text: "24/7 Support" },
  { icon: Sparkles, text: "Setup in under 5 minutes" },
  { icon: ArrowRight, text: "Migrate data from Tally/Excel" },
];

const stats = [
  { value: "5,000+", label: "SMBs Trust Us" },
  { value: "10L+", label: "Invoices Created" },
  { value: "98%", label: "Customer Satisfaction" },
];
interface CTASectionProps {
  onDemoRequest: () => void;
}

export function CTASection({ onDemoRequest }: CTASectionProps) {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-background via-accent/30 to-accent/50 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 text-center">
        {/* Stats */}
        <AnimatedSection className="mb-16">
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <motion.div 
                  className="text-3xl md:text-4xl font-bold text-primary mb-1"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

        {/* Main CTA Card */}
        <AnimatedSection>
          <motion.div 
            className="card-elevated p-8 md:p-12 bg-gradient-to-br from-accent via-card to-accent/80 relative overflow-hidden"
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {/* Decorative background */}
            <motion.div 
              className="absolute -top-20 -right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
            <motion.div 
              className="absolute -bottom-20 -left-20 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 6, repeat: Infinity }}
            />

            <div className="relative z-10">
              <motion.h2 
                className="text-display-sm md:text-display-md font-bold text-foreground mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                Ready to Take Control of Your Business?
              </motion.h2>
              <motion.p 
                className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                Join 5,000+ SMB owners who replaced chaos with clarity. See why they trust BizEase to run their business.
              </motion.p>

              {/* Benefits */}
              <motion.div 
                className="flex flex-wrap justify-center gap-4 mb-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-2 text-sm text-foreground bg-card/50 backdrop-blur-sm rounded-full px-4 py-2 border border-border/50"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    whileHover={{ scale: 1.05, backgroundColor: "hsl(var(--card))" }}
                  >
                    <benefit.icon className="w-4 h-4 text-success" />
                    {benefit.text}
                  </motion.div>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div 
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button variant="hero" size="xl" className="gap-2 group" onClick={onDemoRequest}>
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button variant="heroOutline" size="xl" onClick={onDemoRequest}>
                    Schedule a Demo
                  </Button>
                </motion.div>
              </motion.div>

              {/* Trust text */}
              <motion.p 
                className="text-xs text-muted-foreground mt-6 flex items-center justify-center gap-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <CheckCircle2 className="w-3 h-3 text-success" />
                No commitment. Cancel anytime. Your data stays yours.
              </motion.p>
            </div>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}
