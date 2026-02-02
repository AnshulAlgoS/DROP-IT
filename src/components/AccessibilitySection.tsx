import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Eye, Volume2, Maximize, Heart } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const AccessibilitySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        previewRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-background">
      <div className="section-container">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Phone preview - Elder Mode */}
          <div ref={previewRef} className="flex-1 flex justify-center">
            <div className="relative">
              {/* Phone frame */}
              <div className="w-72 bg-foreground rounded-[3rem] p-3 shadow-lifted">
                <div className="bg-white rounded-[2.5rem] overflow-hidden">
                  {/* Elder mode header */}
                  <div className="bg-orange-500 px-6 py-4 text-white">
                    <div className="flex items-center justify-between mb-2">
                      <Heart className="w-6 h-6" />
                      <span className="text-sm font-medium">Elder Mode</span>
                    </div>
                    <h3 className="text-2xl font-display font-bold">Welcome!</h3>
                  </div>

                  {/* Large, clear UI */}
                  <div className="p-6 space-y-4">
                    <button className="w-full py-6 rounded-2xl bg-sage-400 text-white text-xl font-bold shadow-medium">
                      Find Bin
                    </button>
                    <button className="w-full py-6 rounded-2xl bg-orange-100 text-orange-600 text-xl font-bold">
                      Scan Item
                    </button>
                    <button className="w-full py-4 rounded-2xl border-2 border-orange-200 text-lg font-medium flex items-center justify-center gap-3">
                      <Volume2 className="w-6 h-6" />
                      Voice Help
                    </button>
                  </div>

                  {/* Bottom nav */}
                  <div className="border-t border-cream-200 py-4 px-6">
                    <p className="text-center text-lg text-muted-foreground">
                      Tap anywhere for help
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-sage-200/50 rounded-full blur-2xl" />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 max-w-lg">
            <span className="inline-block px-4 py-2 rounded-full bg-sage-100 text-sage-500 text-sm font-medium mb-4">
              Accessibility
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Designed for <span className="gradient-text">everyone</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our Elder Mode and accessibility features ensure that technology 
              never becomes a barrier to doing good.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: Maximize,
                  title: "Large Text & Buttons",
                  description: "Everything is bigger and easier to tap.",
                },
                {
                  icon: Eye,
                  title: "High Contrast",
                  description: "Clear visual distinction for all elements.",
                },
                {
                  icon: Volume2,
                  title: "Voice Assistance",
                  description: "Audio guidance at every step of the process.",
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-2xl hover:bg-cream-50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AccessibilitySection;
