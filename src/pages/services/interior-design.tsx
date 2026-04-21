import Head from "next/head";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  BedDouble,
  CheckCircle2,
  Lightbulb,
  Palette,
  Sofa,
  Sparkles,
  UtensilsCrossed,
  BriefcaseBusiness,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const interiorServices = [
  {
    icon: <Sofa className="h-7 w-7 text-primary" />,
    title: "Living Room Design",
    description:
      "Creating stylish and comfortable living spaces that reflect your personality and enhance everyday living.",
  },
  {
    icon: <UtensilsCrossed className="h-7 w-7 text-primary" />,
    title: "Kitchen Design",
    description:
      "Designing modern and functional kitchens that maximize space, efficiency, and convenience.",
  },
  {
    icon: <BedDouble className="h-7 w-7 text-primary" />,
    title: "Bedroom Interiors",
    description:
      "Crafting relaxing and elegant bedroom interiors that promote comfort and peaceful living.",
  },
  {
    icon: <BriefcaseBusiness className="h-7 w-7 text-primary" />,
    title: "Office Interiors",
    description:
      "Designing professional and productive office spaces that support efficiency and creativity.",
  },
  {
    icon: <Lightbulb className="h-7 w-7 text-primary" />,
    title: "Lighting and Furniture Planning",
    description:
      "Carefully planning lighting and furniture placement to improve functionality, comfort, and visual appeal.",
  },
];

const approachSteps = [
  "A collaborative process to bring your dream space to life",
  "Personalized Style Consultation",
  "Space Planning & Layout Optimization",
  "Material & Furniture Selection",
  "Full Project Management",
];

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?q=80&w=2080&auto=format&fit=crop",
    alt: "Warm and elegant modern interior space",
  },
  {
    src: "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=2127&auto=format&fit=crop",
    alt: "Modern living room interior with designer finishes",
  },
  {
    src: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=2070&auto=format&fit=crop",
    alt: "Refined bedroom interior with warm lighting",
  },
  {
    src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=2074&auto=format&fit=crop",
    alt: "Functional modern kitchen interior design",
  },
];

const InteriorDesignPage = () => {
  return (
    <>
      <Head>
        <title>Interior Design - Structure Buildify</title>
        <meta
          name="description"
          content="Explore interior design services by Structure Buildify, including living room, kitchen, bedroom, office, and lighting and furniture planning."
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
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_35%)]" />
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
                  Interior Design
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-6 max-w-3xl text-lg leading-8 text-foreground/80"
                >
                  Our interior design team creates functional and elegant spaces
                  that match your personality and needs.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="mt-4 max-w-3xl text-lg leading-8 text-foreground/70"
                >
                  Interior design plays an important role in transforming a
                  building into a comfortable and stylish living or working
                  space. Our interior design experts create personalized
                  designs that match the lifestyle, taste, and functional needs
                  of our clients. We combine aesthetics, space planning,
                  lighting, furniture, and color schemes to create interiors
                  that are elegant and practical.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="mt-8 grid gap-3 sm:grid-cols-3"
                >
                  <HeroPoint
                    icon={<Palette className="h-5 w-5 text-primary" />}
                    text="Tailored to Your Taste"
                  />
                  <HeroPoint
                    icon={<Sparkles className="h-5 w-5 text-primary" />}
                    text="Functional Elegance"
                  />
                  <HeroPoint
                    icon={<Lightbulb className="h-5 w-5 text-primary" />}
                    text="Attention to Detail"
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
                      Start Your Design Project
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
                        We design interiors that feel personal, balanced, and
                        practical, with every element planned to improve comfort
                        and visual appeal.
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
                    Spaces designed for beauty, comfort, and everyday living
                  </h2>
                  <p className="mt-6 text-lg leading-8 text-foreground/75">
                    Our interior design process blends style, utility, and
                    careful planning to create interiors that feel polished,
                    personal, and easy to live in.
                  </p>

                  <div className="mt-8 space-y-4">
                    <FeatureBullet
                      icon={<Palette className="h-5 w-5 text-primary" />}
                      title="Tailored to Your Taste"
                      text="Crafting designs that reflect your personal style and preferences."
                    />
                    <FeatureBullet
                      icon={<Sparkles className="h-5 w-5 text-primary" />}
                      title="Functional Elegance"
                      text="Blending sophisticated design with everyday usability."
                    />
                    <FeatureBullet
                      icon={<Lightbulb className="h-5 w-5 text-primary" />}
                      title="Attention to Detail"
                      text="Meticulously planning every element, from lighting to finishes."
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
                      src={galleryImages[3].src}
                      alt={galleryImages[3].alt}
                      className="h-80 w-full rounded-3xl object-cover shadow-xl"
                    />
                    <motion.img
                      whileHover={{ y: -8 }}
                      transition={{ duration: 0.25 }}
                      src="/design.jpg"
                      alt="Designer office interior with modern furniture"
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
                  Interior solutions designed around the way you live and work
                </h2>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {interiorServices.map((service, index) => (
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
                    Our Interior Design Approach
                  </p>
                  <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                    A collaborative process to bring your dream space to life
                  </h2>
                  <p className="mt-5 text-lg leading-8 text-foreground/75">
                    We work closely with you through each design stage so the
                    final interior feels cohesive, practical, and true to your
                    lifestyle.
                  </p>
                </div>
              </Reveal>

              <div className="space-y-4">
                {approachSteps.map((step, index) => (
                  <ApproachStep key={step} step={step} index={index} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-primary/5 py-20 sm:py-24">
          <div className="absolute right-0 top-0 h-60 w-60 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-60 w-60 rounded-full bg-pink-500/10 blur-3xl" />

          <div className="container relative mx-auto max-w-5xl px-4 text-center">
            <Reveal>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <Sofa className="h-8 w-8 text-primary" />
              </div>
              <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to Reimagine Your Space?
              </h2>
              <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-foreground/75">
                Let&apos;s create an interior that feels refined, functional,
                and completely aligned with your style, comfort, and everyday
                needs.
              </p>
              <div className="mt-8">
                <Link href="/contact">
                  <Button size="lg" className="group">
                    Book an Interior Design Consultation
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

function ApproachStep({ step, index }: { step: string; index: number }) {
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
          <span>Designed with style, flow, and functionality in mind</span>
        </div>
      </div>
    </motion.div>
  );
}

export default InteriorDesignPage;
