import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Landing from "@/pages/Landing";
import Upload from "@/pages/Upload";
import Dashboard from "@/pages/Dashboard";
import CandidateDetail from "@/pages/CandidateDetail";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/candidates/:id" element={<CandidateDetail />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
