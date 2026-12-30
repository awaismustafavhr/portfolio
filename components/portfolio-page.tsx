"use client";

import { useEffect, useRef, useState } from "react";
import { Header } from "@/components/sections/header";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { EducationSection } from "@/components/sections/education-section";
import { CertificatesSection } from "@/components/sections/certificates-section";
import { ContactSection } from "@/components/sections/contact-section";
import { Footer } from "@/components/sections/footer";
import { ProjectModal } from "@/components/ui/project-modal";
import type { Project } from "@/data/projects";

export function PortfolioPage() {
  const [activeSection, setActiveSection] = useState("home");
  const activeSectionRef = useRef("home");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));

    const handleScroll = () => {
      let currentSection = activeSectionRef.current;
      let minDistance = Infinity;

      // Focus point: 30% down the viewport
      const focusPoint = window.innerHeight * 0.3;

      let foundContaining = false;
      sections.forEach((section) => {
        const bounds = section.getBoundingClientRect();
        const sectionTop = bounds.top;
        const sectionBottom = bounds.bottom;

        if (focusPoint >= sectionTop && focusPoint <= sectionBottom) {
          currentSection = section.id;
          foundContaining = true;
        }
      });

      if (!foundContaining) {
        sections.forEach((section) => {
          const bounds = section.getBoundingClientRect();
          const sectionTop = bounds.top;
          const sectionBottom = bounds.bottom;
          const distance = Math.min(
            Math.abs(focusPoint - sectionTop),
            Math.abs(focusPoint - sectionBottom)
          );
          if (distance < minDistance) {
            minDistance = distance;
            currentSection = section.id;
          }
        });
      }

      // Bottom-of-page edge case — last nav item is "contact"
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 50) {
        currentSection = sections[sections.length - 1]?.id ?? currentSection;
      }

      if (currentSection && currentSection !== activeSectionRef.current) {
        activeSectionRef.current = currentSection;
        setActiveSection(currentSection);
      }
    };

    let ticking = false;
    let scrollEndTimeout: number | null = null;
    const scrollListener = () => {
      document.body.classList.add("is-scrolling");
      if (scrollEndTimeout !== null) {
        window.clearTimeout(scrollEndTimeout);
      }
      scrollEndTimeout = window.setTimeout(() => {
        document.body.classList.remove("is-scrolling");
        scrollEndTimeout = null;
      }, 180);

      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
      }
    };

    window.addEventListener("scroll", scrollListener, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", scrollListener);
      if (scrollEndTimeout !== null) {
        window.clearTimeout(scrollEndTimeout);
      }
      document.body.classList.remove("is-scrolling");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      {/* Global ambient background orbs */}
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="section-orb left-[-180px] top-[40px] h-[500px] w-[500px] bg-accent-purple/22" />
        <div
          className="section-orb section-orb-alt right-[-100px] top-[200px] h-[420px] w-[420px] bg-accent-cyan/18"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="section-orb left-[30%] top-[60%] h-[550px] w-[550px] -translate-x-1/2 bg-accent-blue/12"
          style={{ animationDelay: "4s" }}
        />
        <div
          className="section-orb section-orb-alt right-[20%] bottom-[-100px] h-[480px] w-[480px] bg-accent-pink/10"
          style={{ animationDelay: "3s" }}
        />
      </div>

      <div className="relative z-10">
        <Header
          activeSection={activeSection}
          onNavClick={(id) => {
            activeSectionRef.current = id;
            setActiveSection(id);
          }}
        />
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <EducationSection />
        <CertificatesSection />
        <ContactSection />
        <Footer />
      </div>

      <ProjectModal onClose={() => setSelectedProject(null)} project={selectedProject} />
    </main>
  );
}
