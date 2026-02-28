"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Accueil", href: "/" },
    { name: "Profil", href: "/about" },
    { name: "Expérience", href: "/experience" },
    { name: "Scènes", href: "/scenes" },
    { name: "Presse", href: "/presse" },
    { name: "Média", href: "/media" },
    { name: "Billetterie", href: "/booking" },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? "bg-background/95 backdrop-blur-md py-4 border-b border-white/5" : "bg-transparent py-6"}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="text-2xl font-headline font-bold gold-text-gradient tracking-tighter">
          KEVIN FIRST
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className="text-sm font-medium hover:text-primary transition-colors uppercase tracking-widest">
              {link.name}
            </Link>
          ))}
          <Link href="/booking" className="bg-gold-gradient text-background px-6 py-2 text-xs font-bold uppercase tracking-widest transition-transform hover:scale-105">
            Réserver
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 bg-background z-40 transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-2xl font-headline hover:text-primary">
              {link.name}
            </Link>
          ))}
          <Link href="/booking" onClick={() => setIsOpen(false)} className="bg-gold-gradient text-background px-8 py-3 font-bold uppercase tracking-widest">
            Réserver
          </Link>
        </div>
      </div>
    </nav>
  );
}
