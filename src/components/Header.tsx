"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import Image from "next/image";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { 
      name: "Services", 
      href: "/services",
      hasDropdown: true,
      dropdownItems: [
        { name: "Solar Installation", href: "/services/solar-management" },
        { name: "Architecture Design", href: "/services/architecture-design" },
        { name: "Structural Construction", href: "/services/structural-construction" },
        { name: "Interior Design", href: "/services/interior-design" },
        { name: "Property Management", href: "/services/property-management" }
      ]
    },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" }
  ];

  return (
    <header className="bg-background/80 backdrop-blur-lg border-b border-border sticky top-0 z-50">
      <nav className="container mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-14 h-14 rounded-full border-4 border-yellow-600 shadow-lg overflow-hidden">
              <Image
                src="/logo.jpg"
                alt="Structure Buildify Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="font-bold text-xl text-foreground">
              Structure Buildify
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navigation.map((item) => (
              item.hasDropdown ? (
                <div key={item.name} className="relative group">
                  <Link
                    href={item.href}
                    className="flex items-center space-x-1 px-4 py-2 text-foreground/80 hover:text-primary transition-colors font-medium rounded-md"
                  >
                    <span>{item.name}</span>
                    <ChevronDown className="w-4 h-4" />
                  </Link>
                  
                  {/* Dropdown */}
                  <div 
                    className="absolute left-0 mt-2 w-64 bg-card rounded-xl shadow-lg border border-border py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300"
                  >
                    {item.dropdownItems?.map((dropItem) => (
                      <Link
                        key={dropItem.name}
                        href={dropItem.href}
                        className="block px-4 py-2.5 text-sm text-foreground/80 hover:text-primary hover:bg-primary/5 transition-colors"
                      >
                        {dropItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-4 py-2 text-foreground/80 hover:text-primary transition-colors font-medium rounded-md"
                >
                  {item.name}
                </Link>
              )
            ))}
          </div>

          {/* Right Side: Theme Toggle + CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeSwitch />
            <Link href="/contact">
              <Button>
                Get a Quote
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeSwitch />
            <button
              className="p-2 rounded-lg hover:bg-secondary transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-foreground" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border space-y-1">
            {navigation.map((item) => (
              <div key={item.name}>
                <Link
                  href={item.href}
                  className="block px-4 py-3 text-foreground hover:text-primary hover:bg-primary/5 transition-colors font-medium rounded-lg"
                  onClick={() => !item.hasDropdown && setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
                {item.hasDropdown && item.dropdownItems && (
                  <div className="pl-4 mt-1 space-y-1">
                    {item.dropdownItems.map((dropItem) => (
                      <Link
                        key={dropItem.name}
                        href={dropItem.href}
                        className="block px-4 py-2 text-sm text-foreground/70 hover:text-primary hover:bg-primary/5 transition-colors rounded-lg"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {dropItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
              <Button className="w-full mt-4">
                Get a Quote
              </Button>
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
