"use client";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building,
  CheckCircle2,
  Hammer,
  Home,
  ShieldCheck,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function HomePage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const services = [
    {
      icon: <Building className="h-8 w-8 text-primary" />,
      title: "Architecture Design",
      description:
        "We design innovative and practical architectural plans that blend creativity with functionality.",
      href: "/services/architecture-design",
    },
    {
      icon: <Hammer className="h-8 w-8 text-primary" />,
      title: "Construction & Structural Development",
      description:
        "Our experienced engineers and builders ensure strong, durable and high-quality construction for residential and commercial projects.",
      href: "/services/structural-construction",
    },
    {
      icon: <Home className="h-8 w-8 text-primary" />,
      title: "Interior Design",
      description:
        "We create stylish and comfortable interiors tailored to your lifestyle and preferences.",
      href: "/services/interior-design",
    },
    {
      icon: <Sun className="h-8 w-8 text-primary" />,
      title: "Solar Energy Solutions",
      description:
        "Reduce electricity costs and contribute to a greener future with our efficient solar installation services.",
      href: "/services/solar-management",
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: "Property Management",
      description:
        "We help property owners manage, maintain, and enhance the value of their real estate investments.",
      href: "/services/property-management",
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: "Sewa Mitra Services",
      description:
        "In partnership with Sewa Mitra, we offer 275+ additional home and business services.",
      href: "/contact",
    },
  ];

  const advantages = [
    "Experienced Engineers & Designers",
    "End-to-End Project Management",
    "Modern Technology & Sustainable Solutions",
    "Transparent Pricing",
    "High Quality Materials",
    "On-Time Project Delivery",
  ];

  const processSteps = [
    {
      title: "Consultation",
      description:
        "We understand your requirements, vision and budget.",
    },
    {
      title: "Planning & Design",
      description:
        "Our architects create detailed designs and layouts.",
    },
    {
      title: "Construction & Development",
      description:
        "Our team executes the project with precision and quality.",
    },
    {
      title: "Delivery & Support",
      description:
        "We deliver your project on time and provide continuous support.",
    },
  ];

  const stats = [
    { value: 500, label: "Projects Completed", suffix: "+" },
    { value: 4, label: "Years Experience", suffix: "+" },
    { value: 98, label: "Customer Satisfaction", suffix: "%" },
    { value: 100, label: "Safety Record", suffix: "%" },
  ];

  return (
    <div className="overflow-hidden bg-background text-foreground">
      <section
        ref={heroRef}
        className="relative flex min-h-screen items-center overflow-hidden border-b border-border bg-card"
      >
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop"
            alt="Solar and infrastructure background"
            className="h-full w-full scale-110 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-background/70 via-background/60 to-background/50" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute right-20 top-20 h-72 w-72 rounded-full bg-primary blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="absolute bottom-20 left-20 h-96 w-96 rounded-full bg-blue-500 blur-3xl"
        />

        <motion.div
          style={{ opacity }}
          className="relative z-10 container mx-auto max-w-7xl px-4 py-24 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h1
              className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-7xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Building Your Vision,
              <br />
              <span className="text-primary">One Structure at a Time.</span>
            </motion.h1>
          </motion.div>

          <motion.p
            className="mx-auto mt-6 max-w-3xl text-lg text-foreground/80 sm:text-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Structure Buildify is a leading real estate service provider,
            delivering excellence in architecture, construction, and management
            with unwavering commitment.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <Link href="/contact">
              <Button size="lg" className="group w-full sm:w-auto">
                Get Free Consultation
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/services">
              <Button
                size="lg"
                variant="outline"
                className="w-full border-foreground/20 bg-background/10 backdrop-blur-sm sm:w-auto"
              >
                Explore Our Services
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container mx-auto max-w-5xl px-4 text-center">
          <FadeInSection>
            <p className="text-lg leading-8 text-foreground/80 sm:text-xl">
              We design, build and transform spaces with innovation, quality
              craftsmanship and sustainable solutions. Structure Buildify is a
              leading real estate service provider, delivering excellence in
              architecture, construction, and management with unwavering
              commitment.
            </p>
            <p className="mx-auto mt-5 max-w-4xl text-base leading-8 text-foreground/75 sm:text-lg">
              From architectural planning to interior design and solar energy
              solutions, Structure Buildify provides end-to-end construction and
              property services. Our mission is to turn your ideas into strong,
              beautiful and functional structures that last for generations.
            </p>
          </FadeInSection>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <FadeInSection>
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
                  About Us
                </p>
                <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  Trusted construction and design expertise from concept to completion
                </h2>
              </div>
              <div className="space-y-4 text-lg leading-8 text-foreground/75">
                <p>
                  Structure Buildify is a trusted construction and design
                  company dedicated to creating high-quality residential and
                  commercial spaces.
                </p>
                <p>
                  Our team combines technical expertise, creative design, and
                  modern technology to deliver projects that meet the highest
                  standards of safety, efficiency and aesthetics.
                </p>
                <p>
                  Whether you are planning to build a new home, renovate an
                  existing property, design interiors or install solar energy
                  solutions, we provide complete support from concept to
                  completion.
                </p>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <FadeInSection>
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Our Core Services
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/70">
                A complete suite of services to bring your real estate projects to life.
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card py-20 sm:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <FadeInSection>
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
                  Why Choose Us
                </p>
                <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  Built on trust, quality, and dependable execution
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {advantages.map((item, index) => (
                  <AdvantageItem key={item} item={item} index={index} />
                ))}
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <FadeInSection>
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Our Process
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/70">
                A clear and collaborative path from first idea to final delivery.
              </p>
            </div>
          </FadeInSection>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step, index) => (
              <ProcessCard key={step.title} step={step} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card py-20 sm:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <CounterStat key={stat.label} stat={stat} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <FadeInSection>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Start Your Dream Project Today
            </h2>
            <p className="mt-4 text-lg text-foreground/70">
              Let our experts help you design and build your perfect space.
              Let&apos;s discuss how Structure Buildify can turn your ideas into
              reality. Our team is ready to provide expert guidance and a
              detailed plan for your success.
            </p>
            <div className="mt-8">
              <Link href="/contact">
                <Button size="lg" className="group">
                  Request Free Quote Today
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
}

function FadeInSection({ children }: { children: React.ReactNode }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.div>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: {
    icon: React.ReactNode;
    title: string;
    description: string;
    href: string;
  };
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={service.href} className="group block h-full">
        <Card className="h-full transition-all duration-300 hover:scale-[1.03] hover:border-primary/80 hover:shadow-xl">
          <CardHeader className="flex flex-row items-center gap-4 pb-4">
            <motion.div
              whileHover={{ rotate: 360, scale: 1.15 }}
              transition={{ duration: 0.5 }}
            >
              {service.icon}
            </motion.div>
            <CardTitle className="text-xl">{service.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/70">{service.description}</p>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

function AdvantageItem({ item, index }: { item: string; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      whileHover={{ x: 6 }}
      className="flex items-start gap-3 rounded-2xl border border-border/70 bg-background/80 px-5 py-4"
    >
      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
      <span className="font-medium text-foreground/80">{item}</span>
    </motion.div>
  );
}

function ProcessCard({
  step,
  index,
}: {
  step: { title: string; description: string };
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
    >
      <Card className="h-full border-border/70 bg-card shadow-sm">
        <CardContent className="p-6">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
            {index + 1}
          </div>
          <h3 className="text-xl font-semibold">{step.title}</h3>
          <p className="mt-3 text-sm leading-7 text-foreground/70">
            {step.description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function CounterStat({
  stat,
  index,
}: {
  stat: { value: number; label: string; suffix: string };
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = stat.value;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, stat.value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center"
    >
      <p className="text-4xl font-bold text-primary sm:text-5xl">
        {count}
        {stat.suffix}
      </p>
      <p className="mt-2 text-base font-medium text-foreground/70">
        {stat.label}
      </p>
    </motion.div>
  );
}
