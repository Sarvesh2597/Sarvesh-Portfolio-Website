"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import confetti from "canvas-confetti";
import {
  Github,
  Linkedin,
  Mail,
  Code2,
  ExternalLink,
  Menu,
  X,
  Lightbulb,
  Plane,
  Music,
  Trophy,
} from "lucide-react";
import Image from "next/image";

// Apple-style animation variants with proper easing
const appleEase = [0.25, 0.4, 0.25, 1] as const;

const fadeInUp = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: appleEase,
    },
  },
};


// Optimized cursor and gradient using CSS custom properties + requestAnimationFrame
function CursorEffects() {
  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let gradientX = 0;
    let gradientY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    // Smooth animation loop using requestAnimationFrame
    const animate = () => {
      // Cursor follows instantly
      cursorX = mouseX;
      cursorY = mouseY;

      // Gradient follows with smooth lerp (linear interpolation)
      const ease = 0.08;
      gradientX += (mouseX - gradientX) * ease;
      gradientY += (mouseY - gradientY) * ease;

      // Update CSS custom properties on the root element
      document.documentElement.style.setProperty('--cursor-x', `${cursorX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${cursorY}px`);
      document.documentElement.style.setProperty('--gradient-x', `${gradientX}px`);
      document.documentElement.style.setProperty('--gradient-y', `${gradientY}px`);

      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return null;
}

// Magnetic button component
function MagneticButton({ children, href, className, variant = "primary", target, rel }: {
  children: React.ReactNode;
  href: string;
  className?: string;
  variant?: "primary" | "secondary";
  target?: string;
  rel?: string;
}) {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.a
      ref={buttonRef}
      href={href}
      className={className}
      target={target}
      rel={rel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
      data-hover
    >
      {children}
    </motion.a>
  );
}

// Education timeline with scroll-based fill and confetti
function EducationTimeline({ children }: { children: React.ReactNode }) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [fillHeight, setFillHeight] = useState(0);
  const mastersConfettiRef = useRef(false);
  const bachelorsConfettiRef = useRef(false);
  const lastProgressRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current) return;

      const rect = timelineRef.current.getBoundingClientRect();
      const timelineTop = rect.top;
      const timelineHeight = rect.height;
      const windowHeight = window.innerHeight;

      // Calculate how much of the timeline has been scrolled past
      const scrollProgress = (windowHeight * 0.5 - timelineTop) / timelineHeight;
      const clampedProgress = Math.max(0, Math.min(1, scrollProgress));

      setFillHeight(clampedProgress * 100);

      // Reset confetti flags when scrolling back up past the triggers
      if (clampedProgress < 0.4) {
        mastersConfettiRef.current = false;
        bachelorsConfettiRef.current = false;
      }

      // Fire confetti for Master's degree (first card - when line reaches ~55%)
      if (clampedProgress >= 0.55 && !mastersConfettiRef.current && lastProgressRef.current < 0.55) {
        mastersConfettiRef.current = true;
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.45 },
          colors: ['#22d3ee', '#10b981', '#3b82f6']
        });
      }

      // Fire confetti for Bachelor's degree (second card - when line reaches ~95%)
      if (clampedProgress >= 0.95 && !bachelorsConfettiRef.current && lastProgressRef.current < 0.95) {
        bachelorsConfettiRef.current = true;
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.55 },
          colors: ['#22d3ee', '#10b981', '#3b82f6', '#8b5cf6', '#f59e0b']
        });
      }

      lastProgressRef.current = clampedProgress;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={timelineRef} className="relative">
      {/* Background timeline line */}
      <div className="absolute left-[7px] md:left-1/2 md:-translate-x-[1px] top-0 bottom-0 w-[2px] bg-neutral-800" />

      {/* Animated fill line */}
      <div
        className="absolute left-[7px] md:left-1/2 md:-translate-x-[1px] top-0 w-[2px] bg-gradient-to-b from-cyan-400 via-emerald-400 to-cyan-400 transition-all duration-100"
        style={{ height: `${fillHeight}%` }}
      />

      {children}
    </div>
  );
}

// Section header component with animation
function SectionHeader({ number, title }: { number: string; title: string }) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="flex items-center gap-4 mb-12 relative z-20"
    >
      <motion.span
        className="text-emerald-400 font-mono"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {number}.
      </motion.span>
      <motion.h2
        className="text-3xl font-bold text-white"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {title}
      </motion.h2>
      <motion.div
        className="flex-1 h-[1px] bg-neutral-800 max-w-xs"
        initial={{ scaleX: 0, originX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
      />
    </motion.div>
  );
}

// Typewriter effect with backspace
function TypewriterText({ texts, startTyping }: { texts: string[]; startTyping: boolean }) {
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!startTyping) return;

    const currentFullText = texts[textIndex];
    const typingSpeed = isDeleting ? 30 : 50; // Faster when deleting
    const pauseDuration = 2000; // Pause before deleting

    if (isPaused) {
      const pauseTimeout = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, pauseDuration);
      return () => clearTimeout(pauseTimeout);
    }

    if (!isDeleting && displayText === currentFullText) {
      // Finished typing, pause before deleting
      setIsPaused(true);
      return;
    }

    if (isDeleting && displayText === "") {
      // Finished deleting, move to next text
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const timeout = setTimeout(() => {
      if (isDeleting) {
        setDisplayText(currentFullText.substring(0, displayText.length - 1));
      } else {
        setDisplayText(currentFullText.substring(0, displayText.length + 1));
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, textIndex, isDeleting, isPaused, texts, startTyping]);

  return (
    <span>
      {displayText}
      <span className="animate-pulse text-emerald-400">|</span>
    </span>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [nameAnimationComplete, setNameAnimationComplete] = useState(false);

  // Scroll to top on page load/refresh
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const navItems = [
    { name: "About", href: "#about" },
    { name: "Work", href: "#work" },
    { name: "Experience", href: "#experience" },
    { name: "Education", href: "#education" },
    { name: "Certification", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  const experiences = [
    {
      company: "i3 Verticals",
      role: "Software Engineer",
      period: "2022 - Present",
      highlight: "Built 4+ enterprise licensing applications with AI-powered configuration features",
      tech: ["Angular", "TypeScript", "C#/.NET", "Azure"],
    },
    {
      company: "Steinn Labs",
      role: "Frontend Engineer",
      period: "2019 - 2021",
      highlight: "Led development of 3+ web applications",
      tech: ["React", "JavaScript", "Django", "GCP"],
    },
  ];

  const projects = [
    {
      title: "AI-Driven Enforcement Platform",
      description:
        "Built a revolutionary prompt-based configuration system that allows regulatory boards to set up complex enforcement rules through natural language interactions. The system dynamically updates forms, queues, and enforcement tabs in real-time, significantly streamlining the onboarding process for new regulatory boards. Key contributions include developing a Configurable Workflow Engine for customizable business processes and a Dynamic Form Builder for runtime Complaint form generation.",
      impact: "Reduced setup and go-live time by ~30%",
      tech: ["Angular", "TypeScript", "AI/ML Integration", "REST APIs"],
      featured: true,
    },
    {
      title: "California DCA AB-107 Temporary Licensing",
      description:
        "Developed AB-107 temporary licensing applications for multiple California DCA boards including Cemetery & Funeral Bureau, California Architects Board, Landscape Architect Technical Committee, and Structural Pest Control Board. The system enables military spouses and veterans to apply for temporary 1-year professional licenses, with complete backoffice workflow processing for application review, approval, and license issuance.",
      impact: "Reduced temporary license processing time",
      tech: ["Angular", "TypeScript", "C#", ".NET", "SQL Server", "REST APIs"],
      featured: true,
    },
    {
      title: "Case Manager",
      description:
        "Led the development of a web-based application for an American legal firm to digitalize their records and transition from traditional paper-based workflows. Built as a single-page application with comprehensive document management, case tracking, and automated reporting capabilities.",
      impact: "Digitalized 10,000+ legal records",
      tech: ["React", "JavaScript", "Flask", "REST APIs", "Bootstrap"],
      featured: true,
    },
    {
      title: "Bureau of Automotive Repair",
      description:
        "Designed and developed a comprehensive licensing application for the California Bureau of Automotive Repair (BAR) to streamline the process of issuing and regulating licenses to automotive repair dealers. The application facilitates efficient license applications, renewal processes, and compliance monitoring.",
      impact: "Serving California's automotive repair industry",
      tech: ["Angular", "TypeScript", "C#", ".NET", "MySQL", "SQL Server"],
      featured: true,
    },
    {
      title: "Mercado Escolar",
      description:
        "Developed an online marketplace platform for a university enabling students to buy/sell products, join/create clubs, share posts, and chat with business owners. Built a comprehensive role-based system supporting four user types: Students, Business Owners, School Admins, and Super Admin, each with distinct permissions and features.",
      impact: "Empowering university commerce & community",
      tech: ["React", "JavaScript", "HTML/CSS", "PHP", "REST APIs"],
      featured: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden cursor-none">
      {/* Cursor effects controller */}
      <CursorEffects />

      {/* Custom cursor dot - uses CSS variable for instant position */}
      <div
        className="hidden md:block fixed w-3 h-3 bg-emerald-400 rounded-full pointer-events-none z-50 mix-blend-difference will-change-transform"
        style={{
          left: 'var(--cursor-x, -100px)',
          top: 'var(--cursor-y, -100px)',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Custom cursor ring */}
      <div
        className="hidden md:block fixed w-10 h-10 border-2 border-emerald-400/50 rounded-full pointer-events-none z-50 will-change-transform"
        style={{
          left: 'var(--cursor-x, -100px)',
          top: 'var(--cursor-y, -100px)',
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.2s, height 0.2s, border-color 0.2s',
        }}
      />

      {/* Mouse-following gradient blob - uses CSS variable with smooth lerp */}
      <div
        className="fixed pointer-events-none z-0 w-[500px] h-[500px] rounded-full will-change-transform"
        style={{
          left: 'var(--gradient-x, 50%)',
          top: 'var(--gradient-y, 50%)',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(59,130,246,0.2) 0%, rgba(6,182,212,0.15) 25%, rgba(99,102,241,0.1) 50%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Grid background */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

      {/* Static gradient orb at top */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-emerald-500/10 via-cyan-500/5 to-transparent blur-3xl opacity-50 pointer-events-none" />

      {/* Navigation Menu Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.5 }}
        className="fixed top-6 right-6 md:right-16 z-50"
      >
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="w-12 h-12 rounded-full bg-[#0a0a0a]/80 backdrop-blur-md border border-neutral-800 hover:border-emerald-400/50 flex items-center justify-center text-emerald-400 transition-colors"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.div>

      {/* Menu Overlay */}
      <motion.div
        initial={false}
        animate={menuOpen ? { opacity: 1, clipPath: "circle(150% at calc(100% - 3rem) 3rem)" } : { opacity: 0, clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
        transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
        className={`fixed inset-0 z-40 bg-[#0a0a0a]/98 backdrop-blur-xl flex items-center justify-center ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <nav className="flex flex-col items-center gap-3">
          {navItems.map((item, index) => (
            <motion.a
              key={item.name}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0, y: 20 }}
              animate={menuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: menuOpen ? 0.1 + index * 0.05 : 0 }}
              className="text-xl md:text-2xl text-neutral-200 hover:text-emerald-400 font-mono transition-colors py-1"
            >
              <span className="text-emerald-400 text-base md:text-lg mr-2">0{index + 1}.</span>
              {item.name}
            </motion.a>
          ))}
        </nav>
      </motion.div>

      {/* HERO */}
      <section className="min-h-screen flex items-center relative px-6 md:px-16">
        <div className="relative max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "60px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[2px] bg-gradient-to-r from-emerald-400 to-cyan-400 mb-8"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-emerald-400 font-mono text-lg mb-4"
          >
            You found me!
          </motion.p>

          <motion.h1
            className="text-5xl md:text-8xl font-bold mb-4 tracking-tight"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.03, delayChildren: 0.2 } },
            }}
            onAnimationComplete={() => setNameAnimationComplete(true)}
          >
            {"Sarvesh Rembhotkar.".split("").map((char, index) => (
              <motion.span
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="inline-block"
                style={{ display: char === " " ? "inline" : "inline-block" }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </motion.h1>

          {nameAnimationComplete && (
            <div className="h-[80px] md:h-[144px] mb-8">
              <h2 className="text-4xl md:text-6xl font-bold text-neutral-500">
                <TypewriterText
                  texts={["I build products that make an impact.", "I turn ideas into reality."]}
                  startTyping={nameAnimationComplete}
                />
              </h2>
            </div>
          )}

          {nameAnimationComplete && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-neutral-400 max-w-2xl mb-12 leading-relaxed"
            >
              I'm a <span className="text-emerald-400">Software Engineer with a passion for Frontend development</span> with 4+ years of experience
              building scalable, accessible, and high-performance web applications. Currently at{" "}
              <span className="text-emerald-400">i3 Verticals</span>, I specialize in creating intuitive user experiences
              for state regulatory boards across the US using Angular, TypeScript, C#, and MySQL, with a recent focus on{" "}
              <span className="text-emerald-400">AI-powered solutions</span>.
            </motion.p>
          )}

          {nameAnimationComplete && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
            <MagneticButton
              href="#work"
              className="group relative px-8 py-4 bg-transparent border border-emerald-400 text-emerald-400 rounded font-mono text-sm overflow-hidden transition-all hover:text-black inline-block"
            >
              <span className="relative z-10">See My Work</span>
              <div className="absolute inset-0 bg-emerald-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </MagneticButton>
            <MagneticButton
              href="/Sarvesh_Rembhotkar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-8 py-4 text-neutral-400 hover:text-emerald-400 font-mono text-sm transition-colors flex items-center gap-2"
            >
              Resume <ExternalLink size={14} />
            </MagneticButton>
            </motion.div>
          )}
        </div>

        {nameAnimationComplete && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 100 }}
            transition={{ duration: 1, delay: 2.5 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <div className="w-[1px] h-full bg-gradient-to-b from-emerald-400 to-transparent" />
          </motion.div>
        )}
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6 md:px-16">
        <div className="max-w-6xl mx-auto">
          <SectionHeader number="01" title="About Me" />

          <div className="grid md:grid-cols-5 gap-12">
            <motion.div
              className="md:col-span-3 space-y-4 text-neutral-400 leading-relaxed"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.15,
                    delayChildren: 0.2
                  }
                }
              }}
            >
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: appleEase } }
                }}
              >
                Hello! I'm Sarvesh, a Software Engineer with a passion for Frontend development, dedicated to building
                exceptional digital experiences. With a <span className="text-white">Master's degree in Computer Science</span> from
                the <span className="text-emerald-400">University of Texas at Arlington</span> and 4+ years of professional experience,
                I specialize in creating scalable, accessible, and high-performance web applications.
              </motion.p>
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: appleEase } }
                }}
              >
                My journey in software development has taken me from building interactive websites while
                working at a startup in India to developing enterprise-grade licensing platforms at i3 Verticals.
                I've had the privilege of working on products that serve regulatory boards across the United States,
                including the <span className="text-emerald-400">California Bureau of Automotive Repair</span>,{" "}
                <span className="text-emerald-400">California Acupuncture Board</span>,{" "}
                <span className="text-emerald-400">Alaska Department of Education</span>, and several others.
              </motion.p>
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: appleEase } }
                }}
              >
                I thrive at the intersection of design and engineering, collaborating closely with designers,
                product managers, and backend engineers to deliver intuitive user experiences. Recently, I've been
                focused on integrating <span className="text-emerald-400">AI-driven features</span> into the licensing platform
                I work on to simplify regulatory board configurations.
              </motion.p>
            </motion.div>

            <motion.div
              className="md:col-span-2"
              initial={{ opacity: 0, scale: 0.9, x: 50 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            >
              <div className="relative group mx-auto max-w-[350px]">
                {/* Glow effect */}
                <div className="absolute -inset-4 bg-gradient-to-r from-emerald-400/30 to-cyan-400/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Avatar container */}
                <div className="relative w-[350px] h-[350px] bg-transparent">
                  <Image
                    src="/avatar3.png"
                    alt="Sarvesh Rembhotkar"
                    width={350}
                    height={350}
                    className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-500 bg-transparent"
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Beyond Code */}
          <motion.div
            className="mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: appleEase }}
          >
            <h3 className="text-xl font-semibold text-white mb-6">Life Outside the IDE</h3>
            <div className="flex flex-wrap gap-6">
              {[
                { icon: <Lightbulb size={24} />, label: "Learning New Tech", description: "Always exploring emerging technologies" },
                { icon: <Plane size={24} />, label: "Travel", description: "Discovering new places & cultures" },
                { icon: <Music size={24} />, label: "Music", description: "Finding inspiration through melodies" },
                { icon: <Trophy size={24} />, label: "Cricket", description: "Love for the sport on and off the field" },
              ].map((interest, index) => (
                <motion.div
                  key={interest.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  className="group relative"
                >
                  {/* Background glow effect */}
                  <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-blue-500/30 via-cyan-500/30 to-emerald-500/30 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500" />
                  <div className="relative flex items-center gap-4 px-5 py-4 rounded-xl bg-neutral-900/80 border border-neutral-800 group-hover:border-blue-500/50 transition-all duration-300">
                    <div className="text-emerald-400 group-hover:text-blue-400 group-hover:scale-110 transition-all duration-300">
                      {interest.icon}
                    </div>
                    <div>
                      <p className="text-white font-medium">{interest.label}</p>
                      <p className="text-neutral-500 text-sm">{interest.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tech Logos Marquee */}
      <motion.div
        className="py-12 overflow-hidden border-y border-neutral-800/50 bg-[#0a0a0a]/80 backdrop-blur-sm"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: appleEase }}
      >
        <div className="flex items-center gap-12 animate-marquee hover:[animation-play-state:paused]">
          {/* First set - sorted by proficiency ascending */}
          {[
            { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", proficiency: 50 },
            { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg", proficiency: 50 },
            { name: "Azure", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg", proficiency: 50 },
            { name: "Kubernetes", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg", proficiency: 60 },
            { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", proficiency: 70 },
            { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", proficiency: 70 },
            { name: "XD", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-plain.svg", proficiency: 70 },
            { name: ".NET", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg", proficiency: 75 },
            { name: "GCP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg", proficiency: 75 },
            { name: "Jenkins", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg", proficiency: 75 },
            { name: "Angular", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg", proficiency: 80 },
            { name: "C#", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg", proficiency: 80 },
            { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg", proficiency: 80 },
            { name: "WordPress", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg", proficiency: 80 },
            { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", proficiency: 85 },
            { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", proficiency: 90 },
            { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", proficiency: 90 },
            { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", proficiency: 90 },
            { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", proficiency: 95 },
            { name: "Jira", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg", proficiency: 95 },
            { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg", proficiency: 95 },
            { name: "Visual Studio", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visualstudio/visualstudio-plain.svg", proficiency: 95 },
          ].map((tech) => (
            <div key={tech.name} className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0 group">
              <img src={tech.icon} alt={tech.name} className="w-12 h-12 grayscale group-hover:grayscale-0 transition-all duration-300" />
              <span className="text-xs text-neutral-500 font-mono">{tech.name}</span>
              <div className="w-16 h-1 bg-neutral-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-300"
                  style={{ width: `${tech.proficiency}%` }}
                />
              </div>
              <span className="text-[10px] text-neutral-600 font-mono">{tech.proficiency}%</span>
            </div>
          ))}
          {/* Duplicate set for seamless loop - sorted by proficiency ascending */}
          {[
            { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", proficiency: 50 },
            { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg", proficiency: 50 },
            { name: "Azure", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg", proficiency: 50 },
            { name: "Kubernetes", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg", proficiency: 60 },
            { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", proficiency: 70 },
            { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", proficiency: 70 },
            { name: "XD", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-plain.svg", proficiency: 70 },
            { name: ".NET", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg", proficiency: 75 },
            { name: "GCP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg", proficiency: 75 },
            { name: "Jenkins", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg", proficiency: 75 },
            { name: "Angular", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg", proficiency: 80 },
            { name: "C#", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg", proficiency: 80 },
            { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg", proficiency: 80 },
            { name: "WordPress", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg", proficiency: 80 },
            { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", proficiency: 85 },
            { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", proficiency: 90 },
            { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", proficiency: 90 },
            { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", proficiency: 90 },
            { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", proficiency: 95 },
            { name: "Jira", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg", proficiency: 95 },
            { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg", proficiency: 95 },
            { name: "Visual Studio", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visualstudio/visualstudio-plain.svg", proficiency: 95 },
          ].map((tech, i) => (
            <div key={`dup-${tech.name}-${i}`} className="flex flex-col items-center gap-2 min-w-[80px] flex-shrink-0 group">
              <img src={tech.icon} alt={tech.name} className="w-12 h-12 grayscale group-hover:grayscale-0 transition-all duration-300" />
              <span className="text-xs text-neutral-500 font-mono">{tech.name}</span>
              <div className="w-16 h-1 bg-neutral-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-300"
                  style={{ width: `${tech.proficiency}%` }}
                />
              </div>
              <span className="text-[10px] text-neutral-600 font-mono">{tech.proficiency}%</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Section Divider */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        whileInView={{ opacity: 1, height: 80 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex justify-center"
      >
        <div className="w-[1px] h-full bg-gradient-to-b from-emerald-400 to-transparent" />
      </motion.div>

      {/* WORK / PROJECTS */}
      <section id="work" className="py-24 px-6 md:px-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent pointer-events-none" />

        <div className="max-w-6xl mx-auto relative">
          <SectionHeader number="02" title="Featured Work" />

          <div className="space-y-24">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 100, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: appleEase }}
                className={`relative grid md:grid-cols-12 gap-4 items-center ${
                  index % 2 === 1 ? "md:text-right" : ""
                }`}
              >
                <motion.div
                  className={`md:col-span-7 ${index % 2 === 1 ? "md:col-start-6" : ""}`}
                  initial={{ opacity: 0, x: index % 2 === 1 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2, ease: appleEase }}
                >
                  <div className="relative group">
                    <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative aspect-video rounded-lg bg-gradient-to-br from-neutral-800 to-neutral-900 border border-neutral-800 overflow-hidden">
                      <div className="absolute inset-0 bg-emerald-400/5 group-hover:bg-emerald-400/10 transition-colors" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Code2 size={48} className="text-emerald-400/30" />
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className={`md:col-span-6 md:absolute ${
                    index % 2 === 1 ? "md:left-0" : "md:right-0"
                  } z-10`}
                  initial={{ opacity: 0, x: index % 2 === 1 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.3, ease: appleEase }}
                >
                  <p className="text-emerald-400 font-mono text-sm mb-2">Featured Project</p>
                  <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                  <div className="bg-[#112240] rounded-lg p-6 mb-4 shadow-xl">
                    <p className="text-neutral-300 leading-relaxed text-sm md:text-base">{project.description}</p>
                    <p className="text-emerald-400 font-mono text-sm mt-4">
                      Impact: {project.impact}
                    </p>
                  </div>
                  <ul
                    className={`flex flex-wrap gap-3 font-mono text-sm text-neutral-400 ${
                      index % 2 === 1 ? "md:justify-start" : "md:justify-end"
                    }`}
                  >
                    {project.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        whileInView={{ opacity: 1, height: 80 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex justify-center"
      >
        <div className="w-[1px] h-full bg-gradient-to-b from-emerald-400 to-transparent" />
      </motion.div>

      {/* EXPERIENCE & EDUCATION TIMELINE */}
      <section id="experience" className="py-24 px-6 md:px-16">
        <div className="max-w-4xl mx-auto">
          <SectionHeader number="03" title="Experience" />

          {/* Experience Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[7px] md:left-1/2 md:-translate-x-[1px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-emerald-400 via-emerald-400/50 to-transparent" />

            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15, ease: appleEase }}
                className={`relative flex items-start gap-6 mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-emerald-400 border-4 border-[#0a0a0a] z-10" />

                {/* Content card */}
                <div className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                  <div className="group relative">
                    <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300" />
                    <div className="relative rounded-xl bg-[#0a0a0a] border border-neutral-800 group-hover:border-transparent p-5 transition-colors">
                      <span className="text-emerald-400 font-mono text-sm">{exp.period}</span>
                      <h3 className="text-xl font-bold text-white mt-1">{exp.company}</h3>
                      <p className="text-neutral-400 font-medium">{exp.role}</p>
                      <p className="text-neutral-500 text-sm mt-2">{exp.highlight}</p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-1 text-xs font-mono bg-neutral-800 text-neutral-400 rounded"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        whileInView={{ opacity: 1, height: 80 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex justify-center"
      >
        <div className="w-[1px] h-full bg-gradient-to-b from-cyan-400 to-transparent" />
      </motion.div>

      {/* EDUCATION */}
      <section id="education" className="py-24 px-6 md:px-16">
        <div className="max-w-4xl mx-auto">
          <SectionHeader number="04" title="Education" />

          {/* Education Timeline with scroll-based fill */}
          <EducationTimeline>

            {[
              {
                degree: "Master of Science",
                field: "Computer Science",
                school: "University of Texas at Arlington",
                location: "Texas, USA",
                period: "2021 - 2023",
              },
              {
                degree: "Bachelor of Engineering",
                field: "Computer Science",
                school: "Marathwada Mitra Mandal's College of Engineering",
                location: "Pune, India",
                period: "2015 - 2019",
              },
            ].map((edu, index) => (
              <motion.div
                key={edu.school}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15, ease: appleEase }}
                className={`relative flex items-start gap-6 mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-cyan-400 border-4 border-[#0a0a0a] z-10 flex items-center justify-center">
                </div>

                {/* Content card */}
                <div className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                  <div className="group relative">
                    <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300" />
                    <div className="relative rounded-xl bg-[#0a0a0a] border border-neutral-800 group-hover:border-transparent p-5 transition-colors">
                      <span className="text-cyan-400 font-mono text-sm">{edu.period}</span>
                      <h3 className="text-xl font-bold text-white mt-1">{edu.degree} in {edu.field}</h3>
                      <p className="text-cyan-400 font-medium">{edu.school}</p>
                      <p className="text-neutral-500 text-sm mt-1">{edu.location}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </EducationTimeline>
        </div>
      </section>

      {/* Section Divider */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        whileInView={{ opacity: 1, height: 80 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex justify-center"
      >
        <div className="w-[1px] h-full bg-gradient-to-b from-cyan-400 to-transparent" />
      </motion.div>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="py-24 px-6 md:px-16">
        <div className="max-w-4xl mx-auto">
          <SectionHeader number="05" title="Certification" />

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: appleEase }}
              className="group relative"
            >
              <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300" />
              <div className="relative rounded-xl bg-[#0a0a0a] border border-neutral-800 group-hover:border-transparent overflow-hidden transition-colors">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src="/GCP.jpeg"
                    alt="Google Cloud Platform Certificate"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-white">Google Cloud Platform</h3>
                  <p className="text-neutral-400 text-sm mt-1">Cloud Computing Certification</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        whileInView={{ opacity: 1, height: 80 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex justify-center"
      >
        <div className="w-[1px] h-full bg-gradient-to-b from-emerald-400 to-transparent" />
      </motion.div>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6 md:px-16">
        <div className="max-w-2xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: appleEase }}
            className="text-emerald-400 font-mono mb-4"
          >
            06. What&apos;s Next?
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: appleEase }}
            className="text-5xl font-bold mb-6"
          >
            Get In Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: appleEase }}
            className="text-neutral-400 mb-8 leading-relaxed"
          >
            I'm currently open to new opportunities and always excited to discuss interesting projects.
            Whether you have a question, want to collaborate, or just want to say hi, feel free to reach out!
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.3, ease: appleEase }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <MagneticButton
              href="mailto:sarvesh.rembhotkar25@gmail.com"
              className="group relative px-8 py-4 bg-transparent border border-emerald-400 text-emerald-400 rounded font-mono text-sm overflow-hidden transition-all hover:text-black inline-block"
            >
              <span className="relative z-10">Say Hello</span>
              <div className="absolute inset-0 bg-emerald-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </MagneticButton>
            <MagneticButton
              href="tel:+16822565500"
              className="px-8 py-4 text-neutral-400 hover:text-emerald-400 font-mono text-sm transition-colors inline-block"
            >
              +1 (682) 256-5500
            </MagneticButton>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 px-6 text-center border-t border-neutral-800 relative z-10">
        <div className="flex justify-center gap-8 mb-6">
          {[
            { href: "https://github.com/Sarvesh2597", icon: <Github size={20} />, label: "GitHub" },
            { href: "https://www.linkedin.com/in/sarvesh-rembhotkar-00bb21194/", icon: <Linkedin size={20} />, label: "LinkedIn" },
            { href: "mailto:sarvesh.rembhotkar25@gmail.com", icon: <Mail size={20} />, label: "Email" },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-emerald-400 hover:-translate-y-1 transition-all cursor-pointer"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>
        <p className="text-neutral-500 font-mono text-sm">
          Designed & Built by Sarvesh Rembhotkar
        </p>
      </footer>

      {/* Fixed social links - left side */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="fixed left-8 bottom-0 hidden lg:flex flex-col items-center gap-6"
      >
        {[
          { href: "https://github.com/Sarvesh2597", icon: <Github size={20} /> },
          { href: "https://www.linkedin.com/in/sarvesh-rembhotkar-00bb21194/", icon: <Linkedin size={20} /> },
          { href: "mailto:sarvesh.rembhotkar25@gmail.com", icon: <Mail size={20} /> },
        ].map((social, i) => (
          <a
            key={i}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-emerald-400 hover:-translate-y-1 transition-all"
          >
            {social.icon}
          </a>
        ))}
        <div className="w-[1px] h-24 bg-neutral-600" />
      </motion.div>

      {/* Fixed email - right side */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="fixed right-8 bottom-0 hidden lg:flex flex-col items-center gap-6"
      >
        <a
          href="mailto:sarvesh.rembhotkar25@gmail.com"
          className="text-neutral-400 hover:text-emerald-400 font-mono text-sm tracking-widest transition-colors"
          style={{ writingMode: "vertical-rl" }}
        >
          sarvesh.rembhotkar25@gmail.com
        </a>
        <div className="w-[1px] h-24 bg-neutral-600" />
      </motion.div>
          </div>
  );
}
