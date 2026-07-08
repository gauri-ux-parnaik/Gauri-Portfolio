"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { SectionLabel } from "../section-label";
import { SocialLinks } from "../social";
import { site } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success";

export function ContactPage() {
  const { toast } = useToast();
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });

  const update =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      toast({
        title: "Message sent",
        description: "Thanks for reaching out — I'll get back to you soon.",
      });
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        subject: "",
        message: "",
      });
      setTimeout(() => setStatus("idle"), 3500);
    } catch {
      setStatus("idle");
      toast({
        title: "Something went wrong",
        description: "Please try again in a moment.",
        variant: "destructive",
      });
    }
  };

  const fieldBase =
    "h-12 rounded-xl border-hairline bg-white text-ink placeholder:text-ink-soft/50 focus-visible:border-blue focus-visible:ring-blue/30";

  return (
    <section className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <SectionLabel as="h1">Get in Touch with me!</SectionLabel>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
          Have a project, role, or idea you&apos;d like to discuss? Fill out the
          form below and I&apos;ll get back to you as soon as I can.
        </p>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-8 rounded-3xl border border-hairline bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="firstName" className="text-sm font-medium text-ink">
              First Name <span className="text-blue">*</span>
            </Label>
            <Input
              id="firstName"
              required
              value={form.firstName}
              onChange={update("firstName")}
              placeholder="Jane"
              className={fieldBase}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName" className="text-sm font-medium text-ink">
              Last Name <span className="text-blue">*</span>
            </Label>
            <Input
              id="lastName"
              required
              value={form.lastName}
              onChange={update("lastName")}
              placeholder="Doe"
              className={fieldBase}
            />
          </div>
        </div>

        <div className="mt-5 space-y-2">
          <Label htmlFor="email" className="text-sm font-medium text-ink">
            Email <span className="text-blue">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={update("email")}
            placeholder="jane@example.com"
            className={fieldBase}
          />
        </div>

        <div className="mt-5 space-y-2">
          <Label htmlFor="subject" className="text-sm font-medium text-ink">
            Subject
          </Label>
          <Input
            id="subject"
            value={form.subject}
            onChange={update("subject")}
            placeholder="Let's work together"
            className={fieldBase}
          />
        </div>

        <div className="mt-5 space-y-2">
          <Label htmlFor="message" className="text-sm font-medium text-ink">
            Message
          </Label>
          <Textarea
            id="message"
            required
            value={form.message}
            onChange={update("message")}
            placeholder="Tell me a little about what you have in mind…"
            className="min-h-[140px] rounded-xl border-hairline bg-white text-ink placeholder:text-ink-soft/50 focus-visible:border-blue focus-visible:ring-blue/30"
          />
        </div>

        <button
          type="submit"
          disabled={status === "loading" || status === "success"}
          className={cn(
            "mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 sm:w-auto sm:text-base",
            status === "success"
              ? "bg-emerald-600"
              : "bg-blue hover:bg-blue-dark",
            (status === "loading" || status === "success") &&
              "cursor-not-allowed opacity-90",
          )}
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending…
            </>
          ) : status === "success" ? (
            <>
              <CheckCircle2 className="h-4 w-4" />
              Sent
            </>
          ) : (
            <>
              Send
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </motion.form>

      {/* Alternative contact */}
      <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-soft sm:text-base">
          Or reach me directly at{" "}
          <a
            href={`mailto:${site.email}`}
            className="font-semibold text-blue hover:text-blue-dark"
          >
            {site.email}
          </a>
        </p>
        <SocialLinks socials={site.socials} size="md" variant="ink" />
      </div>
    </section>
  );
}
