"use client";

import { Toaster } from "sonner";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { Preloader } from "@/components/portfolio/Preloader";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { OJT } from "@/components/portfolio/OJT";
import { Education } from "@/components/portfolio/Education";
import { Trainings } from "@/components/portfolio/Trainings";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Preloader />
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <OJT />
        <Education />
        <Trainings />
        <Contact />
      </main>

      <Footer />
      <Toaster position="bottom-right" richColors />
    </div>
  );
}
