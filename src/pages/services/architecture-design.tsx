import Head from "next/head";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  DraftingCompass,
  Home,
  Layers3,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Store,
  Trees,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const designServices = [
  {
    icon: <Home className="h-7 w-7 text-primary" />,
    title: "Residential Design",
    description:
      "Our architects focus on smart space utilization, proper ventilation, natural lighting, and modern layouts to create comfortable and functional homes.",
  },
  {
    icon: <Store className="h-7 w-7 text-primary" />,
    title: "Commercial Building Design",
    description:
      "Whether it is an office building, showroom, or retail space, we ensure optimized space planning and professional architectural designs.",
  },
  {
    icon: <Layers3 className="h-7 w-7 text-primary" />,
    title: "2D Floor Plans & Layout Development",
    description:
      "We provide detailed 2D drawings that clearly show the layout of rooms, walls, doors, windows, and structural elements. These plans help clients visualize their project before construction begins.",
  },
  {
    icon: <Sparkles className="h-7 w-7 text-primary" />,
    title: "3D Design Visualization",
    description:
      "Our 3D elevation designs allow clients to see how the building will look after completion. This realistic visualization helps in making design improvements before construction starts.",
  },
  {
    icon: <ShieldCheck className="h-7 w-7 text-primary" />,
    title: "Structural Planning",
    description:
      "Our structural engineers ensure that every building is safe, durable, and capable of handling environmental loads such as wind, earthquakes, and heavy usage.",
  },
];

const processSteps = [
  "Conceptual Design & Feasibility",
  "Detailed Blueprints & 3D Modeling",
  "Regulatory Approvals & Compliance",
  "Sustainable & Green Building Practices",
];

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2131&auto=format&fit=crop",
    alt: "Architectural planning table with drawings and scale tools",
  },
  {
    src: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=1974&auto=format&fit=crop",
    alt: "Modern building exterior with clean architectural lines",
  },
  {
    src: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=2070&auto=format&fit=crop",
    alt: "Bright and well-designed residential interior space",
  },
];

const ArchitectureDesignPage = () => {
  return (
    <>
      <Head>
        <title>Architecture Design - Structure Buildify</title>
        <meta
          name="description"
          content="Explore architecture design services by Structure Buildify, including residential design, commercial design, 2D plans, 3D visualization, and structural planning."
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
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_35%)]" />
          </div>

          <div className="container relative z-10 mx-auto flex min-h-[78vh] max-w-7xl items-center px-4 py-20">
            <div className="grid w-full gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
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
                  Architecture Design
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-6 max-w-3xl text-lg leading-8 text-foreground/80"
                >
                  Our architectural design services focus on creating smart,
                  efficient and aesthetically pleasing structures. From concept
                  development to detailed planning, we ensure every design
                  reflects your vision and lifestyle.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="mt-4 max-w-3xl text-lg leading-8 text-foreground/70"
                >
                  We carefully analyze factors such as space utilization,
                  natural lighting, ventilation, safety standards, and client
                  preferences before creating a design.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="mt-8 grid gap-3 sm:grid-cols-3"
                >
                  <HeroPoint
                    icon={<Lightbulb className="h-5 w-5 text-primary" />}
                    text="Visionary Concepts"
                  />
                  <HeroPoint
                    icon={<DraftingCompass className="h-5 w-5 text-primary" />}
                    text="Precision Blueprints"
                  />
                  <HeroPoint
                    icon={<Building2 className="h-5 w-5 text-primary" />}
                    text="Functional Spaces"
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
                      Get a Design Consultation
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
                        Design Promise
                      </p>
                      <p className="mt-4 text-lg font-semibold leading-8">
                        We transform your ideas into inspiring and viable
                        architectural plans that balance beauty, comfort, and
                        long-term functionality.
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
                    Smart design decisions at every stage
                  </h2>
                  <p className="mt-6 text-lg leading-8 text-foreground/75">
                    Our approach combines creativity with technical precision to
                    produce designs that are practical, elegant, and ready for
                    execution.
                  </p>

                  <div className="mt-8 space-y-4">
                    <FeatureBullet
                      icon={<Lightbulb className="h-5 w-5 text-primary" />}
                      title="Visionary Concepts"
                      text="Transforming your ideas into inspiring and viable architectural plans."
                    />
                    <FeatureBullet
                      icon={<DraftingCompass className="h-5 w-5 text-primary" />}
                      title="Precision Blueprints"
                      text="Developing detailed drawings that guide a flawless construction process."
                    />
                    <FeatureBullet
                      icon={<Building2 className="h-5 w-5 text-primary" />}
                      title="Functional Spaces"
                      text="Designing environments that enhance usability and comfort for occupants."
                    />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="relative">
                  <div className="absolute -left-6 -top-6 h-32 w-32 rounded-full bg-primary/10 blur-3xl" />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <motion.img
                      whileHover={{ y: -8 }}
                      transition={{ duration: 0.25 }}
                      src="https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=2069&auto=format&fit=crop"
                      alt="Architect reviewing building plans"
                      className="h-80 w-full rounded-3xl object-cover shadow-xl"
                    />
                    <motion.img
                      whileHover={{ y: -8 }}
                      transition={{ duration: 0.25 }}
                      src="https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?q=80&w=2070&auto=format&fit=crop"
                      alt="Modern building facade design"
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
                  Architecture solutions tailored to the way you live and work
                </h2>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {designServices.map((service, index) => (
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
                    Our Architectural Process
                  </p>
                  <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                    A systematic approach to ensure quality and precision
                  </h2>
                  <p className="mt-5 text-lg leading-8 text-foreground/75">
                    Every project moves through a clear process so design
                    quality, compliance, and execution readiness are maintained
                    from day one.
                  </p>
                </div>
              </Reveal>

              <div className="space-y-4">
                {processSteps.map((step, index) => (
                  <ProcessStep key={step} step={step} index={index} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-primary/5 py-20 sm:py-24">
          <div className="absolute right-0 top-0 h-60 w-60 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-60 w-60 rounded-full bg-green-500/10 blur-3xl" />

          <div className="container relative mx-auto max-w-5xl px-4 text-center">
            <Reveal>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <Trees className="h-8 w-8 text-primary" />
              </div>
              <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to Bring Your Architectural Vision to Life?
              </h2>
              <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-foreground/75">
                From residential homes to commercial spaces, we design with
                clarity, creativity, and structural confidence. Let&apos;s plan
                a space that truly reflects your vision and lifestyle.
              </p>
              <div className="mt-8">
                <Link href="/contact">
                  <Button size="lg" className="group">
                    Start Your Project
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

function ProcessStep({ step, index }: { step: string; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ x: 8 }}
      className="flex items-start gap-4 rounded-2xl border border-border/70 bg-card p-5 shadow-sm"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
        {index + 1}
      </div>
      <div>
        <h3 className="text-lg font-semibold">{step}</h3>
        <div className="mt-2 flex items-center gap-2 text-foreground/65">
          <CheckCircle2 className="h-4 w-4 text-green-500" />
          <span>Planned for clarity, compliance, and precision</span>
        </div>
      </div>
    </motion.div>
  );
}

export default ArchitectureDesignPage;
