import Head from "next/head";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  HardHat,
  Hammer,
  Home,
  ShieldCheck,
  TimerReset,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const constructionServices = [
  {
    icon: <Home className="h-7 w-7 text-primary" />,
    title: "Residential Construction",
    description:
      "Building high-quality, safe, and modern homes tailored to your lifestyle and needs.",
  },
  {
    icon: <Building2 className="h-7 w-7 text-primary" />,
    title: "Commercial Construction",
    description:
      "Developing efficient and durable commercial spaces designed to support business growth.",
  },
  {
    icon: <Wrench className="h-7 w-7 text-primary" />,
    title: "Renovation and Remodeling",
    description:
      "Transforming existing spaces with modern designs, improved functionality, and enhanced aesthetics.",
  },
  {
    icon: <ShieldCheck className="h-7 w-7 text-primary" />,
    title: "Foundation and Structural Work",
    description:
      "Ensuring strong and stable building foundations for long-lasting safety and durability.",
  },
  {
    icon: <ClipboardCheck className="h-7 w-7 text-primary" />,
    title: "Project Management",
    description:
      "Managing every stage of construction to ensure smooth execution, quality control, and timely completion.",
  },
];

const reasonsToChoose = [
  "High-Quality Materials",
  "Experienced Workforce",
  "Strict Safety Protocols",
  "On-Time & On-Budget Delivery",
];

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2076&auto=format&fit=crop",
    alt: "Large construction site with cranes and workers",
  },
  {
    src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop",
    alt: "Construction team working on a building structure",
  },
  {
    src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop",
    alt: "Construction professionals reviewing building progress",
  },
  {
    src: "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?q=80&w=2070&auto=format&fit=crop",
    alt: "Concrete structural framework under development",
  },
];

const StructuralConstructionPage = () => {
  return (
    <>
      <Head>
        <title>Structural Construction - Structure Buildify</title>
        <meta
          name="description"
          content="Reliable structural construction services by Structure Buildify for residential, commercial, and infrastructure projects with quality, safety, and durability."
        />
      </Head>

      <div className="bg-background text-foreground overflow-hidden">
        <section className="relative min-h-[78vh] border-b border-border bg-card">
          <div className="absolute inset-0">
            <img
              src={galleryImages[0].src}
              alt={galleryImages[0].alt}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/60" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.14),transparent_35%)]" />
          </div>

          <div className="container relative z-10 mx-auto flex min-h-[78vh] max-w-7xl items-center px-4 py-20">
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
                  Structural Construction
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-6 max-w-3xl text-lg leading-8 text-foreground/80"
                >
                  Structure Buildify provides reliable construction services for
                  residential, commercial, and infrastructure projects. We
                  follow modern construction techniques and maintain strict
                  quality standards to ensure durability and safety.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="mt-4 max-w-3xl text-lg leading-8 text-foreground/70"
                >
                  From foundation work to final finishing, our team manages
                  every stage of construction with professionalism and
                  transparency. Our construction process ensures the use of
                  high-quality materials, skilled workmanship, and efficient
                  project management.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="mt-8 grid gap-3 sm:grid-cols-3"
                >
                  <HeroPoint
                    icon={<Hammer className="h-5 w-5 text-primary" />}
                    text="Quality Craftsmanship"
                  />
                  <HeroPoint
                    icon={<HardHat className="h-5 w-5 text-primary" />}
                    text="Safety First"
                  />
                  <HeroPoint
                    icon={<Building2 className="h-5 w-5 text-primary" />}
                    text="Lasting Durability"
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
                      Get a Construction Quote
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
                className="grid gap-4 sm:grid-cols-2"
              >
                <img
                  src={galleryImages[1].src}
                  alt={galleryImages[1].alt}
                  className="h-72 w-full rounded-3xl object-cover shadow-2xl sm:h-full"
                />
                <div className="flex flex-col gap-4">
                  <img
                    src={galleryImages[2].src}
                    alt={galleryImages[2].alt}
                    className="h-44 w-full rounded-3xl object-cover shadow-2xl"
                  />
                  <Card className="border-border/70 bg-background/85 shadow-xl backdrop-blur-sm">
                    <CardContent className="p-6">
                      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">
                        Construction Promise
                      </p>
                      <p className="mt-4 text-lg font-semibold leading-8">
                        We execute every detail with care, keep safety at the
                        center of every site, and build structures designed to
                        stand strong for years to come.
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
                    Construction managed with strength, skill, and transparency
                  </h2>
                  <p className="mt-6 text-lg leading-8 text-foreground/75">
                    We deliver construction solutions that combine dependable
                    execution, smart coordination, and high standards at every
                    stage of the build.
                  </p>

                  <div className="mt-8 space-y-4">
                    <FeatureBullet
                      icon={<Hammer className="h-5 w-5 text-primary" />}
                      title="Quality Craftsmanship"
                      text="Executing every detail with precision and care for a superior finish."
                    />
                    <FeatureBullet
                      icon={<HardHat className="h-5 w-5 text-primary" />}
                      title="Safety First"
                      text="Implementing strict safety protocols to ensure a secure construction environment."
                    />
                    <FeatureBullet
                      icon={<Building2 className="h-5 w-5 text-primary" />}
                      title="Lasting Durability"
                      text="Using the best materials to build structures that withstand the test of time."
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
                      className="h-80 w-full rounded-3xl object-cover shadow-xl"
                    />
                    <motion.img
                      whileHover={{ y: -8 }}
                      transition={{ duration: 0.25 }}
                      src="https://images.unsplash.com/photo-1590725175071-eb8df56b7a4d?q=80&w=2070&auto=format&fit=crop"
                      alt="Worker inspecting concrete construction quality"
                      className="mt-10 h-80 w-full rounded-3xl object-cover shadow-xl"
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
                  Services Include
                </p>
                <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  Construction services built around performance and durability
                </h2>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {constructionServices.map((service, index) => (
                <ServiceCard key={service.title} service={service} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <Reveal>
                <div className="rounded-[2rem] border border-border/70 bg-gradient-to-br from-primary/10 via-card to-card p-8 shadow-xl sm:p-10">
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
                    Why Choose Our Construction Services?
                  </p>
                  <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                    The foundations of our construction approach
                  </h2>
                  <p className="mt-5 text-lg leading-8 text-foreground/75">
                    We focus on material quality, site safety, execution
                    discipline, and dependable delivery so every project moves
                    forward with confidence.
                  </p>
                </div>
              </Reveal>

              <div className="space-y-4">
                {reasonsToChoose.map((reason, index) => (
                  <ReasonCard key={reason} reason={reason} index={index} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-primary/5 py-20 sm:py-24">
          <div className="absolute right-0 top-0 h-60 w-60 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-60 w-60 rounded-full bg-orange-500/10 blur-3xl" />

          <div className="container relative mx-auto max-w-5xl px-4 text-center">
            <Reveal>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <HardHat className="h-8 w-8 text-primary" />
              </div>
              <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to Build with Confidence?
              </h2>
              <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-foreground/75">
                Whether you are planning a home, commercial facility, or
                structural upgrade, our team is ready to deliver safe,
                high-quality construction with clear communication at every
                stage.
              </p>
              <div className="mt-8">
                <Link href="/contact">
                  <Button size="lg" className="group">
                    Start Your Construction Project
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

function ReasonCard({ reason, index }: { reason: string; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const icons = [
    <Building2 key="materials" className="h-5 w-5 text-primary" />,
    <HardHat key="workforce" className="h-5 w-5 text-primary" />,
    <ShieldCheck key="safety" className="h-5 w-5 text-primary" />,
    <TimerReset key="delivery" className="h-5 w-5 text-primary" />,
  ];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ x: 8 }}
      className="flex items-start gap-4 rounded-2xl border border-border/70 bg-card p-5 shadow-sm"
    >
      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
        {icons[index] ?? <CheckCircle2 className="h-5 w-5 text-primary" />}
      </div>
      <div>
        <h3 className="text-lg font-semibold">{reason}</h3>
        <div className="mt-2 flex items-center gap-2 text-foreground/65">
          <CheckCircle2 className="h-4 w-4 text-green-500" />
          <span>Built into our planning and execution process</span>
        </div>
      </div>
    </motion.div>
  );
}

export default StructuralConstructionPage;
