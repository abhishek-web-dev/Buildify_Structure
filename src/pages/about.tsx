"use client";
import Head from "next/head";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: "Integrity",
    description:
      "We build lasting relationships based on transparency, trust, and ethical conduct.",
  },
  {
    icon: <CheckCircle2 className="h-8 w-8 text-primary" />,
    title: "Quality",
    description:
      "We are committed to the highest standards of craftsmanship and materials in every project we undertake.",
  },
  {
    icon: <HeartHandshake className="h-8 w-8 text-primary" />,
    title: "Customer Satisfaction",
    description:
      "Our clients are at the heart of everything we do. We listen, understand, and deliver on their vision.",
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: "Innovation",
    description:
      "Delivering modern design solutions and advanced construction techniques to build smarter, efficient, and future-ready spaces.",
  },
  {
    icon: <Leaf className="h-8 w-8 text-primary" />,
    title: "Sustainability",
    description:
      "Creating environmentally responsible buildings using energy-efficient designs, eco-friendly materials, and renewable solutions like solar energy.",
  },
];

const highlights = [
  "Architectural design",
  "Construction services",
  "Interior design",
  "Solar solutions",
  "Property management",
];

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Us - Structure Buildify</title>
        <meta
          name="description"
          content="Learn about Structure Buildify, our mission, vision, values, and the team behind our construction and design excellence."
        />
      </Head>

      <div className="bg-background text-foreground overflow-hidden">
        <section className="relative border-b border-border bg-card py-20 sm:py-28">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-10 left-0 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_45%)]" />
          </div>

          <div className="container relative z-10 mx-auto max-w-7xl px-4">
            <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-sm font-semibold uppercase tracking-[0.3em] text-primary"
                >
                  About Us
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="mt-4 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
                >
                  Pioneering Construction and Design Since 2021
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-6 max-w-3xl text-lg leading-8 text-foreground/80"
                >
                  Structure Buildify is a construction and design company
                  committed to delivering exceptional building solutions. Our
                  goal is to transform ideas into beautiful, safe and
                  sustainable spaces.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="mt-4 max-w-3xl text-lg leading-8 text-foreground/70"
                >
                  We specialize in architectural design, construction services,
                  interior design, solar solutions and property management. With
                  a dedicated team of professionals, we ensure every project
                  meets the highest quality standards.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="mt-8 flex flex-wrap gap-3"
                >
                  {highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-background/80 px-4 py-2 text-sm font-medium text-foreground/80 shadow-sm"
                    >
                      {item}
                    </span>
                  ))}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="mt-10"
                >
                  <Link href="/contact">
                    <Button size="lg" className="group">
                      Work With Our Team
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <FloatingStat
                    icon={<Building2 className="h-6 w-6 text-primary" />}
                    value="2021"
                    label="Founded"
                  />
                  <FloatingStat
                    icon={<Compass className="h-6 w-6 text-primary" />}
                    value="5"
                    label="Core Service Areas"
                  />
                  <FloatingStat
                    icon={<Leaf className="h-6 w-6 text-primary" />}
                    value="100%"
                    label="Focus on Sustainability"
                  />
                  <FloatingStat
                    icon={<Users className="h-6 w-6 text-primary" />}
                    value="1"
                    label="Dedicated Professional Team"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="grid gap-8 lg:grid-cols-2">
              <Reveal delay={0}>
                <Card className="h-full overflow-hidden border-border/70 bg-card/80 shadow-lg">
                  <CardContent className="p-8 sm:p-10">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                      <Target className="h-7 w-7 text-primary" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight">
                      Our Mission
                    </h2>
                    <p className="mt-5 text-lg leading-8 text-foreground/75">
                      To deliver innovative, sustainable and high-quality
                      construction solutions that enhance people&apos;s
                      lifestyles and create long-lasting value.
                    </p>
                    <div className="mt-8 space-y-4">
                      <AnimatedBullet text="Delivering Excellence and Quality" />
                      <AnimatedBullet text="Building with Integrity and Trust" />
                    </div>
                  </CardContent>
                </Card>
              </Reveal>

              <Reveal delay={0.15}>
                <Card className="h-full overflow-hidden border-border/70 bg-card/80 shadow-lg">
                  <CardContent className="p-8 sm:p-10">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                      <Eye className="h-7 w-7 text-primary" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight">
                      Our Vision
                    </h2>
                    <p className="mt-5 text-lg leading-8 text-foreground/75">
                      To become one of the most trusted construction and
                      infrastructure development companies known for excellence,
                      reliability, and customer satisfaction.
                    </p>
                    <div className="mt-8 space-y-4">
                      <AnimatedBullet text="Innovation for a Better Future" />
                      <AnimatedBullet text="Leading with Sustainable Practices" />
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card py-20 sm:py-24">
          <div className="container mx-auto max-w-7xl px-4">
            <Reveal>
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
                  Our Core Values
                </p>
                <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  The principles that guide our work and define our character
                </h2>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
              {values.map((value, index) => (
                <ValueCard key={value.title} value={value} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <Reveal>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
                    Our Team
                  </p>
                  <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                    Experienced professionals working together to deliver
                    exceptional results
                  </h2>
                  <p className="mt-6 text-lg leading-8 text-foreground/75">
                    Our team consists of experienced architects, engineers,
                    designers and project managers who work together to deliver
                    exceptional results.
                  </p>
                  <p className="mt-4 text-lg leading-8 text-foreground/70">
                    Partner with a team that is as passionate about your project
                    as you are. Let&apos;s build something remarkable together.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <TeamFeature
                    title="Architects"
                    description="Turning ideas into practical, inspiring, and efficient built forms."
                  />
                  <TeamFeature
                    title="Engineers"
                    description="Ensuring structural reliability, safety, and precision in execution."
                  />
                  <TeamFeature
                    title="Designers"
                    description="Creating functional interiors and modern visual experiences."
                  />
                  <TeamFeature
                    title="Project Managers"
                    description="Coordinating every stage to keep quality, timelines, and client goals aligned."
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="bg-primary/5 py-20 sm:py-24">
          <div className="container mx-auto max-w-5xl px-4 text-center">
            <Reveal>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Let&apos;s Build Something Remarkable Together
              </h2>
              <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-foreground/75">
                Structure Buildify is ready to bring your ideas to life with
                quality craftsmanship, smart planning, and a commitment to
                sustainable construction.
              </p>
              <div className="mt-8">
                <Link href="/contact">
                  <Button size="lg" className="group">
                    Get in Touch
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </Reveal>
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

function AnimatedBullet({ text }: { text: string }) {
  return (
    <motion.div
      whileHover={{ x: 8 }}
      transition={{ type: "spring", stiffness: 280 }}
      className="flex items-center gap-3 rounded-xl border border-border/70 bg-background/70 px-4 py-3"
    >
      <CheckCircle2 className="h-5 w-5 shrink-0 text-green-500" />
      <span className="font-medium text-foreground/85">{text}</span>
    </motion.div>
  );
}

function FloatingStat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.25 }}
    >
      <Card className="border-border/70 bg-background/85 shadow-lg backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
            {icon}
          </div>
          <p className="text-3xl font-bold tracking-tight">{value}</p>
          <p className="mt-2 text-sm text-foreground/70">{label}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function ValueCard({
  value,
  index,
}: {
  value: { icon: React.ReactNode; title: string; description: string };
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -10 }}
    >
      <Card className="h-full border-border/70 bg-background/80 shadow-md transition-shadow hover:shadow-xl">
        <CardContent className="p-6">
          <motion.div
            whileHover={{ rotate: 8, scale: 1.06 }}
            transition={{ duration: 0.2 }}
            className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10"
          >
            {value.icon}
          </motion.div>
          <h3 className="text-xl font-semibold">{value.title}</h3>
          <p className="mt-3 text-sm leading-7 text-foreground/70">
            {value.description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function TeamFeature({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.25 }}>
      <Card className="h-full border-border/70 bg-card shadow-md">
        <CardContent className="p-6">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="mt-3 text-sm leading-7 text-foreground/70">
            {description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
