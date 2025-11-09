"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Shield, Lock, CheckCircle } from "lucide-react";
import { useState } from "react";

interface ModalLeadCaptureProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { firstName: string; email: string }) => void;
}

export default function ModalLeadCapture({
  isOpen,
  onClose,
  onSubmit,
}: ModalLeadCaptureProps) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<{ firstName?: string; email?: string; consent?: string }>({});

  const validateForm = () => {
    const newErrors: typeof errors = {};
    
    if (!firstName.trim()) {
      newErrors.firstName = "First name is required";
    }
    
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!consent) {
      newErrors.consent = "You must consent to continue";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit({ firstName, email });
      // Reset form
      setFirstName("");
      setEmail("");
      setConsent(false);
      setErrors({});
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md"
          >
            <div className="bg-gradient-to-br from-[#0C2340] via-[#0F2B4A] to-[#0C2340] border border-white/10 rounded-3xl p-8 shadow-2xl">
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>

              {/* Header */}
              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                  className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center"
                >
                  <Lock className="text-white" size={32} />
                </motion.div>
                
                <h2 className="text-2xl font-bold text-white mb-2">
                  Before we calculate your growth potential…
                </h2>
                <p className="text-white/70 text-sm">
                  We'll show you a personalized growth projection based on your inputs.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* First Name */}
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-white/90 mb-2">
                    First Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className={`w-full px-4 py-3 bg-white/5 border ${
                      errors.firstName ? "border-red-400" : "border-white/10"
                    } rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-400 transition-colors`}
                    placeholder="Enter your first name"
                  />
                  {errors.firstName && (
                    <p className="text-red-400 text-xs mt-1">{errors.firstName}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white/90 mb-2">
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full px-4 py-3 bg-white/5 border ${
                      errors.email ? "border-red-400" : "border-white/10"
                    } rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-400 transition-colors`}
                    placeholder="you@company.com"
                  />
                  {errors.email && (
                    <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                  )}
                </div>

                {/* GDPR Consent */}
                <div className="pt-2">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <div className="relative flex items-center justify-center mt-0.5">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="w-5 h-5 rounded border-2 border-white/20 bg-white/5 checked:bg-emerald-500 checked:border-emerald-500 cursor-pointer transition-colors appearance-none"
                      />
                      {consent && (
                        <CheckCircle
                          className="absolute text-white pointer-events-none"
                          size={20}
                        />
                      )}
                    </div>
                    <span className="text-sm text-white/70 group-hover:text-white/90 transition-colors">
                      I consent to GrowPath Digital storing my information to provide personalized results.{" "}
                      <a
                        href="#"
                        onClick={(e) => e.preventDefault()}
                        className="text-emerald-400 hover:text-emerald-300 underline"
                      >
                        How we keep your data secure
                      </a>
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="text-red-400 text-xs mt-2">{errors.consent}</p>
                  )}
                </div>

                {/* Security badges */}
                <div className="flex items-center justify-center gap-4 py-4 border-t border-white/10">
                  <div className="flex items-center gap-2 text-white/60 text-xs">
                    <Shield size={14} />
                    <span>GDPR Compliant</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/60 text-xs">
                    <Lock size={14} />
                    <span>Secure Encryption</span>
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-emerald-500/25 hover:scale-[1.02]"
                >
                  Show My Results
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
