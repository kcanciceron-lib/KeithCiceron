"use client";

import { motion } from "framer-motion";
import { Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { z } from "zod";
import emailjs from "@emailjs/browser";
import { CONTACT } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { SocialLinks } from "./SocialLinks";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Enter a valid email").max(120),
  subject: z.string().trim().min(2, "Add a subject").max(120),
  message: z.string().trim().min(10, "Message is too short").max(1000),
});

const contactCards = [
  { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Phone, label: "Phone", value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, "")}` },
  { icon: MapPin, label: "Location", value: CONTACT.location, href: undefined },
];

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      subject: (form.elements.namedItem("subject") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    const result = schema.safeParse(data);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        fieldErrors[issue.path[0] as string] = issue.message;
      }
      setErrors(fieldErrors);
      toast.error("Please fix the highlighted fields.");
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_oyhh99l";
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    console.log("EmailJS Submission Config:", {
      serviceId,
      templateId,
      publicKey,
    });

    // Check if configuration placeholders are still present or missing
    const isConfigured = 
      templateId && 
      templateId !== "your_template_id_here" && 
      publicKey && 
      publicKey !== "your_public_key_here";

    if (!isConfigured) {
      toast.error("EmailJS is not fully configured. Please edit .env.local and set your Template ID and Public Key.", {
        duration: 6000
      });
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: data.name,
          from_email: data.email,
          reply_to: data.email,
          subject: data.subject,
          message: data.message,
          to_email: "ciceronkeith4@gmail.com",
        },
        publicKey
      );

      setLoading(false);
      form.reset();
      toast.success("Message sent! I'll get back to you soon.");
    } catch (err: any) {
      console.error("EmailJS Error Detailed:", err);
      let errMsg = "Unknown error";
      if (err) {
        if (typeof err === "string") {
          errMsg = err;
        } else if (err.text) {
          errMsg = `${err.text} (Status: ${err.status})`;
        } else if (err.message) {
          errMsg = err.message;
        } else {
          try {
            errMsg = JSON.stringify(err);
            if (errMsg === "{}") {
              const keys = Object.getOwnPropertyNames(err);
              const parts = keys.map((k) => `${k}: ${err[k]}`);
              errMsg = parts.length > 0 ? parts.join(", ") : err.toString();
            }
          } catch (e) {
            errMsg = err.toString();
          }
        }
      }
      setLoading(false);
      toast.error(`Failed to send message: ${errMsg}`);
    }
  };

  const inputCls =
    "w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3.5 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:bg-white focus:border-[#EB5E28] focus:ring-1 focus:ring-[#EB5E28]/25 duration-300";

  return (
    <motion.section 
      id="contact" 
      initial={{ opacity: 0, y: 50, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="px-4 py-24 bg-[#FFFCF2] text-[#252422] overflow-hidden rounded-t-[2.5rem] md:rounded-t-[3.5rem] rounded-b-none mx-4 md:mx-6 -mt-10 md:-mt-14 relative z-80 border border-neutral-200/30 shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.15)]"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(37, 36, 34, 0.035) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(37, 36, 34, 0.035) 1px, transparent 1px)
        `,
        backgroundSize: "44px 44px",
      }}
    >
      <div className="mx-auto max-w-6xl relative z-10">
        <SectionHeading
          eyebrow="Contact"
          title={<>Let's <span className="text-[#EB5E28]">Work Together</span></>}
          subtitle="Have a role, project, or idea in mind? Send a message and let's talk."
          theme="light"
        />

        <div className="mt-14 mx-auto max-w-3xl w-full">
          {/* form */}
          <Reveal delay={0.1}>
            {!showForm ? (
              <div className="flex flex-col items-center justify-center rounded-[2rem] bg-white border border-neutral-200/60 p-8 sm:p-12 text-center shadow-lg transition-all duration-300 hover:border-neutral-300 min-h-[350px]">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-50 border border-neutral-200 text-neutral-500 mb-6">
                  <Mail className="h-6 w-6" />
                </div>
                <h3 className="font-display text-2xl uppercase tracking-tight text-neutral-900 mb-2">
                  Drop me a message
                </h3>
                <p className="text-sm text-neutral-650 max-w-sm mb-8 leading-relaxed">
                  Have a question, job role, project, or just want to say hi? Click below to open the form.
                </p>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setShowForm(true)}
                  className="rounded-full bg-[#EB5E28] px-8 py-4 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#d04e1c] cursor-pointer shadow-lg transition-all"
                >
                  Write a Message
                </motion.button>
              </div>
            ) : (
              <motion.form 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                onSubmit={handleSubmit} 
                noValidate 
                className="rounded-[2rem] bg-white border border-neutral-200/60 p-6 sm:p-9 shadow-xl w-full"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-xs font-bold uppercase tracking-wider text-neutral-700">
                      Full Name
                    </label>
                    <input id="name" name="name" type="text" placeholder="Keith Ciceron" className={inputCls} />
                    {errors.name && <p className="mt-2 text-xs text-red-500">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-xs font-bold uppercase tracking-wider text-neutral-700">
                      Email Address
                    </label>
                    <input id="email" name="email" type="email" placeholder="keith@email.com" className={inputCls} />
                    {errors.email && <p className="mt-2 text-xs text-red-500">{errors.email}</p>}
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="subject" className="mb-2 block text-xs font-bold uppercase tracking-wider text-neutral-700">
                    Subject
                  </label>
                  <input id="subject" name="subject" type="text" placeholder="Let's build something" className={inputCls} />
                  {errors.subject && <p className="mt-2 text-xs text-red-500">{errors.subject}</p>}
                </div>

                <div className="mt-5">
                  <label htmlFor="message" className="mb-2 block text-xs font-bold uppercase tracking-wider text-neutral-700">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project or role..."
                    className={`${inputCls} resize-none`}
                  />
                  {errors.message && <p className="mt-2 text-xs text-red-500">{errors.message}</p>}
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileTap={{ scale: 0.98 }}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#EB5E28] px-6 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-lg transition hover:bg-[#d04e1c] disabled:opacity-70 cursor-pointer hover:scale-[1.01] duration-300"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Send Message
                    </>
                  )}
                </motion.button>
              </motion.form>
            )}
          </Reveal>
        </div>
      </div>
    </motion.section>
  );
}
