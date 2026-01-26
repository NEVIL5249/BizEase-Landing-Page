import { motion } from "framer-motion";
import { MessageSquare, TrendingDown, Package, Users, Lightbulb, Zap } from "lucide-react";
import { AnimatedSection } from "@/components/animations/AnimatedComponents";

const insights = [
  {
    question: "Why is my profit down this month?",
    answer: "Your margins on 'Wall Putty 40kg' dropped 8% due to supplier price increase. Consider renegotiating or adjusting retail price.",
    icon: TrendingDown,
  },
  {
    question: "Which items should I reorder?",
    answer: "3 items below threshold: Wall Putty 40kg (15 left), PVC Pipes 2\" (8 left), White Cement (12 left). Suggested order quantities attached.",
    icon: Package,
  },
  {
    question: "Which customers delay payments?",
    answer: "Kumar Traders: Avg 45 days (vs 15 day terms). ₹48,500 currently overdue. Consider payment reminder or adjusted terms.",
    icon: Users,
  },
];

export function AIInsightsSection() {
  return (
    <section id="ai-insights" className="py-20 md:py-28 bg-background overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <AnimatedSection>
            <motion.span 
              className="badge-primary mb-4 inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
            >
              <Zap className="w-3 h-3" />
              AI-Powered
            </motion.span>
            <h2 className="text-display-sm md:text-display-md font-bold text-foreground mb-6">
              Ask Questions.{" "}
              <span className="text-primary">Get Answers.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              No dashboards to decode. No reports to generate. Just ask BizEase what you want to know in plain English, and get actionable insights instantly.
            </p>

            {/* Trust points */}
            <div className="space-y-4">
              <TrustPoint
                icon={Lightbulb}
                title="Practical, Not Futuristic"
                description="No buzzwords. Real insights based on your actual business data."
              />
              <TrustPoint
                icon={MessageSquare}
                title="Plain Language"
                description="Ask like you'd ask a colleague. No technical queries needed."
              />
            </div>
          </AnimatedSection>

          {/* Right: Chat Interface Mockup */}
          <AnimatedSection delay={0.2}>
            <motion.div 
              className="card-elevated p-4 md:p-6"
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                <motion.div 
                  className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center"
                  animate={{ 
                    boxShadow: [
                      "0 0 0 0 rgba(242, 166, 13, 0)",
                      "0 0 0 8px rgba(242, 166, 13, 0.1)",
                      "0 0 0 0 rgba(242, 166, 13, 0)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="text-primary-foreground font-bold">AI</span>
                </motion.div>
                <div>
                  <div className="font-semibold text-foreground">BizEase AI</div>
                  <div className="text-xs text-success flex items-center gap-1">
                    <motion.span 
                      className="w-1.5 h-1.5 rounded-full bg-success"
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    Always available
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {insights.map((insight, index) => (
                  <ChatBubble
                    key={index}
                    question={insight.question}
                    answer={insight.answer}
                    icon={insight.icon}
                    delay={index * 0.2}
                  />
                ))}
              </div>

              {/* Input mockup */}
              <motion.div 
                className="mt-6 pt-4 border-t border-border"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <motion.div 
                  className="flex items-center gap-3 bg-muted rounded-full px-4 py-3 cursor-text"
                  whileHover={{ scale: 1.01, boxShadow: "0 0 0 2px hsl(var(--primary) / 0.2)" }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <MessageSquare className="w-5 h-5 text-muted-foreground" />
                  <span className="text-muted-foreground text-sm">Ask anything about your business...</span>
                  <motion.div 
                    className="w-1 h-5 bg-primary rounded-full ml-auto"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

interface TrustPointProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

function TrustPoint({ icon: Icon, title, description }: TrustPointProps) {
  return (
    <motion.div 
      className="flex items-start gap-4"
      whileHover={{ x: 5 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      <motion.div 
        className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shrink-0"
        whileHover={{ rotate: 5, scale: 1.1 }}
      >
        <Icon className="w-5 h-5 text-primary" />
      </motion.div>
      <div>
        <div className="font-semibold text-foreground">{title}</div>
        <div className="text-sm text-muted-foreground">{description}</div>
      </div>
    </motion.div>
  );
}

interface ChatBubbleProps {
  question: string;
  answer: string;
  icon: React.ComponentType<{ className?: string }>;
  delay: number;
}

function ChatBubble({ question, answer, icon: Icon, delay }: ChatBubbleProps) {
  return (
    <motion.div 
      className="space-y-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay + 0.5 }}
    >
      {/* Question */}
      <div className="flex justify-end">
        <motion.div 
          className="bg-foreground text-background rounded-2xl rounded-br-md px-4 py-2 max-w-[80%]"
          whileHover={{ scale: 1.02 }}
        >
          <span className="text-sm">{question}</span>
        </motion.div>
      </div>

      {/* Answer */}
      <div className="flex items-start gap-2">
        <motion.div 
          className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center shrink-0"
          whileHover={{ rotate: 5 }}
        >
          <Icon className="w-4 h-4 text-primary" />
        </motion.div>
        <motion.div 
          className="bg-accent rounded-2xl rounded-tl-md px-4 py-2 max-w-[85%]"
          whileHover={{ scale: 1.02 }}
        >
          <span className="text-sm text-foreground">{answer}</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
