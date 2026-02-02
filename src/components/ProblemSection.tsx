import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HelpCircle, Recycle, Leaf } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const problemCards = [
  {
    icon: HelpCircle,
    question: "Where do I throw this?",
    description: "Most people don't know the right disposal method for electronics.",
    color: "orange",
  },
  {
    icon: Recycle,
    question: "Is this recyclable?",
    description: "E-waste contains valuable materials that can be recovered safely.",
    color: "sage",
  },
  {
    icon: Leaf,
    question: "Does it even matter?",
    description: "Your choices directly impact the environment and community.",
    color: "peach",
  },
];

const ProblemSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate cards on scroll
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 80,
            rotateX: -15,
            scale: 0.9,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "top 60%",
              toggleActions: "play none none reverse",
            },
            delay: index * 0.15,
          }
        );

        // Subtle hover parallax
        card.addEventListener("mousemove", (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          
          gsap.to(card, {
            rotateY: x * 10,
            rotateX: -y * 10,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        card.addEventListener("mouseleave", () => {
          gsap.to(card, {
            rotateY: 0,
            rotateX: 0,
            duration: 0.5,
            ease: "power2.out",
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-cream-50">
      <div className="section-container">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-orange-100 text-orange-600 text-sm font-medium mb-4">
            The Challenge
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            We understand your <span className="gradient-text">confusion</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            E-waste recycling shouldn't feel overwhelming. Let's make it simple together.
          </p>
        </div>

        {/* Problem cards */}
        <div className="grid md:grid-cols-3 gap-8 perspective-1000">
          {problemCards.map((card, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="floating-card p-8 preserve-3d cursor-pointer group"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Icon */}
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${
                  card.color === "orange"
                    ? "bg-orange-100"
                    : card.color === "sage"
                    ? "bg-sage-100"
                    : "bg-peach-100"
                }`}
              >
                <card.icon
                  className={`w-8 h-8 ${
                    card.color === "orange"
                      ? "text-orange-500"
                      : card.color === "sage"
                      ? "text-sage-500"
                      : "text-orange-400"
                  }`}
                />
              </div>

              {/* Question */}
              <h3 className="font-display text-2xl font-bold mb-3 group-hover:text-orange-500 transition-colors">
                "{card.question}"
              </h3>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">
                {card.description}
              </p>

              {/* Decorative corner */}
              <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-orange-200 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>

        {/* Empathy message */}
        <div className="mt-16 text-center">
          <p className="text-lg text-muted-foreground italic">
            "You're not alone. That's why we built something better."
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
