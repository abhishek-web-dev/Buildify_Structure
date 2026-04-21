import Head from "next/head";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  BadgeDollarSign,
  CheckCircle2,
  FileText,
  FileWarning,
  BriefcaseBusiness,
  Shield,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const managementServices = [
  {
    icon: <UserCheck className="h-7 w-7 text-primary" />,
    title: "Tenant Screening & Leasing",
    description:
      "We conduct thorough background checks to find reliable tenants and manage all leasing paperwork seamlessly.",
  },
  {
    icon: <Wallet className="h-7 w-7 text-primary" />,
    title: "Rent Collection & Financial Reporting",
    description:
      "Timely rent collection and detailed financial statements to keep you informed about your investment's performance.",
  },
  {
    icon: <BriefcaseBusiness className="h-7 w-7 text-primary" />,
    title: "Regular Maintenance & Repairs",
    description:
      "Proactive maintenance and prompt handling of repair requests to keep your property in top condition and tenants happy.",
  },
  {
    icon: <FileWarning className="h-7 w-7 text-primary" />,
    title: "Legal Compliance & Eviction Handling",
    description:
      "We ensure your property complies with all regulations and manage the difficult process of evictions professionally if necessary.",
  },
];

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073&auto=format&fit=crop",
    alt: "Modern residential property exterior",
  },
  {
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    alt: "Well-maintained apartment building exterior",
  },
  {
    src: "https://images.unsplash.com/photo-1579831934543-b26b3c375e88?q=80&w=1974&auto=format&fit=crop",
    alt: "Property handover and tenant welcome moment",
  },
  {
    src: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=2069&auto=format&fit=crop",
    alt: "Managed residential building with clean architecture",
  },
];

const PropertyManagementPage = () => {
  return (
    <>
      <Head>
        <title>Property Management - Structure Buildify</title>
        <meta
          name="description"
          content="Explore property management services by Structure Buildify, including tenant screening, leasing, rent collection, maintenance, repairs, legal compliance, and investment-focused oversight."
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
                  Property Management
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-6 max-w-3xl text-lg leading-8 text-foreground/80"
                >
                  Managing property requires time, effort, and technical
                  knowledge. Our property management services help property
                  owners maintain their assets efficiently and maximize their
                  value.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="mt-4 max-w-3xl text-lg leading-8 text-foreground/70"
                >
                  We ensure that properties remain well-maintained, secure, and
                  properly managed. We help property owners maintain and manage
                  their assets efficiently.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="mt-8 grid gap-3 sm:grid-cols-3"
                >
                  <HeroPoint
                    icon={<Users className="h-5 w-5 text-primary" />}
                    text="Tenant Satisfaction"
                  />
                  <HeroPoint
                    icon={<Shield className="h-5 w-5 text-primary" />}
                    text="Asset Protection"
                  />
                  <HeroPoint
                    icon={<BadgeDollarSign className="h-5 w-5 text-primary" />}
                    text="Maximized Returns"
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
                      Request Management Info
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
                        Management Promise
                      </p>
                      <p className="mt-4 text-lg font-semibold leading-8">
                        We help property owners maintain their assets
                        efficiently, reduce operational stress, and strengthen
                        long-term property value.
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
                    Stress-free property ownership backed by professional oversight
                  </h2>
                  <p className="mt-6 text-lg leading-8 text-foreground/75">
                    Our management approach focuses on tenant experience,
                    property upkeep, and investment performance so owners can
                    stay confident while their assets are professionally managed.
                  </p>

                  <div className="mt-8 space-y-4">
                    <FeatureBullet
                      icon={<Users className="h-5 w-5 text-primary" />}
                      title="Tenant Satisfaction"
                      text="Keeping tenants happy to ensure stable, long-term occupancy."
                    />
                    <FeatureBullet
                      icon={<Shield className="h-5 w-5 text-primary" />}
                      title="Asset Protection"
                      text="Proactive maintenance to preserve and enhance your property's value."
                    />
                    <FeatureBullet
                      icon={<BadgeDollarSign className="h-5 w-5 text-primary" />}
                      title="Maximized Returns"
                      text="Efficient operations and strategic oversight to boost your profitability."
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
                      src="https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=2069&auto=format&fit=crop"
                      alt="Managed commercial property exterior"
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
                  Our Management Services
                </p>
                <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  A comprehensive suite of services for stress-free property ownership
                </h2>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-2">
              {managementServices.map((service, index) => (
                <ServiceCard key={service.title} service={service} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-primary/5 py-20 sm:py-24">
          <div className="absolute right-0 top-0 h-60 w-60 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-60 w-60 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="container relative mx-auto max-w-5xl px-4 text-center">
            <Reveal>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
                Simplify Your Property Ownership
              </h2>
              <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-foreground/75">
                Let us handle the daily details while you focus on your goals.
                Our team is ready to support better maintenance, stronger tenant
                management, and smarter property oversight.
              </p>
              <div className="mt-8">
                <Link href="/contact">
                  <Button size="lg" className="group">
                    Get a Property Management Proposal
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

export default PropertyManagementPage;
