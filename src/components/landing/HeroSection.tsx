import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, CheckCircle2 } from "lucide-react";
import { Floating, AnimatedSection } from "@/components/animations/AnimatedComponents";
interface HeroSectionProps {
  onDemoRequest: () => void;
}
export function HeroSection({ onDemoRequest }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen pt-24 pb-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent via-accent/50 to-background -z-10" />
      
      {/* Animated decorative elements */}
      <motion.div 
        className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10"
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div 
            className="inline-flex items-center gap-2 badge-primary mt-8 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.span 
              className="w-2 h-2 rounded-full bg-success"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span>5,000+ SMBs Trust BizEase</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            className="text-display-md md:text-display-lg lg:text-display-xl font-bold text-foreground mb-6 text-balance"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Run Your Business with{" "}
            <span className="text-primary relative">
              Clarity & Control
              <motion.svg 
                className="absolute -bottom-2 left-0 w-full" 
                viewBox="0 0 300 12" 
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
              >
                <motion.path 
                  d="M2 8C50 4 100 2 150 6C200 10 250 4 298 8" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth="3" 
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.8 }}
                />
              </motion.svg>
            </span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p 
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mt-8 mb-8 text-balance"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Replace spreadsheets, basic billing software, and guesswork. BizEase brings billing, inventory, accounting, and AI insights into one simple platform.
          </motion.p>

          {/* CTAs */}
          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <motion.div 
              whileHover={{ scale: 1.05, y: -2 }} 
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="hero" size="xl" className="gap-2 group" onClick={onDemoRequest}>
                Request Demo
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="heroOutline" size="xl" className="gap-2 group" onClick={onDemoRequest}>
                <Play className="w-4 h-4 transition-transform group-hover:scale-110" />
                Watch Video
              </Button>
            </motion.div>
          </motion.div>

          {/* Trust indicators */}
          <motion.div 
            className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground mb-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >

            {["AI powered Insights","CA Recommended","Bank-Grade Security","GST-Ready", "24/7 Support"].map((item, i) => (
              <motion.div 
                key={item}
                className="flex items-center gap-2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <CheckCircle2 className="w-4 h-4 text-success" />
                {item}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Dashboard Preview */}
        <motion.div 
          className="relative max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {/* Floating cards */}
          <Floating delay={0} duration={5} y={12} className="absolute -left-4 md:-left-12 top-1/4 z-10 hidden lg:block">
            <FloatingCard
              title="Total Sales"
              value="₹1.17L"
              subtitle="Last 30 days"
              trend="+12%"
              trendUp
            />
          </Floating>
          
          <Floating delay={1} duration={6} y={15} className="absolute -right-4 md:-right-12 top-1/3 z-10 hidden lg:block">
            <FloatingCard
              title="GST Filing"
              value="Due: Feb 20"
              subtitle="GSTR-3B"
              icon="📋"
            />
          </Floating>

          <Floating delay={2} duration={5.5} y={10} className="absolute -left-8 bottom-1/4 z-10 hidden lg:block">
            <FloatingCard
              title="Low Stock Alert"
              value="3 Items"
              subtitle="Needs reorder"
              icon="📦"
            />
          </Floating>

          {/* Main dashboard mockup */}
          <motion.div 
            className="card-elevated p-2 md:p-4 shadow-2xl"
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="bg-muted rounded-xl overflow-hidden">
              <DashboardMockup />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

interface FloatingCardProps {
  title: string;
  value: string;
  subtitle: string;
  trend?: string;
  trendUp?: boolean;
  icon?: string;
}

function FloatingCard({ title, value, subtitle, trend, trendUp, icon }: FloatingCardProps) {
  return (
    <motion.div 
      className="bg-card rounded-xl p-4 shadow-xl border border-border min-w-[160px]"
      whileHover={{ scale: 1.05, rotate: 1 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-xs text-muted-foreground">{title}</span>
        {icon && <span className="text-lg">{icon}</span>}
      </div>
      <div className="text-xl font-bold text-foreground mb-1">{value}</div>
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground">{subtitle}</span>
        {trend && (
          <span className={`text-xs font-medium ${trendUp ? "text-success" : "text-destructive"}`}>
            {trend}
          </span>
        )}
      </div>
    </motion.div>
  );
}

function DashboardMockup() {
  const today = new Date();

const day = today.toLocaleDateString("en-US", { weekday: "long" });
const date = today.toLocaleDateString("en-US", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

  <div className="text-sm text-muted-foreground">
  </div>

  return (
    <div className="bg-background p-4 md:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-foreground">Dashboard</h3>
          <p className="text-sm text-muted-foreground">Welcome back! Here's your business overview.</p>
        </div>
        <div className="text-sm text-muted-foreground">{day} • {date}</div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6">
        <StatCard label="Total Sales" value="₹1.17L" subtext="Last 30 days" trend="+12%" />
        <StatCard label="Total Purchases" value="₹2.52L" subtext="Last 30 days" />
        <StatCard label="Receivables" value="₹30.7K" subtext="0 overdue" />
        <StatCard label="Payables" value="₹1.03L" subtext="Due to suppliers" />
        <StatCard label="Net Profit" value="₹-2.34L" subtext="After expenses" isNegative />
        <StatCard label="Expenses" value="₹99.9K" subtext="Last 30 days" />
      </div>

      {/* Chart placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-card rounded-xl border border-border p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-semibold text-foreground">Sales vs Purchases</h4>
              <p className="text-xs text-muted-foreground">Last 30 days overview</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-primary" /> Sales
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-secondary" /> Purchases
              </span>
            </div>
          </div>
          {/* Chart visualization */}
          <div className="h-32 flex items-end gap-1">
            {[40, 55, 70, 85, 60, 75, 90, 65, 80, 95, 70, 85].map((h, i) => (
              <motion.div 
                key={i} 
                className="flex-1 flex flex-col gap-1"
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
              >
                <div
                  className="bg-primary/20 rounded-t w-full h-full"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-foreground">Alerts</h4>
            <span className="badge-primary text-xs">3 pending</span>
          </div>
          <div className="space-y-3">
            <AlertItem icon="💰" title="Overdue Payment" text="INV/25/0003 - ₹18,500" />
            <AlertItem icon="📋" title="GST Filing Reminder" text="GSTR-3B due Feb 20" />
            <AlertItem icon="📦" title="Low Stock Alert" text="Wall Putty 40kg (15 left)" />
          </div>
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: string;
  subtext: string;
  trend?: string;
  isNegative?: boolean;
}

function StatCard({ label, value, subtext, trend, isNegative }: StatCardProps) {
  return (
    <motion.div 
      className={`stat-card ${isNegative ? "bg-destructive/5 border-destructive/20" : ""}`}
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      <div className="text-xs text-muted-foreground mb-1">{label}</div>
      <div className={`text-lg font-bold ${isNegative ? "text-destructive" : "text-foreground"}`}>
        {value}
      </div>
      <div className="flex items-center gap-1 mt-1">
        <span className="text-xs text-muted-foreground">{subtext}</span>
        {trend && <span className="text-xs text-success font-medium">{trend}</span>}
      </div>
    </motion.div>
  );
}

interface AlertItemProps {
  icon: string;
  title: string;
  text: string;
}

function AlertItem({ icon, title, text }: AlertItemProps) {
  return (
    <motion.div 
      className="flex items-start gap-3 p-2 rounded-lg hover:bg-accent/50 transition-colors cursor-pointer"
      whileHover={{ x: 4 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      <span className="text-lg">{icon}</span>
      <div>
        <div className="text-sm font-medium text-foreground">{title}</div>
        <div className="text-xs text-muted-foreground">{text}</div>
      </div>
    </motion.div>
  );
}
