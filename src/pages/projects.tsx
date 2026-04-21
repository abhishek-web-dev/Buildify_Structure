"use client";
import Head from "next/head";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  Building2,
  Hammer,
  Home,
  Paintbrush,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const projectTypes = [
  {
    icon: <Home className="h-7 w-7 text-primary" />,
    title: "Residential Homes",
    description:
      "Comfort-focused homes designed and built with attention to lifestyle, space efficiency, and lasting value.",
  },
  {
    icon: <Building2 className="h-7 w-7 text-primary" />,
    title: "Commercial Buildings",
    description:
      "Professional commercial spaces planned for durability, functionality, and long-term business growth.",
  },
  {
    icon: <Paintbrush className="h-7 w-7 text-primary" />,
    title: "Interior Design Projects",
    description:
      "Refined interiors that combine practical layout planning with elegant finishes and personal style.",
  },
  {
    icon: <Hammer className="h-7 w-7 text-primary" />,
    title: "Renovation Projects",
    description:
      "Upgraded spaces transformed through thoughtful remodeling, improved usability, and modern detailing.",
  },
  {
    icon: <Sun className="h-7 w-7 text-primary" />,
    title: "Solar Installation",
    description:
      "Clean-energy projects that reduce electricity costs and add long-term efficiency to residential and commercial properties.",
  },
];

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=1974&auto=format&fit=crop",
    alt: "Modern architectural project exterior",
  },
  {
    src: "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=2127&auto=format&fit=crop",
    alt: "Elegant interior design project",
  },
  {
    src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2076&auto=format&fit=crop",
    alt: "Construction project site in progress",
  },
  {
    src: "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?q=80&w=2073&auto=format&fit=crop",
    alt: "Solar panel project on a rooftop",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <Head>
        <title>Projects - Structure Buildify</title>
        <meta
          name="description"
          content="Explore recent projects by Structure Buildify across residential homes, commercial buildings, interiors, renovations, and solar installations."
        />
      </Head>

      <div className="bg-background text-foreground overflow-hidden">
        <section className="relative min-h-[75vh] border-b border-border bg-card">
          <div className="absolute inset-0">
            <img
              src={galleryImages[0].src}
              alt={galleryImages[0].alt}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/55" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_35%)]" />
          </div>

          <div className="container relative z-10 mx-auto flex min-h-[75vh] max-w-7xl items-center px-4 py-20">
            <div className="grid w-full gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-sm font-semibold uppercase tracking-[0.32em] text-primary"
                >
                  Our Recent Projects
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="mt-4 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
                >
                  Project Showcase
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-6 max-w-3xl text-lg leading-8 text-foreground/80"
                >
                  We have successfully completed various residential and
                  commercial projects that showcase our expertise in design and
                  construction.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="mt-4 max-w-3xl text-lg leading-8 text-foreground/70"
                >
                  Each project reflects our commitment to quality, innovation,
                  and customer satisfaction. From concept development to final
                  execution, our work is guided by precision, creativity, and
                  dependable delivery.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="mt-10 flex flex-col gap-4 sm:flex-row"
                >
                  <Link href="/contact">
                    <Button size="lg" className="group w-full sm:w-auto">
                      Start Your Project
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                  <Link href="/services">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto">
                      Explore Services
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
                        Built with Purpose
                      </p>
                      <p className="mt-4 text-lg font-semibold leading-8">
                        Every project is shaped by thoughtful planning, quality
                        execution, and a clear focus on real client needs.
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
            <Reveal>
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
                  Project Types
                </p>
                <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  A diverse portfolio across design, construction, and energy
                </h2>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {projectTypes.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card py-20 sm:py-24">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <Reveal>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
                    Our Approach
                  </p>
                  <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                    Quality, innovation, and execution that clients can trust
                  </h2>
                  <p className="mt-6 text-lg leading-8 text-foreground/75">
                    Whether the project is residential, commercial, interior,
                    renovation-based, or solar-focused, our process is built
                    around careful coordination, strong craftsmanship, and clear
                    communication.
                  </p>
                  <p className="mt-4 text-lg leading-8 text-foreground/70">
                    We aim to create spaces and systems that are visually
                    impactful, practically efficient, and aligned with long-term
                    value for our clients.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.15}>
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
                    src="https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=2070&auto=format&fit=crop"
                    alt="Completed residential project interior"
                    className="mt-10 h-80 w-full rounded-3xl object-cover shadow-xl"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-primary/5 py-20 sm:py-24">
          <div className="absolute right-0 top-0 h-60 w-60 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-60 w-60 rounded-full bg-orange-500/10 blur-3xl" />

          <div className="container relative mx-auto max-w-5xl px-4 text-center">
            <Reveal>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to Build the Next Success Story?
              </h2>
              <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-foreground/75">
                Let&apos;s create a project that combines smart planning,
                quality execution, and a result you can be proud of for years
                to come.
              </p>
              <div className="mt-8">
                <Link href="/contact">
                  <Button size="lg" className="group">
                    Discuss Your Project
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

function ProjectCard({
  project,
  index,
}: {
  project: { icon: React.ReactNode; title: string; description: string };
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
            {project.icon}
          </div>
          <h3 className="text-xl font-semibold">{project.title}</h3>
          <p className="mt-3 text-sm leading-7 text-foreground/70">
            {project.description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
