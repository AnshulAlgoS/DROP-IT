import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Play } from "lucide-react";
import smartBinHero from "@/assets/smart-bin-hero.png";

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const binRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial state
      gsap.set([headlineRef.current, subtextRef.current, buttonsRef.current], {
        opacity: 0,
        y: 50,
      });
      gsap.set(binRef.current, { opacity: 0, scale: 0.8, y: 100 });

      // Animate headline word by word
      const words = headlineRef.current?.querySelectorAll(".word");
      
      const tl = gsap.timeline({ delay: 0.3 });
      
      tl.to(binRef.current, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1,
        ease: "back.out(1.2)",
      })
      .to(words, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
      }, "-=0.5")
      .to(subtextRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
      }, "-=0.3")
      .to(buttonsRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
      }, "-=0.3");

      // Floating bin animation on scroll
      gsap.to(binRef.current, {
        rotateY: 15,
        rotateX: -5,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Breathing animation for the bin
      gsap.to(binRef.current, {
        y: -15,
        duration: 3,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const headlineWords = ["Recycle", "Smarter.", "Not", "Harder."];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-orange-200/30 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-peach-200/40 blur-3xl" />
        <div className="absolute top-1/2 left-1/4 w-48 h-48 rounded-full bg-sage-200/30 blur-3xl" />
      </div>

      <div className="section-container relative z-10 flex flex-col lg:flex-row items-center justify-between min-h-screen py-20 gap-12">
        {/* Content */}
        <div className="flex-1 max-w-2xl text-center lg:text-left pt-20 lg:pt-0">
          <h1
            ref={headlineRef}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          >
            {headlineWords.map((word, index) => (
              <span
                key={index}
                className={`word inline-block mr-4 ${
                  index < 2 ? "gradient-text" : "text-foreground"
                }`}
                style={{ opacity: 0, transform: "translateY(30px)" }}
              >
                {word}
              </span>
            ))}
          </h1>

          <p
            ref={subtextRef}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0"
          >
            An AI-powered recycling experience you can trust and enjoy. Making
            e-waste disposal effortless for everyone.
          </p>

          <div ref={buttonsRef} className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <button className="btn-hero-primary flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Find Nearest Bin
            </button>
            <button className="btn-hero-secondary flex items-center gap-2">
              <Play className="w-5 h-5" />
              See How It Works
            </button>
          </div>

          {/* Stats */}
          <div className="mt-12 flex gap-8 justify-center lg:justify-start">
            {[
              { value: "50K+", label: "Items Recycled" },
              { value: "120+", label: "Smart Bins" },
              { value: "98%", label: "Accuracy" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-display text-2xl md:text-3xl font-bold text-orange-500">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 3D Bin Visual */}
        <div
          ref={binRef}
          className="flex-1 flex justify-center items-center perspective-1000"
        >
          <div className="relative preserve-3d">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-orange-400/20 blur-3xl rounded-full scale-75" />
            
            {/* Bin image */}
            <img
              src={smartBinHero}
              alt="Smart Recycling Bin"
              className="relative w-80 md:w-96 lg:w-[450px] drop-shadow-2xl"
            />
            
            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 floating-card px-4 py-2 text-sm font-medium">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sage-400 animate-pulse" />
                Online
              </span>
            </div>
            
            <div className="absolute -bottom-4 -left-4 floating-card px-4 py-2">
              <span className="text-sm font-medium">AI Powered</span>
              <div className="text-xs text-muted-foreground">Smart Detection</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-sm text-muted-foreground">Scroll to explore</span>
        <div className="w-6 h-10 rounded-full border-2 border-orange-300 flex justify-center pt-2">
          <div className="w-1.5 h-3 rounded-full bg-orange-400 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
