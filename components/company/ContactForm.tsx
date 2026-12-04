"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/gcc/Reveal";
import { sendContact } from "@/app/actions/sendContact";
import { CONTACT_DETAILS } from "@/lib/company";

/**
 * Thoma Bravo-inspired institutional enquiry section with giant faint watermarked
 * background type and a sculpted Warm Grey form card on a Black band.
 */
export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const result = await sendContact({
        firstName: String(formData.get("firstName") ?? ""),
        lastName: String(formData.get("lastName") ?? ""),
        email: String(formData.get("email") ?? ""),
        message: String(formData.get("message") ?? ""),
      });

      if (result.success) {
        form.reset();
        setIsSuccess(true);
      } else {
        setErrorMessage(result.error ?? "Unable to send your message right now.");
      }
    } catch {
      setErrorMessage("Unable to send your message right now. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden bg-black px-6 py-28 text-white sm:px-10 lg:scroll-mt-28 lg:px-24 lg:py-36"
    >
      {/* Subtle architectural watermark inspired by Thoma Bravo's Contact section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none overflow-hidden text-center"
      >
        <span className="block whitespace-nowrap font-extralight uppercase tracking-[0.06em] text-[clamp(7rem,22vw,20rem)] leading-none text-white/[0.03]">
          BYROICE
        </span>
      </div>

      <div className="relative mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel>Contact</SectionLabel>
        </Reveal>

        {/*
          Both columns stretch to the same height: the form card starts level
          with the "Get in Touch" heading and ends level with the last phone number.
        */}
        <div className="mt-6 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-stretch lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="font-extralight uppercase leading-[1.02] tracking-[0.03em] text-white text-[clamp(2.2rem,5vw,4.5rem)]">
                Get in Touch
              </h2>
              <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-white/70">
                Whether you are looking to build a new venture or transform an existing one, we are
                here to help.
              </p>

              <dl className="mt-10 space-y-6 border-t border-white/15 pt-8">
                <div>
                  <dt className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                    Office
                  </dt>
                  <dd className="mt-2 text-base leading-relaxed text-white/85">
                    {CONTACT_DETAILS.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                    Email
                  </dt>
                  <dd className="mt-3 space-y-3.5">
                    {CONTACT_DETAILS.emails.map((entry) => (
                      <div key={entry.address} className="space-y-0.5">
                        <a
                          href={`mailto:${entry.address}`}
                          className="block w-fit text-base font-medium text-white/95 underline-offset-4 transition-colors hover:text-accent hover:underline"
                        >
                          {entry.address}
                        </a>
                        <p className="text-xs leading-relaxed text-white/60 sm:text-[13px]">
                          {entry.description}
                        </p>
                      </div>
                    ))}
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                    Phone
                  </dt>
                  <dd className="mt-2 flex flex-col gap-1">
                    {CONTACT_DETAILS.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, "")}`}
                        className="w-fit font-mono text-base text-white/90 underline-offset-4 transition-colors hover:text-accent hover:underline"
                      >
                        {phone}
                      </a>
                    ))}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-[32px] rounded-tl-[16px] bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] p-8 text-black shadow-2xl sm:rounded-[48px] sm:rounded-tl-[16px] sm:p-12">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-1 flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black text-accent">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="mt-6 text-2xl font-light uppercase tracking-[0.04em] text-black">
                      Message Sent Successfully!
                    </h3>
                    <p className="mt-3 max-w-md text-base leading-relaxed text-black/75">
                      Thank you for reaching out. A member of our team will get back to you
                      shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsSuccess(false)}
                      className="mt-8 rounded-full bg-black px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-black/85"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="flex flex-1 flex-col justify-between gap-6"
                  >
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label
                          htmlFor="firstName"
                          className="block pl-2 text-xs font-bold uppercase tracking-[0.18em] text-black/80"
                        >
                          First Name
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          required
                          className="w-full rounded-full border border-black/15 bg-white/85 px-5 py-3.5 text-sm text-black placeholder:text-black/45 focus:border-black focus:bg-white focus:outline-none"
                          placeholder="John"
                        />
                      </div>
                      <div className="space-y-2">
                        <label
                          htmlFor="lastName"
                          className="block pl-2 text-xs font-bold uppercase tracking-[0.18em] text-black/80"
                        >
                          Last Name
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          required
                          className="w-full rounded-full border border-black/15 bg-white/85 px-5 py-3.5 text-sm text-black placeholder:text-black/45 focus:border-black focus:bg-white focus:outline-none"
                          placeholder="Doe"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="block pl-2 text-xs font-bold uppercase tracking-[0.18em] text-black/80"
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="w-full rounded-full border border-black/15 bg-white/85 px-5 py-3.5 text-sm text-black placeholder:text-black/45 focus:border-black focus:bg-white focus:outline-none"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="block pl-2 text-xs font-bold uppercase tracking-[0.18em] text-black/80"
                      >
                        Your Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        className="w-full resize-none rounded-3xl border border-black/15 bg-white/85 px-5 py-4 text-sm text-black placeholder:text-black/45 focus:border-black focus:bg-white focus:outline-none"
                        placeholder="How can we help you?"
                      />
                    </div>

                    {errorMessage && (
                      <div
                        role="alert"
                        className="rounded-2xl border border-red-900/25 bg-red-950/10 px-4 py-3 text-sm font-medium text-red-950"
                      >
                        {errorMessage}
                      </div>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group inline-flex w-full items-center justify-between gap-4 rounded-full bg-black py-2 pl-7 pr-2 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-black/85 disabled:opacity-65 sm:w-auto"
                      >
                        <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-bold text-black transition-transform duration-300 group-hover:translate-x-0.5">
                          →
                        </span>
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
