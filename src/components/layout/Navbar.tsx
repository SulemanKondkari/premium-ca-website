"use client";

import { Home, Briefcase, Factory, FileText, User, Phone } from 'lucide-react';
import { NavBar as TubelightNavBar } from "@/components/ui/tubelight-navbar";

export default function Navbar() {
  const navItems = [
    { name: 'Home', url: '#home', icon: Home },
    { name: 'Services', url: '#services', icon: Briefcase },
    { name: 'Industries', url: '#industries', icon: Factory },
    { name: 'Insights', url: '#insights', icon: FileText },
    { name: 'About', url: '#about', icon: User },
    { name: 'Contact', url: '#contact', icon: Phone }
  ];

  return <TubelightNavBar items={navItems} />;
}
