
"use client";
import Head from "next/head";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building, Hammer, Home, Sun, ShieldCheck } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ServicesPage = () => {
  const services = [
    {
      icon: <Sun className="w-10 h-10 text-primary" />,
      title: "Solar Installation",
      description: "Embrace a sustainable future with our expert solar solutions. We design and install efficient solar power systems for residential and commercial properties, reducing costs and environmental impact.",
      href: "/services/solar-management",
    },
    {
      icon: <Building className="w-10 h-10 text-primary" />,
      title: "Architecture Design",
      description: "We provide innovative and sustainable architectural designs, turning your vision into a blueprint for success. Our team focuses on creating spaces that are both beautiful and functional.",
      href: "/services/architecture-design",
    },
    {
      icon: <Hammer className="w-10 h-10 text-primary" />,
      title: "Structural Construction",
      description: "Our core expertise lies in robust and reliable construction. We use high-quality materials and proven methods to build structures that last for generations, ensuring safety and durability.",
      href: "/services/structural-construction",
    },
    {
      icon: <Home className="w-10 h-10 text-primary" />,
      title: "Interior Design",
      description: "We transform interiors into personalized, elegant, and functional spaces. From concept to furnishing, we manage every detail to reflect your style and meet your needs.",
      href: "/services/interior-design",
    },
    {
      icon: <ShieldCheck className="w-10 h-10 text-primary" />,
      title: "Property Management",
      description: "Protect your investment with our comprehensive property management services. We handle maintenance, tenant relations, and financial oversight to ensure your property remains a valuable asset.",
      href: "/services/property-management",
    },
    {
      icon: <Building className="w-10 h-10 text-primary" />,
      title: "Sewa Mitra Services",
      description: "In partnership with Sewa Mitra, we offer over 275+ additional home and business services. From plumbing to electrical, we are your one-stop solution for all property needs.",
      href: "/contact",
    }
  ];

  return (
    <>
      <Head>
        <title>Our Services - Structure Buildify</title>
        <meta
          name="description"
          content="Explore the comprehensive services offered by Structure Buildify in Jhansi, from architecture and construction to property management and solar installation."
        />
      </Head>
      <div className="bg-background text-foreground">
        {/* Page Header with Animation */}
        <section className="bg-card py-20 sm:py-24 border-b border-border overflow-hidden">
          <div className="container mx-auto max-w-7xl px-4 text-center">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-base font-semibold text-primary tracking-wider uppercase"
            >
              What We Do
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-2 text-4xl sm:text-5xl font-bold tracking-tight"
            >
              Our Comprehensive Services
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-3xl mx-auto text-lg text-foreground/80"
            >
              We provide a full spectrum of real estate services, ensuring quality and excellence at every stage of your project.
            </motion.p>
          </div>
        </section>

        {/* Services Grid with Staggered Animation */}
        <section className="py-20 sm:py-24">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <ServiceCard key={service.title} service={service} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section with Animation */}
        <section className="bg-primary/5 py-20 sm:py-24">
          <div className="container mx-auto max-w-7xl px-4 text-center">
            <FadeInSection>
              <h2 className="text-3xl font-bold tracking-tight">Have a Project in Mind?</h2>
              <p className="mt-4 max-w-3xl mx-auto text-lg text-foreground/70">
                We're ready to help you get started. Contact us today for a free, no-obligation consultation with our experts.
              </p>
              <div className="mt-8">
                <Link href="/contact">
                  <Button size="lg" className="hover:scale-105 transition-transform">
                    Request a Free Quote
                  </Button>
                </Link>
              </div>
            </FadeInSection>
          </div>
        </section>
      </div>
    </>
  );
};

// Animation Components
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

function ServiceCard({ service, index }: { service: any; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={service.href}>
        <motion.div
          whileHover={{ y: -10, scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="flex flex-col h-full group hover:border-primary/80 hover:shadow-2xl transition-all duration-300">
            <CardHeader>
              <motion.div 
                className="mb-4"
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.5 }}
              >
                {service.icon}
              </motion.div>
              <CardTitle className="text-2xl">{service.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-foreground/70">{service.description}</p>
            </CardContent>
            <div className="p-6 pt-0">
              <motion.div 
                className="inline-flex items-center text-primary font-semibold group-hover:underline"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                Learn More <ArrowRight className="ml-2 h-4 w-4" />
              </motion.div>
            </div>
          </Card>
        </motion.div>
      </Link>
    </motion.div>
  );
}

export default ServicesPage;
