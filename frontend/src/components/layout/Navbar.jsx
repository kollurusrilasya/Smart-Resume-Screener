import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ScanLine } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Overview" },
  { to: "/upload", label: "Screen a resume" },
  { to: "/dashboard", label: "Dashboard" },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 glass">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2 font-display font-semibold text-heading">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <ScanLine size={18} strokeWidth={2.25} />
          </span>
          Screenly
        </Link>

        <div className="hidden items-center gap-1 sm:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`rounded-lg px-3.5 py-2 text-sm transition-colors ${
                pathname === link.to
                  ? "text-heading"
                  : "text-muted hover:text-heading"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Button asChild size="sm">
          <Link to="/upload">Upload resume</Link>
        </Button>
      </nav>
    </header>
  );
}
