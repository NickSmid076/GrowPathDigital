"use client";

import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { X, Download } from "lucide-react";
import type { Report } from "@/lib/reportsData";
import { motion } from "framer-motion";

const leadSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  business: z.string().min(2, "Business name required"),
  newsletter: z.boolean().optional(),
  consent: z.boolean().refine((val) => val === true, "You must agree to the data privacy policy"),
});

type LeadFormData = z.infer<typeof leadSchema>;

type ReportModalProps = {
  report: Report | null;
  onClose: () => void;
};

export default function ReportModal({ report, onClose }: ReportModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
  });

  const onSubmit = async (data: LeadFormData) => {
    console.log("Lead captured:", data, "for report:", report?.title);
    // TODO: Send to /api/lead endpoint
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      reset();
      onClose();
    }, 2000);
  };

  return (
    <Transition appear show={!!report} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 flex items-center justify-center p-6">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <Dialog.Panel className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-[#101828] p-8 shadow-2xl">
              <button
                onClick={onClose}
                className="absolute right-4 top-4 rounded-full p-2 text-white/60 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              {!submitted ? (
                <>
                  <Dialog.Title className="mb-2 text-2xl font-semibold text-white">
                    {report?.title}
                  </Dialog.Title>
                  <p className="mb-6 text-white/60">{report?.description}</p>

                  <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                    <div>
                      <input
                        {...register("name")}
                        placeholder="Full Name"
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none transition focus:border-[#00E0C6] focus:ring-2 focus:ring-[#00E0C6]/20"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="Email Address"
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none transition focus:border-[#00E0C6] focus:ring-2 focus:ring-[#00E0C6]/20"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <input
                        {...register("business")}
                        placeholder="Business Name"
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none transition focus:border-[#00E0C6] focus:ring-2 focus:ring-[#00E0C6]/20"
                      />
                      {errors.business && (
                        <p className="mt-1 text-xs text-red-400">{errors.business.message}</p>
                      )}
                    </div>

                    <label className="mt-2 flex items-start gap-2 text-sm text-white/60">
                      <input
                        type="checkbox"
                        {...register("newsletter")}
                        className="mt-0.5 h-4 w-4 cursor-pointer rounded border-white/20 bg-white/5 text-[#00A86B] focus:ring-2 focus:ring-[#00E0C6]/20"
                      />
                      <span>Sign me up for resources and newsletters</span>
                    </label>

                    <label className="mt-1 flex items-start gap-2 text-sm text-white/60">
                      <input
                        type="checkbox"
                        {...register("consent")}
                        className="mt-0.5 h-4 w-4 cursor-pointer rounded border-white/20 bg-white/5 text-[#00A86B] focus:ring-2 focus:ring-[#00E0C6]/20"
                      />
                      <span>
                        I agree to the{" "}
                        <Link
                          href="/privacy"
                          className="text-[#00E0C6] underline decoration-[#00E0C6] decoration-2 underline-offset-2 hover:text-[#00A86B]"
                        >
                          data privacy policy
                        </Link>
                        .
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="text-xs text-red-400">{errors.consent.message}</p>
                    )}

                    <button
                      type="submit"
                      className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00A86B] to-[#00E0C6] px-6 py-3 font-semibold text-white shadow-lg shadow-[#00E0C6]/20 transition hover:shadow-[#00E0C6]/30"
                    >
                      <Download className="h-4 w-4" /> Download Now
                    </button>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#00A86B]/20">
                    <Download className="h-8 w-8 text-[#00E0C6]" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Download Starting...</h3>
                  <p className="mt-2 text-white/60">Check your email for the report link.</p>
                </motion.div>
              )}
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}
