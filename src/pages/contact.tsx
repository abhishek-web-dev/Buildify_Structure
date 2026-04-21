"use client";
import Head from "next/head";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  SquareArrowOutUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({
    type: null,
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: "success",
          message: "Thank you for your message! We will get back to you shortly.",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          projectType: "",
          message: "",
        });
      } else {
        setStatus({
          type: "error",
          message: data.message || "An error occurred. Please try again.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Failed to send message. Please check your connection and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactDetails = [
    {
      icon: <MapPin className="h-6 w-6 text-primary" />,
      title: "Address",
      lines: [
        "RISE Jhansi, Jhansi Nagar Nigam premises,",
        "near Elite Chauraha, Civil Lines,",
        "Jhansi, Uttar Pradesh 284001",
      ],
    },
    {
      icon: <Phone className="h-6 w-6 text-primary" />,
      title: "Phone Numbers",
      lines: [
        <a
          key="phone1"
          href="tel:+918756293808"
          className="hover:text-primary transition-colors"
        >
          +91 87562 93808
        </a>,
        <a
          key="phone2"
          href="tel:+919219511025"
          className="hover:text-primary transition-colors"
        >
          +91 9219511025
        </a>,
      ],
    },
    {
      icon: <Mail className="h-6 w-6 text-primary" />,
      title: "Email",
      lines: [
        <a
          key="email"
          href="mailto:info@structurebuildify.com"
          className="hover:text-primary transition-colors"
        >
          info@structurebuildify.com
        </a>,
      ],
    },
  ];

  return (
    <>
      <Head>
        <title>Contact Us - Structure Buildify</title>
        <meta
          name="description"
          content="Contact Structure Buildify for your next project in design, construction, interiors, solar, and property management."
        />
      </Head>

      <div className="bg-background text-foreground overflow-hidden">
        <section className="relative border-b border-border bg-card py-20 sm:py-28">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-8 left-0 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_45%)]" />
          </div>

          <div className="container relative z-10 mx-auto max-w-7xl px-4">
            <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-sm font-semibold uppercase tracking-[0.32em] text-primary"
                >
                  Get in Touch
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
                >
                  Contact Us
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-6 max-w-3xl text-lg leading-8 text-foreground/80"
                >
                  We are here to answer your questions and help you start your
                  next project. Reach out to us anytime.
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <Card className="border-border/70 bg-background/85 shadow-xl backdrop-blur-sm">
                  <CardContent className="p-8">
                    <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">
                      Quick Contact
                    </p>
                    <div className="mt-6 space-y-5">
                      <QuickLine
                        icon={<Phone className="h-5 w-5 text-primary" />}
                        label="Call"
                        value="+91 87562 93808 / +91 9219511025"
                      />
                      <QuickLine
                        icon={<Mail className="h-5 w-5 text-primary" />}
                        label="Email"
                        value="info@structurebuildify.com"
                      />
                      <QuickLine
                        icon={<MapPin className="h-5 w-5 text-primary" />}
                        label="Visit"
                        value="RISE Jhansi, Civil Lines, Jhansi"
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
              <Reveal>
                <div className="space-y-8">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
                      Contact Information
                    </p>
                    <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                      Let&apos;s connect and discuss your next project
                    </h2>
                    <p className="mt-4 text-lg leading-8 text-foreground/75">
                      Reach out through phone, email, or visit our office. We
                      are ready to guide you through planning, design,
                      construction, interiors, solar solutions, and property
                      management.
                    </p>
                  </div>

                  <div className="space-y-5">
                    {contactDetails.map((detail, index) => (
                      <ContactCard key={detail.title} detail={detail} index={index} />
                    ))}
                  </div>

                  <motion.a
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.2 }}
                    href="https://maps.google.com/?q=RISE+Jhansi,+Jhansi+Nagar+Nigam+premises,+near+Elite+Chauraha,+Civil+Lines,+Jhansi,+Uttar+Pradesh+284001"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
                  >
                    Open in Maps
                    <SquareArrowOutUpRight className="h-4 w-4" />
                  </motion.a>
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-[2rem] border border-border/70 bg-card p-8 shadow-xl sm:p-10"
                >
                  <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Send Message
                  </h2>
                  <p className="mt-3 text-foreground/70">
                    Fill out the inquiry form and our team will get back to you
                    as soon as possible.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <Field>
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                        />
                      </Field>
                      <Field>
                        <Label htmlFor="email">Email Address (Optional)</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                        />
                      </Field>
                    </div>

                    <Field>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 12345 67890"
                      />
                    </Field>

                    <Field>
                      <Label htmlFor="project-type">Project Type (Optional)</Label>
                      <Select
                        value={formData.projectType}
                        onValueChange={(value) =>
                          setFormData((prev) => ({
                            ...prev,
                            projectType: value,
                          }))
                        }
                      >
                        <SelectTrigger id="project-type">
                          <SelectValue placeholder="Select project type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Solar Installation">Solar Installation</SelectItem>
                          <SelectItem value="Architecture Design">Architecture Design</SelectItem>
                          <SelectItem value="Structural Construction">Structural Construction</SelectItem>
                          <SelectItem value="Interior Design">Interior Design</SelectItem>
                          <SelectItem value="Property Management">Property Management</SelectItem>
                        </SelectContent>
                      </Select>
                    </Field>

                    <Field>
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project or question..."
                        className="min-h-[140px]"
                      />
                    </Field>

                    {status.message && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`rounded-xl border p-4 text-sm ${
                          status.type === "success"
                            ? "border-green-500/20 bg-green-500/10 text-green-500"
                            : "border-red-500/20 bg-red-500/10 text-red-500"
                        }`}
                      >
                        {status.message}
                      </motion.div>
                    )}

                    <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                      <Button type="submit" size="lg" className="w-full" disabled={loading}>
                        {loading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <Send className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </motion.div>
                  </form>
                </motion.div>
              </Reveal>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

function Field({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="space-y-2"
    >
      {children}
    </motion.div>
  );
}

function ContactCard({
  detail,
  index,
}: {
  detail: { icon: React.ReactNode; title: string; lines: React.ReactNode[] };
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ x: 8 }}
    >
      <Card className="border-border/70 bg-card shadow-sm">
        <CardContent className="flex items-start gap-5 p-6">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
            {detail.icon}
          </div>
          <div>
            <h3 className="text-xl font-semibold">{detail.title}</h3>
            <div className="mt-2 space-y-1 text-foreground/75">
              {detail.lines.map((line, idx) => (
                <div key={idx}>{line}</div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function QuickLine({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10">
        {icon}
      </div>
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-foreground/60">
          {label}
        </p>
        <p className="mt-1 text-base text-foreground/80">{value}</p>
      </div>
    </div>
  );
}
