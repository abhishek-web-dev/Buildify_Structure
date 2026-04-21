import Head from "next/head";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  FileText,
  LineChart,
  Settings2,
  ShieldCheck,
  Sun,
  Wrench,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const solarServices = [
  {
    icon: <Sun className="h-7 w-7 text-primary" />,
    title: "Rooftop Solar Panel Installation",
    description:
      "Complete rooftop solar installation solutions designed for homes and commercial properties.",
  },
  {
    icon: <FileText className="h-7 w-7 text-primary" />,
    title: "Solar Energy Consultation and Planning",
    description:
      "Our solar experts analyze energy requirements and provide customized solar systems suitable for each property.",
  },
  {
    icon: <LineChart className="h-7 w-7 text-primary" />,
    title: "Solar System Performance Analysis",
    description:
      "We evaluate performance and output to ensure your solar setup works efficiently and delivers long-term value.",
  },
  {
    icon: <ShieldCheck className="h-7 w-7 text-primary" />,
    title: "Government Subsidy Guidance",
    description:
      "We help clients understand available government support and guidance related to solar incentives and subsidy options.",
  },
  {
    icon: <Wrench className="h-7 w-7 text-primary" />,
    title: "Solar Maintenance and Inspection Services",
    description:
      "Ongoing inspection and maintenance support to keep your solar system running at peak performance.",
  },
];

const processSteps = [
  {
    title: "Energy Audit & Consultation",
    description:
      "We analyze your energy consumption to design a solar system that meets your specific needs and maximizes your savings.",
  },
  {
    title: "System Design & Engineering",
    description:
      "Our experts engineer a custom solar solution for your property, ensuring optimal performance and aesthetic integration.",
  },
  {
    title: "Professional Installation",
    description:
      "Our certified technicians handle the complete installation process safely and efficiently, with minimal disruption to your routine.",
  },
  {
    title: "Monitoring & Maintenance",
    description:
      "We provide ongoing support and monitoring to ensure your solar system operates at peak efficiency for years to come.",
  },
];

const benefits = [
  "Lower electricity costs",
  "Eco-friendly energy",
  "Government subsidy support",
  "Long-term energy savings",
];

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?q=80&w=2073&auto=format&fit=crop",
    alt: "Solar panels installed on a building rooftop",
  },
  {
    src: "/blog_03.jpg",
    alt: "Large rooftop solar panel system under sunlight",
  },
  {
    src: "/blog_04.jpg",
    alt: "Close-up of solar panel installation on a roof",
  },
  {
    src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop",
    alt: "Solar farm representing clean renewable energy",
  },
];

const SolarManagementPage = () => {
  return (
    <>
      <Head>
        <title>Solar Installation - Structure Buildify</title>
        <meta
          name="description"
          content="Explore solar installation services by Structure Buildify, including consultation, performance analysis, subsidy guidance, and maintenance."
        />
      </Head>

      <div className="bg-background text-foreground overflow-hidden">
        <section className="relative min-h-[82vh] border-b border-border bg-card">
          <div className="absolute inset-0">
            <img
              src={galleryImages[0].src}
              alt={galleryImages[0].alt}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/60" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_35%)]" />
            <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.14),transparent_55%)]" />
          </div>

          <div className="container relative z-10 mx-auto flex min-h-[82vh] max-w-7xl items-center px-4 py-20">
            <div className="grid w-full gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-sm font-semibold uppercase tracking-[0.32em] text-primary"
                >
                  Our Services
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="mt-4 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
                >
                  Solar Installation
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-6 max-w-3xl text-lg leading-8 text-foreground/80"
                >
                  As the demand for renewable energy grows, solar energy has
                  become an efficient and sustainable solution for homes and
                  businesses. Structure Buildify offers complete solar
                  installation services that help clients reduce electricity
                  bills and contribute to a greener environment.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="mt-4 max-w-3xl text-lg leading-8 text-foreground/70"
                >
                  Our solar experts analyze energy requirements and provide
                  customized solar systems suitable for each property. Switch to
                  clean energy and reduce electricity bills with our solar
                  installation services.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="mt-8 grid gap-3 sm:grid-cols-3"
                >
                  <HeroPoint
                    icon={<Zap className="h-5 w-5 text-primary" />}
                    text="Energy Independence"
                  />
                  <HeroPoint
                    icon={<BatteryCharging className="h-5 w-5 text-primary" />}
                    text="Cost Savings"
                  />
                  <HeroPoint
                    icon={<Sun className="h-5 w-5 text-primary" />}
                    text="Sustainable Future"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="mt-10 flex flex-col gap-4 sm:flex-row"
                >
                  <Link href="/contact">
                    <Button size="lg" className="group w-full sm:w-auto">
                      Get a Free Solar Quote
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                  <Link href="/projects">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto">
                      View Projects
                    </Button>
                  </Link>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="relative grid gap-4 sm:grid-cols-2"
              >
                <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-primary/15 blur-3xl" />
                <img
                  src={galleryImages[1].src}
                  alt={galleryImages[1].alt}
                  className="h-72 w-full rounded-[2rem] border border-white/10 object-cover shadow-2xl ring-1 ring-black/5 sm:h-full"
                />
                <div className="flex flex-col gap-4">
                  <img
                    src={galleryImages[2].src}
                    alt={galleryImages[2].alt}
                    className="h-44 w-full rounded-[2rem] border border-white/10 object-cover shadow-2xl ring-1 ring-black/5"
                  />
                  <Card className="border-border/70 bg-background/85 shadow-xl backdrop-blur-md">
                    <CardContent className="p-6">
                      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">
                        Solar Promise
                      </p>
                      <p className="mt-4 text-lg font-semibold leading-8">
                        Installing solar panels not only reduces electricity
                        costs but also increases the long-term value of your
                        property.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <Reveal>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
                    Description
                  </p>
                  <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                    Clean energy solutions designed for long-term savings
                  </h2>
                  <p className="mt-6 text-lg leading-8 text-foreground/75">
                    Our solar service combines technical planning, efficient
                    installation, and ongoing support so your property can
                    benefit from cleaner and more economical energy.
                  </p>

                  <div className="mt-8 space-y-4">
                    <FeatureBullet
                      icon={<Zap className="h-5 w-5 text-primary" />}
                      title="Energy Independence"
                      text="Generate your own power and reduce reliance on the grid."
                    />
                    <FeatureBullet
                      icon={<BatteryCharging className="h-5 w-5 text-primary" />}
                      title="Cost Savings"
                      text="Significantly lower your monthly electricity bills and benefit from government incentives."
                    />
                    <FeatureBullet
                      icon={<Sun className="h-5 w-5 text-primary" />}
                      title="Sustainable Future"
                      text="Contribute to a cleaner environment by using renewable energy."
                    />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="relative">
                  <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-primary/10 blur-3xl" />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <motion.img
                      whileHover={{ y: -8 }}
                      transition={{ duration: 0.25 }}
                      src={galleryImages[3].src}
                      alt={galleryImages[3].alt}
                      className="h-80 w-full rounded-[2rem] border border-border/60 object-cover shadow-xl"
                    />
                    <motion.img
                      whileHover={{ y: -8 }}
                      transition={{ duration: 0.25 }}
                      src="/blog_01.jpg"
                      alt="Residential property using rooftop solar panels"
                      className="mt-10 h-80 w-full rounded-[2rem] border border-border/60 object-cover shadow-xl"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card py-20 sm:py-24">
          <div className="container mx-auto max-w-7xl px-4">
            <Reveal>
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
                  Our Solar Services Include
                </p>
                <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  Solar solutions built for efficiency, savings, and reliability
                </h2>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {solarServices.map((service, index) => (
                <ServiceCard key={service.title} service={service} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
              <Reveal>
                <div className="rounded-[2rem] border border-border/70 bg-gradient-to-br from-primary/10 via-card to-card p-8 shadow-xl sm:p-10">
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
                    Our Solar Installation Process
                  </p>
                  <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                    A seamless journey from consultation to long-term performance
                  </h2>
                  <p className="mt-5 text-lg leading-8 text-foreground/75">
                    Every solar project is planned to match your property,
                    optimize energy output, and deliver dependable performance
                    with professional support over time.
                  </p>
                </div>
              </Reveal>

              <div className="space-y-4">
                {processSteps.map((step, index) => (
                  <ProcessStep
                    key={step.title}
                    title={step.title}
                    description={step.description}
                    index={index}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24 bg-card border-y border-border">
          <div className="container mx-auto max-w-7xl px-4">
            <Reveal>
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
                  Benefits
                </p>
                <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  Why solar is a smart long-term investment
                </h2>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {benefits.map((benefit, index) => (
                <BenefitCard key={benefit} benefit={benefit} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-primary/5 py-20 sm:py-24">
          <div className="absolute right-0 top-0 h-60 w-60 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-60 w-60 rounded-full bg-yellow-500/10 blur-3xl" />

          <div className="container relative mx-auto max-w-5xl px-4 text-center">
            <Reveal>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <Settings2 className="h-8 w-8 text-primary" />
              </div>
              <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to Switch to Solar?
              </h2>
              <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-foreground/75">
                Let&apos;s design a solar solution that lowers your electricity
                costs, supports clean energy use, and adds lasting value to your
                property.
              </p>
              <div className="mt-8">
                <Link href="/contact">
                  <Button size="lg" className="group">
                    Book a Solar Consultation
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
};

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

function HeroPoint({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border/70 bg-background/75 px-4 py-4 shadow-sm backdrop-blur-sm">
      {icon}
      <span className="font-medium text-foreground/85">{text}</span>
    </div>
  );
}

function FeatureBullet({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <motion.div
      whileHover={{ x: 8 }}
      transition={{ type: "spring", stiffness: 260 }}
      className="flex gap-4 rounded-2xl border border-border/70 bg-card p-5 shadow-sm"
    >
      <div className="mt-1">{icon}</div>
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-2 text-foreground/70">{text}</p>
      </div>
    </motion.div>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: { icon: React.ReactNode; title: string; description: string };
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
      whileHover={{ y: -10 }}
    >
      <Card className="h-full border-border/70 bg-background/90 shadow-md transition-shadow hover:shadow-xl">
        <CardContent className="p-6">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            {service.icon}
          </div>
          <h3 className="text-xl font-semibold">{service.title}</h3>
          <p className="mt-3 text-sm leading-7 text-foreground/70">
            {service.description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function ProcessStep({
  title,
  description,
  index,
}: {
  title: string;
  description: string;
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ x: 8 }}
      className="rounded-2xl border border-border/70 bg-card p-5 shadow-sm"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
          {index + 1}
        </div>
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="mt-2 text-foreground/70">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}

function BenefitCard({ benefit, index }: { benefit: string; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
    >
      <Card className="h-full border-border/70 bg-background/90 shadow-md transition-shadow hover:shadow-xl">
        <CardContent className="p-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
            <CheckCircle2 className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-lg font-semibold">{benefit}</h3>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default SolarManagementPage;
