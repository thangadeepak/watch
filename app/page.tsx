"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";

// Types for Watch Variant
interface WatchVariant {
  id: string;
  name: string;
  accentColor: string;
  accentHex: string;
  bgGlow: string;
  imagePath: string;
  tagline: string;
  description: string;
  casingMaterial: string;
  movementType: string;
  powerReserve: string;
  waterResistance: string;
  price: string;
  weight: string;
}

export default function Home() {
  // Watch Variants Data
  const variants: WatchVariant[] = [
    {
      id: "gold",
      name: "Solar Gold Edition",
      accentColor: "text-[#D4AF37]",
      accentHex: "#D4AF37",
      bgGlow: "glow-gold",
      imagePath: "/horologue-gold.png",
      tagline: "The Zenith of Celestial Mastery",
      description: "Forged in the heart of gravity stabilizers. Electro-ionized 24k gold molecularly bonded to a composite obsidian weave creates a resilient, high-contrast rim-lit statement.",
      casingMaterial: "24k Gold Ionized Carbon Composite",
      movementType: "Chrono-Gravitational Balance V.9",
      powerReserve: "500-Year Subatomic Decay Cell",
      waterResistance: "500m Quantum-Shielded Depth",
      price: "$185,000",
      weight: "72 grams",
    },
    {
      id: "rose",
      name: "Rose Platinum Edition",
      accentColor: "text-[#E5C1CD]",
      accentHex: "#E5C1CD",
      bgGlow: "glow-rose",
      imagePath: "/horologue-rose.png",
      tagline: "Artistry in Tachyonic Motion",
      description: "A softer, elegant expression of futurism. Utilizing rare rose-infused platinum, this edition features an anti-magnetic tachyonic bezel that bends light around the crystal dial.",
      casingMaterial: "Rose Platinum & Titanium Matrix",
      movementType: "Tachyonic Oscillating Escapement",
      powerReserve: "450-Year Solar Induction Cell",
      waterResistance: "300m Quantum-Shielded Depth",
      price: "$210,000",
      weight: "74 grams",
    },
    {
      id: "obsidian",
      name: "Stealth Obsidian Edition",
      accentColor: "text-[#8E9294]",
      accentHex: "#8E9294",
      bgGlow: "glow-obsidian",
      imagePath: "/horologue-obsidian.png",
      tagline: "The Unseen Force of Time",
      description: "Monolithic, absolute, and silent. A specialized matte black carbon-carbon composite matrix that absorbs 99.8% of ambient light, illuminated only by stealth-gray tritium markers.",
      casingMaterial: "Void Carbon-Carbon Monolith",
      movementType: "Dark Matter Balanced Escapement",
      powerReserve: "600-Year Singularity Matrix",
      waterResistance: "1000m Chrono-Stabilized Depth",
      price: "$245,000",
      weight: "68 grams",
    },
  ];

  // States
  const [activeVariant, setActiveVariant] = useState<WatchVariant>(variants[0]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isReservedModalOpen, setIsReservedModalOpen] = useState(false);
  const [activeSpecTab, setActiveSpecTab] = useState<"movement" | "materials" | "dimensions">("movement");
  const [activeSpecDetail, setActiveSpecDetail] = useState<string | null>(null);
  const [reservedName, setReservedName] = useState("");
  const [reservedEmail, setReservedEmail] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // References for Mouse Movement 3D-effect on Hero Image
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      // Toggle navbar compact state
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Update scroll progress bar
      const progress = document.querySelector(".scroll-progress") as HTMLElement;
      if (progress) {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (window.scrollY / totalHeight) * 100;
        progress.style.width = `${scrollPercent}%`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    reveals.forEach((element) => observer.observe(element));
    return () => {
      reveals.forEach((element) => observer.unobserve(element));
    };
  }, []);

  // Handle Hero Image subtle 3D hover tracking
  const handleHeroMouseMove = (e: React.MouseEvent) => {
    const x = e.clientX / window.innerWidth - 0.5; // range: -0.5 to 0.5
    const y = e.clientY / window.innerHeight - 0.5; // range: -0.5 to 0.5
    setMousePos({ x, y });
  };

  const handleHeroMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  // Switch Variant helper
  const selectVariant = (id: string) => {
    const match = variants.find((v) => v.id === id);
    if (match) setActiveVariant(match);
  };

  // Form submission handler
  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reservedName || !reservedEmail) return;
    setBookingSuccess(true);
    setTimeout(() => {
      setIsReservedModalOpen(false);
      setBookingSuccess(false);
      setReservedName("");
      setReservedEmail("");
    }, 2500);
  };

  return (
    <div 
      className="relative min-h-screen bg-[#050505] text-white selection:bg-[#D4AF37] selection:text-black"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
    >
      {/* Background Cinematic Noise Grain */}
      <div className="bg-grain"></div>

      {/* Scroll Progress Bar */}
      <div className="scroll-progress"></div>

      {/* Glassmorphic Navbar */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 py-6 px-6 lg:px-16 ${isScrolled ? "glass-nav glass-nav-scrolled" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex tracking-[0.15em] font-serif transition-opacity hover:opacity-80 cursor-pointer text-2xl font-bold text-[#D4AF37]">
            <span>HOROLOGUE</span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-[10px] tracking-[0.25em] font-semibold uppercase text-zinc-400">
            <a href="#hero" className="text-white border-b-2 border-[#D4AF37] pb-1 font-bold">Collections</a>
            <a href="#customizer" className="hover:text-white transition-colors duration-300">Heritage</a>
            <a href="#mechanics" className="hover:text-white transition-colors duration-300">Mastery</a>
            <a href="#collection" className="hover:text-white transition-colors duration-300">Bespoke</a>
          </div>

          {/* Search, Bag, Profile Controls */}
          <div className="flex items-center gap-6">
            {/* Search Input Box */}
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="SEARCH"
                className="bg-transparent border border-zinc-800 focus:border-zinc-700 rounded-md px-3 py-1.5 text-[8px] tracking-[0.2em] font-bold outline-none w-36 text-zinc-300 placeholder-zinc-750 transition-colors"
              />
            </div>
            
            {/* Shopping Bag Icon */}
            <svg 
              onClick={() => setIsReservedModalOpen(true)}
              className="w-4.5 h-4.5 text-zinc-400 hover:text-[#D4AF37] transition-colors cursor-pointer" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>

            {/* Profile Icon */}
            <svg 
              className="w-4.5 h-4.5 text-zinc-400 hover:text-[#D4AF37] transition-colors cursor-pointer" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-16 overflow-hidden">
        
        {/* Cinematic Bokeh Background Elements */}
        <div className="absolute inset-0 bg-[#050505] pointer-events-none"></div>
        <div className="absolute top-[25%] left-[8%] w-48 h-48 rounded-full bg-[#D4AF37] opacity-[0.05] blur-[80px] animate-pulse"></div>
        <div className="absolute top-[15%] right-[12%] w-64 h-64 rounded-full bg-[#D4AF37] opacity-[0.04] blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-[20%] left-[20%] w-72 h-72 rounded-full bg-[#D4AF37] opacity-[0.03] blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-[35%] right-[15%] w-56 h-56 rounded-full bg-[#D4AF37] opacity-[0.05] blur-[90px] animate-pulse" style={{ animationDelay: '3s' }}></div>

        {/* Small Bokeh Lights Overlay (Simulating lens blur dots) */}
        <div className="absolute top-[30%] left-[18%] w-8 h-8 rounded-full bg-[#D4AF37] opacity-[0.12] blur-[8px] animate-pulse"></div>
        <div className="absolute top-[45%] right-[22%] w-12 h-12 rounded-full bg-[#D4AF37] opacity-[0.09] blur-[10px] animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute bottom-[40%] left-[30%] w-10 h-10 rounded-full bg-[#D4AF37] opacity-[0.08] blur-[12px] animate-pulse" style={{ animationDelay: '2.5s' }}></div>
        <div className="absolute bottom-[25%] right-[28%] w-6 h-6 rounded-full bg-[#D4AF37] opacity-[0.15] blur-[6px] animate-pulse" style={{ animationDelay: '0.5s' }}></div>

        {/* Main Massive Full-Width Background Watch Render */}
        <div 
          className="absolute inset-0 w-full h-full pointer-events-none select-none animate-float transition-transform duration-300 z-0"
          style={{
            transform: `rotateY(${mousePos.x * 6}deg) rotateX(${-mousePos.y * 6}deg) scale(1.15)`,
          }}
        >
          <div className={`w-full h-full relative opacity-[0.68] transition-all duration-1000 ${activeVariant.bgGlow}`}>
            <Image
              src={activeVariant.imagePath}
              alt={activeVariant.name}
              fill
              className="object-cover object-center"
              priority
            />
          </div>
        </div>

        {/* Immersive Center Content container (Front layer text) */}
        <div className="w-full max-w-5xl flex flex-col items-center justify-center relative z-10 h-[65vh] min-h-[450px]">
          {/* Centered Layered Text Contents */}
          <div className="relative z-20 flex flex-col items-center text-center px-6 max-w-3xl pointer-events-auto">
            
            {/* EST. 2124 Tagline */}
            <span className="text-[10px] sm:text-xs font-semibold tracking-[0.6em] text-[#D4AF37] uppercase mb-5 font-mono drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
              EST. 2124
            </span>

            {/* THE FUTURE OF TIME Title */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-extrabold tracking-normal text-white mb-10 leading-[1.05] drop-shadow-[0_8px_32px_rgba(0,0,0,0.9)]">
              THE FUTURE <br /> OF TIME
            </h1>

            {/* EXPLORE COLLECTION circular button */}
            <button
              onClick={() => {
                const el = document.getElementById("collection");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-32 sm:w-36 h-32 sm:h-36 rounded-full border border-white/20 hover:border-[#D4AF37] bg-black/50 backdrop-filter backdrop-blur-md flex items-center justify-center text-[9px] font-bold tracking-[0.25em] text-white uppercase transition-all duration-500 hover:scale-105 hover:bg-[#D4AF37]/5 hover:shadow-[0_0_40px_rgba(212,175,55,0.25)] group"
            >
              <span className="text-center px-4 leading-normal group-hover:text-[#D4AF37] transition-colors">
                Explore Collection
              </span>
            </button>

          </div>
        </div>

        {/* Downward Chevron Scroll Indicator */}
        <div 
          onClick={() => {
            const el = document.getElementById("customizer");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center justify-center cursor-pointer z-20 hover:text-[#D4AF37] transition-colors"
        >
          <svg className="w-5 h-5 text-zinc-500 animate-bounce hover:text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        {/* Cinematic bottom transition gradient */}
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none"></div>
      </section>

      {/* 2. Interactive Watch Customizer Section */}
      <section id="customizer" className="py-24 relative bg-[#050505] border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          
          {/* Specs highlights row (Transition from centered hero) */}
          <div className="max-w-5xl mx-auto w-full mb-24 border-t border-b border-zinc-900/60 bg-black/20 backdrop-blur-sm py-8 sm:py-10 relative z-10 reveal">
            <div className="grid grid-cols-3 gap-4 text-center">
              {/* Accuracy */}
              <div className="flex flex-col items-center justify-center">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold tracking-tight text-[#D4AF37] mb-2.5 leading-none">
                  0.001S
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase font-semibold text-zinc-500 font-sans">
                  Accuracy
                </span>
              </div>

              {/* Depth Rating */}
              <div className="flex flex-col items-center justify-center border-l border-zinc-900/60">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold tracking-tight text-[#D4AF37] mb-2.5 leading-none">
                  500m
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase font-semibold text-zinc-500 font-sans">
                  Depth Rating
                </span>
              </div>

              {/* Power Reserve */}
              <div className="flex flex-col items-center justify-center border-l border-zinc-900/60">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold tracking-tight text-[#D4AF37] mb-2.5 leading-none">
                  72h
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase font-semibold text-zinc-500 font-sans">
                  Power Reserve
                </span>
              </div>
            </div>
          </div>
          
          <div className="reveal flex flex-col items-center text-center mb-16">
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] font-semibold mb-3">BESPOKE CUSTOMIZATION</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-4">CONFIGURE YOUR HOROLOGUE</h2>
            <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visualizer Panel (Left 7 cols) */}
            <div className="reveal reveal-left lg:col-span-7 flex flex-col items-center justify-center bg-[#080808] border border-zinc-900/60 rounded-3xl p-8 sm:p-12 relative overflow-hidden h-[450px] sm:h-[550px] group">
              
              {/* Technical specs hud backdrop */}
              <div className="absolute inset-0 bg-grid-bg opacity-30 pointer-events-none"></div>
              <div className="absolute top-4 left-6 text-[8px] text-zinc-600 tracking-[0.3em] uppercase font-mono">HOROLOGUE // CUSTOMIZER HUD V.1.8</div>
              
              {/* Dynamic light shaft matching watch accent */}
              <div 
                className="absolute w-[200px] h-[350px] -top-1/4 rounded-full blur-[80px] opacity-15 pointer-events-none transition-all duration-1000"
                style={{ backgroundColor: activeVariant.accentHex }}
              ></div>

              {/* Dynamic Watch Rendering */}
              <div className={`relative w-[280px] sm:w-[350px] h-[280px] sm:h-[350px] flex items-center justify-center transition-all duration-700 ${activeVariant.bgGlow}`}>
                <Image
                  src={activeVariant.imagePath}
                  alt={activeVariant.name}
                  width={340}
                  height={340}
                  className="object-contain"
                />
              </div>

              {/* Display specifications values changing dynamically */}
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end border-t border-zinc-900 pt-4 text-left">
                <div>
                  <div className="text-[8px] uppercase tracking-wider text-zinc-500 font-mono mb-1">Casing Core</div>
                  <div className="text-xs font-semibold text-zinc-200 tracking-wide">{activeVariant.casingMaterial}</div>
                </div>
                <div className="text-right">
                  <div className="text-[8px] uppercase tracking-wider text-zinc-500 font-mono mb-1">Valuation</div>
                  <div className={`text-sm font-bold tracking-widest ${activeVariant.accentColor}`}>{activeVariant.price}</div>
                </div>
              </div>
            </div>

            {/* Customization Control Panel (Right 5 cols) */}
            <div className="reveal reveal-right delay-200 lg:col-span-5 flex flex-col justify-center text-left">
              <span className="text-[9px] uppercase tracking-[0.35em] text-[#D4AF37] font-semibold mb-2">Configure Casing</span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight mb-4">{activeVariant.name}</h3>
              <p className="text-zinc-400 text-xs sm:text-sm leading-7 mb-8 font-light">
                {activeVariant.description}
              </p>

              {/* Metals Selector Buttons */}
              <div className="mb-8">
                <span className="text-[9px] uppercase tracking-widest text-zinc-500 font-mono block mb-4">Metal Ionization Core</span>
                <div className="flex gap-4">
                  {variants.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => selectVariant(v.id)}
                      className={`relative flex items-center justify-center p-1 rounded-full transition-all duration-300 border-2 ${
                        activeVariant.id === v.id ? "scale-110" : "opacity-60 hover:opacity-100"
                      }`}
                      style={{ 
                        borderColor: activeVariant.id === v.id ? v.accentHex : "rgba(255,255,255,0.06)",
                        backgroundColor: "rgba(5,5,5,0.8)"
                      }}
                      title={v.name}
                    >
                      {/* Metallic interior representation */}
                      <span 
                        className="w-10 h-10 rounded-full block border border-white/5"
                        style={{
                          background: v.id === "gold" 
                            ? "linear-gradient(135deg, #e3c46b 0%, #D4AF37 50%, #aa7c11 100%)" 
                            : v.id === "rose" 
                            ? "linear-gradient(135deg, #f7dbe3 0%, #E5C1CD 50%, #b2939c 100%)" 
                            : "linear-gradient(135deg, #4f5254 0%, #1f2021 50%, #0d0e0f 100%)"
                        }}
                      ></span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Customizer Specs Grid */}
              <div className="grid grid-cols-2 gap-4 border-t border-zinc-900 pt-6 mb-8 text-left">
                <div>
                  <div className="text-[8px] uppercase tracking-widest text-zinc-500 font-mono mb-1">Escapement</div>
                  <div className="text-xs font-semibold text-zinc-200 truncate">{activeVariant.movementType}</div>
                </div>
                <div>
                  <div className="text-[8px] uppercase tracking-widest text-zinc-500 font-mono mb-1">Power Cell</div>
                  <div className="text-xs font-semibold text-zinc-200">{activeVariant.powerReserve}</div>
                </div>
                <div className="mt-2">
                  <div className="text-[8px] uppercase tracking-widest text-zinc-500 font-mono mb-1">Depth Gauge</div>
                  <div className="text-xs font-semibold text-zinc-200">{activeVariant.waterResistance}</div>
                </div>
                <div className="mt-2">
                  <div className="text-[8px] uppercase tracking-widest text-zinc-500 font-mono mb-1">Commission status</div>
                  <div className="text-xs font-semibold text-[#D4AF37]">Available (1 of 3)</div>
                </div>
              </div>

              {/* Action */}
              <button 
                onClick={() => setIsReservedModalOpen(true)}
                className="btn-gold py-4 rounded-xl text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-3 w-full"
              >
                <span>Reserve {activeVariant.name}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mechanics & Craftsmanship Section (Grid Layout with Exploded View details) */}
      <section id="mechanics" className="py-24 relative bg-[#080808] border-t border-zinc-900 overflow-hidden">
        {/* Subtle grid elements */}
        <div className="absolute inset-0 bg-grid-bg opacity-10 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10">
          
          <div className="reveal flex flex-col items-center text-center mb-16">
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] font-semibold mb-3">MECHANICAL SUPREMACY</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-4">THE HOROLOGUE CALIBER</h2>
            <p className="text-zinc-400 text-sm font-light max-w-lg mt-2">
              Deep-dive into the architectural subatomic layers of the Horologue movement. Click on the grid modules below to inspect our quantum-stable craft.
            </p>
            <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mt-4"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Microscopic Spec Info (Left 4 cols) */}
            <div className="reveal reveal-left lg:col-span-4 flex flex-col gap-6">
              
              {/* Tab Selector Card */}
              <div className="bg-[#050505] border border-zinc-900 p-6 rounded-2xl flex flex-col gap-4 text-left">
                <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-mono">SPECIFICATION SUITE</span>
                
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => {
                      setActiveSpecTab("movement");
                      setActiveSpecDetail("Our custom Chrono-Gravitational movement integrates an active subatomic oscillator. Using dark energy, it completely offsets the effect of terrestrial gravity on dial precision, maintaining absolute accuracy under any orientation.");
                    }}
                    className={`w-full text-left py-3 px-4 rounded-xl text-xs uppercase tracking-widest transition-all duration-300 font-semibold ${
                      activeSpecTab === "movement" 
                        ? "bg-[#D4AF37]/10 text-[#D4AF37] border-l-2 border-[#D4AF37] pl-5" 
                        : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40"
                    }`}
                  >
                    1. Quantum Movement
                  </button>

                  <button
                    onClick={() => {
                      setActiveSpecTab("materials");
                      setActiveSpecDetail("The structural core consists of space-grade Void Carbon matrices, layered at a molecular level with high-purity electro-ionized metals. It provides infinite durability while remaining entirely weightless on the wrist.");
                    }}
                    className={`w-full text-left py-3 px-4 rounded-xl text-xs uppercase tracking-widest transition-all duration-300 font-semibold ${
                      activeSpecTab === "materials" 
                        ? "bg-[#D4AF37]/10 text-[#D4AF37] border-l-2 border-[#D4AF37] pl-5" 
                        : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40"
                    }`}
                  >
                    2. Space-Grade Materials
                  </button>

                  <button
                    onClick={() => {
                      setActiveSpecTab("dimensions");
                      setActiveSpecDetail("Featuring a balanced 42mm radial matrix with an ultrathin 11.2mm profiles. The dial has three layers of double-domed anti-reflective sapphire crystal, giving a stunning dimensional depth under varying rim lights.");
                    }}
                    className={`w-full text-left py-3 px-4 rounded-xl text-xs uppercase tracking-widest transition-all duration-300 font-semibold ${
                      activeSpecTab === "dimensions" 
                        ? "bg-[#D4AF37]/10 text-[#D4AF37] border-l-2 border-[#D4AF37] pl-5" 
                        : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40"
                    }`}
                  >
                    3. Dimensions & Dial
                  </button>
                </div>
              </div>

              {/* Dynamic Text block */}
              <div className="bg-[#050505] border border-zinc-900 p-6 rounded-2xl flex-1 flex flex-col justify-between text-left">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-zinc-500 font-mono block mb-3">SYSTEM REPORT</span>
                  <p className="text-zinc-300 text-xs sm:text-sm leading-7 font-light">
                    {activeSpecDetail || "Our custom Chrono-Gravitational movement integrates an active subatomic oscillator. Using dark energy, it completely offsets the effect of terrestrial gravity on dial precision, maintaining absolute accuracy under any orientation."}
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-3 text-zinc-500 text-[10px] font-mono">
                  <span className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse"></span>
                  <span>CALIBER TELEMETRY ACTIVE // 100% CALIBRATED</span>
                </div>
              </div>
            </div>

            {/* High-fidelity Centerpiece Exploded Movement (Center 5 cols) */}
            <div className="reveal reveal-fade lg:col-span-5 bg-[#050505] border border-zinc-900 rounded-2xl p-8 flex flex-col items-center justify-center relative overflow-hidden h-[500px] lg:h-auto group">
              <div className="absolute inset-0 bg-radial-gradient from-zinc-900/40 to-transparent pointer-events-none"></div>

              {/* Rotating glowing mechanical background */}
              <div className="absolute w-[240px] sm:w-[350px] h-[240px] sm:h-[350px] border border-zinc-900 rounded-full flex items-center justify-center animate-slow-spin">
                <div className="absolute w-[180px] h-[180px] border border-zinc-800/40 rounded-full border-dashed"></div>
              </div>

              {/* The Movement Asset */}
              <div className="relative w-[280px] sm:w-[340px] h-[280px] sm:h-[340px] flex items-center justify-center z-10 transition-transform duration-700 group-hover:scale-105 filter drop-shadow(0 15px 40px rgba(0,0,0,0.8))">
                <Image
                  src="/horologue-movement.png"
                  alt="Horologue Movement Mechanical Exploded View"
                  width={340}
                  height={340}
                  className="object-contain"
                />
              </div>

              {/* Interactive Micro Exploded Hotspots */}
              <div className="absolute top-[35%] left-[20%] z-20 flex flex-col items-center group/dot cursor-pointer">
                <div className="w-3 h-3 bg-[#D4AF37] rounded-full border border-black animate-ping absolute"></div>
                <div className="w-3 h-3 bg-[#D4AF37] rounded-full border-2 border-white relative z-10"></div>
                <div className="absolute top-5 bg-black/80 backdrop-blur-md border border-zinc-800 px-3 py-1 rounded text-[8px] text-zinc-400 tracking-wider whitespace-nowrap opacity-0 group-hover/dot:opacity-100 transition-opacity duration-300 pointer-events-none">
                  Quantum Coils
                </div>
              </div>

              <div className="absolute bottom-[28%] right-[25%] z-20 flex flex-col items-center group/dot2 cursor-pointer">
                <div className="w-3 h-3 bg-[#D4AF37] rounded-full border border-black animate-ping absolute"></div>
                <div className="w-3 h-3 bg-[#D4AF37] rounded-full border-2 border-white relative z-10"></div>
                <div className="absolute top-5 bg-black/80 backdrop-blur-md border border-zinc-800 px-3 py-1 rounded text-[8px] text-zinc-400 tracking-wider whitespace-nowrap opacity-0 group-hover/dot2:opacity-100 transition-opacity duration-300 pointer-events-none">
                  Dark Matter Escapement
                </div>
              </div>

              <div className="absolute top-4 left-6 text-[8px] text-zinc-500 font-mono tracking-widest">ACTIVE MECHANICS VIEW</div>
            </div>

            {/* Mechanics Highlight Grid (Right 3 cols) */}
            <div className="reveal reveal-right lg:col-span-3 flex flex-col gap-4">
              
              <div className="bg-[#050505] border border-zinc-900 p-6 rounded-2xl text-left flex-1 flex flex-col justify-between hover:border-zinc-800 transition-colors">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4 text-[#D4AF37]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <h4 className="text-sm font-semibold tracking-wider uppercase mb-2">Tachyonic Lock</h4>
                  <p className="text-zinc-400 text-xs leading-6 font-light">
                    Locks the crystal matrix into high frequencies, ensuring dial oscillations remain immune to radio interference.
                  </p>
                </div>
                <span className="text-[9px] text-[#D4AF37] font-mono tracking-widest mt-4 uppercase">120KHz Frequency</span>
              </div>

              <div className="bg-[#050505] border border-zinc-900 p-6 rounded-2xl text-left flex-1 flex flex-col justify-between hover:border-zinc-800 transition-colors">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4 text-[#D4AF37]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h4 className="text-sm font-semibold tracking-wider uppercase mb-2">Subatomic Cell</h4>
                  <p className="text-zinc-400 text-xs leading-6 font-light">
                    Generates constant energy decay currents with 500-year half-life cycles. Unmatched kinetic storage.
                  </p>
                </div>
                <span className="text-[9px] text-[#D4AF37] font-mono tracking-widest mt-4 uppercase">Zero Recharge System</span>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 4. Brand Story / Heritage Timeline Section (NEW!) */}
      <section id="heritage" className="py-24 relative bg-[#050505] border-t border-zinc-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          
          <div className="reveal flex flex-col items-center text-center mb-20">
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] font-semibold mb-3">TEMPORAL HERITAGE</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-4">THE CHRONOLOGICAL STORY</h2>
            <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
          </div>

          <div className="relative max-w-4xl mx-auto py-12">
            
            {/* Center Timeline Line */}
            <div className="absolute left-[8%] md:left-1/2 top-0 h-full w-[1px] bg-zinc-900 -translate-x-1/2 pointer-events-none">
              {/* Glowing animated pulse core */}
              <div className="absolute top-1/4 h-20 w-[1px] bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent animate-pulse"></div>
            </div>

            {/* Node 1 */}
            <div className="reveal relative grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 text-left items-start md:items-center">
              <div className="flex md:justify-end md:pr-16 order-2 md:order-1 pl-[15%] md:pl-0">
                <div className="max-w-md">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37] font-semibold block mb-1">Geneva Accelerator Labs</span>
                  <h4 className="text-lg font-serif font-bold text-white tracking-wide mb-3">THE GRAVITATIONAL THEOREM</h4>
                  <p className="text-zinc-500 text-xs sm:text-sm leading-7 font-light">
                    The fundamental isolation equation is drafted. Physicists at the High-Energy laboratories isolate micro-escapements from localized planetary gravitational pull, achieving zero-drift drift accuracy.
                  </p>
                </div>
              </div>
              <div className="absolute left-[8%] md:left-1/2 -translate-x-1/2 top-1.5 w-4 h-4 rounded-full bg-black border-2 border-[#D4AF37] flex items-center justify-center z-10 shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full"></div>
              </div>
              <div className="flex pl-[15%] md:pl-16 order-1 md:order-2">
                <span className="text-5xl sm:text-7xl font-serif font-extrabold text-zinc-900 tracking-tighter hover:text-zinc-800 transition-colors">
                  2098
                </span>
              </div>
            </div>

            {/* Node 2 */}
            <div className="reveal relative grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 text-left items-start md:items-center">
              <div className="flex justify-start pl-[15%] md:pl-16 order-2">
                <div className="max-w-md">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37] font-semibold block mb-1">Oscillation Discovery</span>
                  <h4 className="text-lg font-serif font-bold text-white tracking-wide mb-3">THE SUBATOMIC ESCAPEMENT</h4>
                  <p className="text-zinc-500 text-xs sm:text-sm leading-7 font-light">
                    Mechanical balance wheels are retired. Horologue engineers integrate a quantum-locked dark matter decay cell, creating 120,000 cycles per second immune to external physical decay.
                  </p>
                </div>
              </div>
              <div className="absolute left-[8%] md:left-1/2 -translate-x-1/2 top-1.5 w-4 h-4 rounded-full bg-black border-2 border-[#D4AF37] flex items-center justify-center z-10 shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full"></div>
              </div>
              <div className="flex md:justify-end md:pr-16 pl-[15%] md:pl-0 order-1">
                <span className="text-5xl sm:text-7xl font-serif font-extrabold text-zinc-900 tracking-tighter hover:text-zinc-800 transition-colors">
                  2112
                </span>
              </div>
            </div>

            {/* Node 3 */}
            <div className="reveal relative grid grid-cols-1 md:grid-cols-2 gap-8 text-left items-start md:items-center">
              <div className="flex md:justify-end md:pr-16 order-2 md:order-1 pl-[15%] md:pl-0">
                <div className="max-w-md">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37] font-semibold block mb-1">Prototype Launch</span>
                  <h4 className="text-lg font-serif font-bold text-white tracking-wide mb-3">CALIBER V.9 GENEVA COMMISSION</h4>
                  <p className="text-zinc-500 text-xs sm:text-sm leading-7 font-light">
                    The Chronos-Stabilized masterpiece is released. Merging space-grade matte Void Carbon with molecular 24k gold, three unique prototype references are officially authorized for collector allocation.
                  </p>
                </div>
              </div>
              <div className="absolute left-[8%] md:left-1/2 -translate-x-1/2 top-1.5 w-4 h-4 rounded-full bg-black border-2 border-[#D4AF37] flex items-center justify-center z-10 shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full"></div>
              </div>
              <div className="flex pl-[15%] md:pl-16 order-1 md:order-2">
                <span className="text-5xl sm:text-7xl font-serif font-extrabold text-zinc-900 tracking-tighter hover:text-zinc-800 transition-colors">
                  2124
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Product Catalog/Collection Showcase (3D depth Cards) */}
      <section id="collection" className="py-24 relative bg-[#080808] border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          
          <div className="reveal flex flex-col items-center text-center mb-16">
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] font-semibold mb-3">THE PERPETUAL COLLECTION</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-4">CHOOSE YOUR MONOLITH</h2>
            <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch perspective-1000">
            {variants.map((v, i) => (
              <div 
                key={v.id} 
                className={`reveal ${i === 0 ? "" : i === 1 ? "delay-200" : "delay-400"} bg-[#050505] border border-zinc-900/60 rounded-3xl p-8 flex flex-col justify-between text-left card-3d preserve-3d group cursor-pointer`}
                onClick={() => selectVariant(v.id)}
              >
                {/* Watch Image with accent glow backdrop on card hover */}
                <div>
                  <div className="flex items-center justify-between mb-8 border-b border-zinc-900 pb-4">
                    <span className="text-[8px] uppercase tracking-widest text-zinc-500 font-mono">Caliber 0{v.id === 'gold' ? '1' : v.id === 'rose' ? '2' : '3'}</span>
                    <span className={`text-[9px] tracking-widest uppercase font-semibold py-1 px-3.5 rounded-full bg-zinc-900 border border-zinc-850 ${v.accentColor}`}>
                      Prototype
                    </span>
                  </div>

                  <div className="h-[250px] flex items-center justify-center relative mb-8 select-none transition-transform duration-500 group-hover:scale-105">
                    {/* Shadow Accent Glow behind watch */}
                    <div className={`absolute w-[160px] h-[160px] rounded-full blur-[40px] opacity-10 transition-opacity duration-500 group-hover:opacity-20 ${
                      v.id === 'gold' ? 'bg-[#D4AF37]' : v.id === 'rose' ? 'bg-[#E5C1CD]' : 'bg-white'
                    }`}></div>
                    
                    <div className={`w-[200px] h-[200px] flex items-center justify-center ${v.bgGlow}`}>
                      <Image
                        src={v.imagePath}
                        alt={v.name}
                        width={200}
                        height={200}
                        className="object-contain"
                      />
                    </div>
                  </div>

                  <h3 className="text-xl font-serif font-bold tracking-tight mb-2 group-hover:text-[#D4AF37] transition-colors">{v.name}</h3>
                  <div className="text-[10px] tracking-[0.2em] uppercase text-[#D4AF37] font-semibold mb-4">{v.tagline}</div>
                  
                  <p className="text-zinc-400 text-xs leading-6 font-light mb-8">
                    {v.description.substring(0, 115)}...
                  </p>
                </div>

                <div>
                  <div className="flex justify-between items-center border-t border-zinc-900 pt-6 mb-6">
                    <div>
                      <div className="text-[8px] text-zinc-500 uppercase tracking-widest font-mono">VALUATION</div>
                      <div className="text-lg font-bold tracking-widest text-white mt-0.5">{v.price}</div>
                    </div>
                    <div>
                      <div className="text-[8px] text-zinc-500 uppercase tracking-widest font-mono text-right">WEIGHT</div>
                      <div className="text-sm font-medium text-zinc-300 mt-0.5 text-right">{v.weight}</div>
                    </div>
                  </div>

                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      selectVariant(v.id);
                      setIsReservedModalOpen(true);
                    }}
                    className="w-full btn-outline py-3.5 rounded-xl text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37]/5 transition-all"
                  >
                    <span>Secure Booking</span>
                    <svg className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#D4AF37] group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Curator Endorsements/Testimonials Section (NEW!) */}
      <section id="testimonials" className="py-28 relative bg-[#050505] border-t border-zinc-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 text-center">
          
          <div className="reveal flex flex-col items-center text-center mb-16">
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] font-semibold mb-3">CURATOR REVIEWS</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-4">THE VOICE OF PRESTIGE</h2>
            <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10 max-w-5xl mx-auto text-left">
            
            {/* Quote 1 */}
            <div className="reveal reveal-left bg-[#080808] border border-zinc-900 p-8 rounded-3xl flex flex-col justify-between hover:border-zinc-800 transition-colors duration-400 relative">
              <span className="text-5xl font-serif text-zinc-800 absolute top-4 left-6 pointer-events-none select-none">“</span>
              <p className="text-zinc-300 text-sm leading-8 font-light italic pl-4 mb-8 pt-4">
                Horologue is not merely a timepiece. It is a stabilized coordinate in the infinite canvas of the cosmos. A beautiful, rim-lit deconstruction on the wrist. Wearing the Void composite carbon core feels like possessing a fragment of absolute physical mastery.
              </p>
              <div className="border-t border-zinc-900 pt-4 flex items-center justify-between">
                <div>
                  <div className="text-xs font-serif font-bold text-white tracking-widest">VANCE VARON</div>
                  <div className="text-[8px] text-[#D4AF37] uppercase tracking-widest font-semibold mt-0.5">Orbital Fleet Commander // Sector 9</div>
                </div>
                <span className="text-[9px] text-zinc-600 font-mono">EST. ALLOCATION 012</span>
              </div>
            </div>

            {/* Quote 2 */}
            <div className="reveal reveal-right delay-200 bg-[#080808] border border-zinc-900 p-8 rounded-3xl flex flex-col justify-between hover:border-zinc-800 transition-colors duration-400 relative">
              <span className="text-5xl font-serif text-zinc-800 absolute top-4 left-6 pointer-events-none select-none">“</span>
              <p className="text-zinc-300 text-sm leading-8 font-light italic pl-4 mb-8 pt-4">
                The weightlessness, the high-contrast golden rim glow, and the slow oscillation of the dark matter balance escapement... it feels like wearing the future itself. It elevates e-commerce and editorial horology into an immersive art museum experience.
              </p>
              <div className="border-t border-zinc-900 pt-4 flex items-center justify-between">
                <div>
                  <div className="text-xs font-serif font-bold text-white tracking-widest">ELARA SOV</div>
                  <div className="text-[8px] text-[#D4AF37] uppercase tracking-widest font-semibold mt-0.5">Chief Curator // Louvre Neo Geneva</div>
                </div>
                <span className="text-[9px] text-zinc-600 font-mono">EST. ALLOCATION 008</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. Minimalist Premium Editorial Footer */}
      <footer className="py-24 bg-[#030303] border-t border-zinc-900 text-left relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10">
          
          {/* Logo & Manifesto */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <div className="flex tracking-[0.15em] font-serif mb-6 text-2xl font-bold text-[#D4AF37]">
                <span>HOROLOGUE</span>
              </div>
              <p className="text-zinc-500 text-xs sm:text-sm leading-7 max-w-sm font-light mb-8">
                We craft timepieces that exist at the intersections of absolute physics and subatomic visual splendor. Manufactured under strict laboratory constraints in Geneva, Switzerland.
              </p>
            </div>
            <div className="text-[10px] text-zinc-600 font-mono tracking-wider">
              &copy; {new Date().getFullYear()} HOROLOGUE LABS SA. ALL RIGHTS RESERVED.
            </div>
          </div>

          {/* Links 1 */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-mono font-semibold">NAVIGATION</span>
            <div className="flex flex-col gap-2.5 text-xs text-zinc-400 font-light">
              <a href="#hero" className="hover:text-white transition-colors">Overview</a>
              <a href="#customizer" className="hover:text-white transition-colors">Heritage</a>
              <a href="#mechanics" className="hover:text-white transition-colors">Mastery</a>
              <a href="#collection" className="hover:text-white transition-colors">Bespoke</a>
            </div>
          </div>

          {/* Links 2 */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-mono font-semibold">LABS TELEMETRY</span>
            <div className="flex flex-col gap-2.5 text-xs text-zinc-400 font-light">
              <span className="cursor-pointer hover:text-white transition-colors">Quantum Stabilization</span>
              <span className="cursor-pointer hover:text-white transition-colors">Decay Calibration</span>
              <span className="cursor-pointer hover:text-white transition-colors">Geneva Cleanroom</span>
              <span className="cursor-pointer hover:text-white transition-colors">Reserve allocation</span>
            </div>
          </div>

          {/* Newsletter Subscribe */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-mono font-semibold">SECURE CORRESPONDENCE</span>
            <p className="text-zinc-500 text-xs leading-6 font-light">
              Subscribe to obtain sub-orbital development reports and upcoming caliber commissions.
            </p>
            
            <div className="flex flex-col gap-2 mt-2">
              <input
                type="email"
                placeholder="Correspondent Email"
                className="bg-[#080808] border border-zinc-900 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-xs outline-none text-zinc-300 placeholder-zinc-700 tracking-wide transition-colors"
              />
              <button className="btn-gold py-3 px-4 rounded-xl text-[10px] tracking-widest uppercase font-semibold">
                Authorize Transmissions
              </button>
            </div>
          </div>
        </div>

        {/* Holographic grids inside footer */}
        <div className="absolute inset-0 bg-grid-bg opacity-[0.03] pointer-events-none"></div>
      </footer>

      {/* 8. Dynamic Glassmorphic Booking Drawer / Modal */}
      {isReservedModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Modal Backdrop Blur */}
          <div 
            onClick={() => setIsReservedModalOpen(false)}
            className="absolute inset-0 bg-black/85 backdrop-blur-xl transition-all"
          ></div>

          {/* Modal Main container */}
          <div className="bg-[#080808] border border-zinc-800/80 max-w-lg w-full rounded-3xl p-8 relative z-10 text-left shadow-2xl filter drop-shadow(0 0 50px rgba(0,0,0,0.5))">
            
            {/* Exploded visual accent glow */}
            <div className="absolute -top-1/4 -right-1/4 w-[250px] h-[250px] bg-[#D4AF37] rounded-full blur-[90px] opacity-10 pointer-events-none"></div>
            
            {/* Close Button */}
            <button 
              onClick={() => setIsReservedModalOpen(false)}
              className="absolute top-6 right-6 text-zinc-400 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {bookingSuccess ? (
              <div className="py-12 flex flex-col items-center justify-center text-center animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 animate-pulse">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-serif font-bold tracking-tight mb-2">ALLOCATION AUTHORIZED</h3>
                <p className="text-zinc-500 text-xs tracking-widest font-mono uppercase mb-1">Telemetry ID: HOR-{Math.floor(100000 + Math.random() * 900000)}</p>
                <p className="text-zinc-400 text-xs leading-6 max-w-sm mt-3 font-light">
                  Your secure correspondence has been registered. An allocation concierge will establish contact via sub-orbital email within 12 standard hours.
                </p>
              </div>
            ) : (
              <div className="animate-fade-in">
                <span className="text-[8px] font-mono tracking-[0.4em] uppercase text-[#D4AF37] block mb-2">Secure Allocation Request</span>
                <h3 className="text-2xl font-serif font-bold tracking-tight mb-4">RESERVE {activeVariant.name.toUpperCase()}</h3>
                
                {/* Watch Summary Mini Row */}
                <div className="flex items-center gap-4 bg-[#050505] border border-zinc-900 p-4 rounded-2xl mb-6">
                  <div className="w-16 h-16 rounded-xl bg-zinc-900 border border-zinc-850 p-2 flex items-center justify-center select-none">
                    <div className="w-[50px] h-[50px] relative">
                      <Image
                        src={activeVariant.imagePath}
                        alt={activeVariant.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="text-[9px] uppercase tracking-wider text-zinc-500 font-mono">Commission Prototype</div>
                    <div className="text-sm font-semibold text-zinc-200">{activeVariant.name}</div>
                    <div className="text-xs font-bold text-[#D4AF37] mt-0.5 tracking-wider">{activeVariant.price}</div>
                  </div>
                </div>

                <p className="text-zinc-400 text-xs leading-6 mb-6 font-light">
                  A high-fidelity prototype will be reserved in your name. We require your correspondent authorization to generate a secure allocation index.
                </p>

                {/* Form */}
                <form onSubmit={handleBooking} className="flex flex-col gap-4 text-left">
                  <div>
                    <label className="block text-[8px] text-zinc-500 uppercase tracking-widest font-mono mb-2">Correspondent Full Name</label>
                    <input
                      type="text"
                      required
                      value={reservedName}
                      onChange={(e) => setReservedName(e.target.value)}
                      placeholder="e.g. Captain Vance Varon"
                      className="w-full bg-zinc-950 border border-zinc-900 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-xs outline-none text-zinc-300 placeholder-zinc-850 tracking-wide transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[8px] text-zinc-500 uppercase tracking-widest font-mono mb-2">Correspondent Secure Email</label>
                    <input
                      type="email"
                      required
                      value={reservedEmail}
                      onChange={(e) => setReservedEmail(e.target.value)}
                      placeholder="e.g. vance@aurora.star"
                      className="w-full bg-zinc-950 border border-zinc-900 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-xs outline-none text-zinc-300 placeholder-zinc-850 tracking-wide transition-colors"
                    />
                  </div>

                  <div className="mt-4 flex gap-4">
                    <button
                      type="button"
                      onClick={() => setIsReservedModalOpen(false)}
                      className="flex-1 btn-outline py-4 rounded-xl text-xs uppercase tracking-widest font-semibold text-center"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 btn-gold py-4 rounded-xl text-xs uppercase tracking-widest font-semibold"
                    >
                      Authorize Reserve
                    </button>
                  </div>
                </form>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
