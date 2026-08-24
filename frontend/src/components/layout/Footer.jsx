import React from "react";
import { ScanLine } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-sm text-muted">
          <ScanLine size={16} className="text-primary" />
          <span>Screenly — built for a final-year CSE capstone project.</span>
        </div>
        <div className="flex gap-6 text-sm text-muted">
          <span className="hover:text-heading transition-colors cursor-default">Docs</span>
          <span className="hover:text-heading transition-colors cursor-default">GitHub</span>
          <span className="hover:text-heading transition-colors cursor-default">Architecture</span>
        </div>
      </div>
    </footer>
  );
}
