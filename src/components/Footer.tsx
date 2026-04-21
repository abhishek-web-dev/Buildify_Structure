import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  const services = [
    { name: "Solar Installation", href: "/services/solar-management" },
    { name: "Architecture Design", href: "/services/architecture-design" },
    { name: "Structural Construction", href: "/services/structural-construction" },
    { name: "Interior Design", href: "/services/interior-design" },
    { name: "Property Management", href: "/services/property-management" },
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 xl:grid-cols-[1.2fr_0.8fr_0.7fr_1fr]">
          <div className="space-y-5">
            <Link href="/" className="group mb-4 flex items-center space-x-3">
              <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-full border-4 border-yellow-600 shadow-lg">
                <Image
                  src="/logo.jpg"
                  alt="Structure Buildify Logo"
                  width={48}
                  height={48}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="text-xl font-bold text-foreground">
                Structure Buildify
              </div>
            </Link>

            <p className="max-w-md text-sm leading-relaxed text-foreground/70">
              Your trusted partner for comprehensive real estate and construction
              services in Jhansi, Uttar Pradesh. Delivering excellence and
              building dreams with integrity and quality since 2021.
            </p>

            <div className="rounded-2xl border border-border/70 bg-background/70 px-4 py-4 text-sm text-foreground/70">
              A partnership with{" "}
              <span className="font-semibold text-primary">Sewa Mitra</span>,
              providing 275+ services.
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-foreground">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="group flex items-center text-sm text-foreground/70 transition-colors hover:text-primary"
                  >
                    <ArrowRight className="mr-2 h-3 w-3 text-primary/50 opacity-0 transition-opacity group-hover:opacity-100" />
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center text-sm text-foreground/70 transition-colors hover:text-primary"
                  >
                    <ArrowRight className="mr-2 h-3 w-3 text-primary/50 opacity-0 transition-opacity group-hover:opacity-100" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-foreground">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <MapPin className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                <div className="text-foreground/70">
                  RISE Jhansi, Jhansi Nagar Nigam premises,
                  <br />
                  near Elite Chauraha, Civil Lines,
                  <br />
                  Jhansi, Uttar Pradesh 284001
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                <a
                  href="tel:+918756293808"
                  className="text-foreground/70 transition-colors hover:text-primary"
                >
                  +91 87562 93808
                </a>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                <a
                  href="tel:+919219511025"
                  className="text-foreground/70 transition-colors hover:text-primary"
                >
                  +91 9219511025
                </a>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                <a
                  href="mailto:info@structurebuildify.com"
                  className="break-all text-foreground/70 transition-colors hover:text-primary"
                >
                  info@structurebuildify.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container mx-auto max-w-7xl px-4 py-5">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-center text-sm text-foreground/60 md:text-left">
              (c) 2026 Structure Buildify. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 text-sm text-foreground/60">
              <p>
                Founder:{" "}
                <span className="font-semibold text-foreground/80">
                  Ravi Pathak
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
