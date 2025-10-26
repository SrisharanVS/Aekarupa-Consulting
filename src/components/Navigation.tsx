"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleBookConsultation = () => {
    console.log("Booking consultation");
    window.open('https://calendly.com/aekarupa/free-educational-consultation', '_blank');
  };
  const navLinks = [
    { href: "#services", label: "Services" },
    { href: "#solutions", label: "Solutions" },
    { href: "#about", label: "About" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            {/* Logo */}
            <Image src="/favicon.ico" onClick={() => window.location.href = '/'} alt="Aekarupa" width={100} height={100} />
            <Link href="/" className="text-xl md:text-2xl font-playfair font-bold text-primary">
              Aekarupa
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Button size="sm" onClick={handleBookConsultation}>Book Appointment</Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border/50">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-medium text-foreground hover:text-primary transition-colors py-2"
                >
                  {link.label}
                </a>
              ))}
              <Button size="sm" className="mt-2" onClick={handleBookConsultation}>Book Appointment</Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
