import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle } from "lucide-react";
import { scaleIn, fadeIn } from "../animations/AnimatedComponents";

const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbxAKrnzGc4CeUTT-PG5VPBABuNc0B0kI3SOyorcZE-ncxAeafBLO_83MhWRZx8r8p26/exec";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function DemoRequestModal({ open, onClose }: Props) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    system: ""
  });

  const isValid =
    form.name &&
    form.business &&
    form.email.includes("@") &&
    form.phone.length >= 8;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;

    setLoading(true);

    await fetch(GOOGLE_SHEET_URL, {
      method: "POST",
      body: JSON.stringify(form)
    });

    setLoading(false);
    setSuccess(true);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={fadeIn}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            variants={scaleIn}
            className="relative w-full max-w-lg mx-4 card-elevated p-6"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>

            {!success ? (
              <>
                <h2 className="text-2xl font-semibold">
                  Get Early Access to BizEase
                </h2>
                <p className="text-sm text-muted-foreground mt-2 mb-6">
                  We’ll personally walk you through BizEase based on your business.
                </p>

                <form className="space-y-4" onSubmit={handleSubmit}>
                  <Input
                    placeholder="Full Name"
                    value={form.name}
                    onChange={(v) => setForm({ ...form, name: v })}
                  />
                  <Input
                    placeholder="Business Name"
                    value={form.business}
                    onChange={(v) => setForm({ ...form, business: v })}
                  />
                  <Input
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                  />
                  <Input
                    placeholder="Phone (WhatsApp preferred)"
                    value={form.phone}
                    onChange={(v) => setForm({ ...form, phone: v })}
                  />

                  <select
                    className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm focus:ring-2 focus:ring-ring"
                    onChange={(e) =>
                      setForm({ ...form, system: e.target.value })
                    }
                  >
                    <option value="">Currently using</option>
                    <option>Excel / Sheets</option>
                    <option>Tally</option>
                    <option>Other software</option>
                    <option>Nothing</option>
                  </select>

                  <button
                    disabled={!isValid || loading}
                    className="w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-50"
                  >
                    {loading ? "Submitting..." : "Request Live Demo"}
                  </button>

                  <p className="text-xs text-muted-foreground text-center">
                    No spam. We’ll contact you within 24 hours.
                  </p>
                </form>
              </>
            ) : (
              <div className="text-center py-10">
                <CheckCircle className="w-14 h-14 text-success mx-auto mb-4" />
                <h3 className="text-xl font-semibold">
                  Request Received!
                </h3>
                <p className="text-sm text-muted-foreground mt-2">
                  Our team will reach out shortly to schedule your live demo.
                </p>

                <button
                  onClick={onClose}
                  className="mt-6 rounded-lg bg-primary px-6 py-2 text-sm text-primary-foreground"
                >
                  Close
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Small input helper */
function Input({
  value,
  placeholder,
  type = "text",
  onChange
}: {
  value: string;
  placeholder: string;
  type?: string;
  onChange: (v: string) => void;
}) {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm focus:ring-2 focus:ring-ring"
    />
  );
}
