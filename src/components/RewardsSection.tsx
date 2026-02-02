import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Leaf, Zap, Award, ToggleLeft, ToggleRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  {
    value: 12500,
    suffix: "kg",
    label: "CO₂ Saved",
    icon: Leaf,
    color: "sage",
  },
  {
    value: 8750,
    suffix: "kWh",
    label: "Energy Conserved",
    icon: Zap,
    color: "orange",
  },
  {
    value: 2340,
    suffix: "",
    label: "Rewards Earned",
    icon: Award,
    color: "peach",
  },
];

const RewardsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const countersRef = useRef<(HTMLDivElement | null)[]>([]);
  const [viewMode, setViewMode] = useState<"value" | "impact">("impact");

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate counters on scroll
      countersRef.current.forEach((counter, index) => {
        if (!counter) return;

        const valueEl = counter.querySelector(".counter-value");
        const targetValue = stats[index].value;

        // Fade in card
        gsap.fromTo(
          counter,
          { opacity: 0, y: 50, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: "power3.out",
            delay: index * 0.15,
            scrollTrigger: {
              trigger: counter,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Count up animation
        ScrollTrigger.create({
          trigger: counter,
          start: "top 80%",
          onEnter: () => {
            gsap.fromTo(
              { val: 0 },
              { val: targetValue },
              {
                val: targetValue,
                duration: 2,
                ease: "power2.out",
                onUpdate: function () {
                  if (valueEl) {
                    valueEl.textContent = Math.floor(this.targets()[0].val).toLocaleString();
                  }
                },
              }
            );
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-background">
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-sage-100 text-sage-500 text-sm font-medium mb-4">
            Your Impact
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Make recycling <span className="gradient-text">rewarding</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Every item you recycle contributes to a greener planet—and earns you rewards.
          </p>

          {/* View toggle */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <span
              className={`text-sm font-medium transition-colors ${
                viewMode === "value" ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              ₹ Value
            </span>
            <button
              onClick={() => setViewMode(viewMode === "value" ? "impact" : "value")}
              className="relative w-14 h-8 rounded-full bg-orange-100 transition-colors"
            >
              <div
                className={`absolute top-1 w-6 h-6 rounded-full bg-orange-500 transition-all ${
                  viewMode === "impact" ? "left-7" : "left-1"
                }`}
              />
            </button>
            <span
              className={`text-sm font-medium transition-colors ${
                viewMode === "impact" ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              Planet Impact
            </span>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              ref={(el) => (countersRef.current[index] = el)}
              className="floating-card p-8 text-center relative overflow-hidden group"
            >
              {/* Background decoration */}
              <div
                className={`absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-10 transition-transform group-hover:scale-150 ${
                  stat.color === "sage"
                    ? "bg-sage-400"
                    : stat.color === "orange"
                    ? "bg-orange-400"
                    : "bg-orange-300"
                }`}
              />

              {/* Icon */}
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 ${
                  stat.color === "sage"
                    ? "bg-sage-100"
                    : stat.color === "orange"
                    ? "bg-orange-100"
                    : "bg-peach-100"
                }`}
              >
                <stat.icon
                  className={`w-8 h-8 ${
                    stat.color === "sage"
                      ? "text-sage-500"
                      : stat.color === "orange"
                      ? "text-orange-500"
                      : "text-orange-400"
                  }`}
                />
              </div>

              {/* Value */}
              <div className="mb-2">
                <span className="counter-value font-display text-5xl font-bold">0</span>
                <span className="font-display text-2xl font-bold text-muted-foreground ml-1">
                  {stat.suffix}
                </span>
              </div>

              {/* Label */}
              <p className="text-muted-foreground font-medium">{stat.label}</p>

              {/* Progress ring */}
              <svg className="absolute bottom-4 right-4 w-12 h-12 -rotate-90 opacity-20">
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  className="text-orange-200"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeDasharray="125.6"
                  strokeDashoffset="31.4"
                  className="text-orange-400"
                />
              </svg>
            </div>
          ))}
        </div>

        {/* Motivational message */}
        <div className="mt-16 text-center glass-card max-w-2xl mx-auto">
          <p className="text-xl font-display font-bold mb-2">
            🌍 You're making a difference
          </p>
          <p className="text-muted-foreground">
            Together, our community has recycled enough e-waste to power a small city for a week.
          </p>
        </div>
      </div>
    </section>
  );
};

export default RewardsSection;
