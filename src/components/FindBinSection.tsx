import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Navigation, Smartphone, Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const mockBins = [
  { id: 1, name: "Central Mall", distance: "0.3 km", status: "available", fill: 35 },
  { id: 2, name: "Tech Park", distance: "0.8 km", status: "available", fill: 62 },
  { id: 3, name: "City Library", distance: "1.2 km", status: "full", fill: 100 },
];

const itemCategories = [
  { name: "Phone", icon: "📱" },
  { name: "Laptop", icon: "💻" },
  { name: "Battery", icon: "🔋" },
  { name: "Cable", icon: "🔌" },
  { name: "Bulb", icon: "💡" },
];

const FindBinSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Phone frame animation
      gsap.fromTo(
        phoneRef.current,
        { opacity: 0, x: 100, rotateY: -30 },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "top 30%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleItemClick = (item: string) => {
    setSelectedItem(item);
    setShowResult(false);
    
    // Animate selection
    setTimeout(() => setShowResult(true), 800);
  };

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-background overflow-hidden">
      <div className="section-container">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Content */}
          <div className="flex-1 max-w-xl">
            <span className="inline-block px-4 py-2 rounded-full bg-sage-100 text-sage-500 text-sm font-medium mb-4">
              Find a Bin
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Zero confusion. <span className="gradient-text">Zero thinking.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our smart map finds the nearest available bin in seconds. Just select your item and go.
            </p>

            {/* Item selector */}
            <div className="mb-8">
              <p className="text-sm font-medium mb-4">What are you recycling?</p>
              <div className="flex flex-wrap gap-3">
                {itemCategories.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => handleItemClick(item.name)}
                    className={`px-4 py-3 rounded-2xl font-medium text-sm transition-all duration-300 flex items-center gap-2 ${
                      selectedItem === item.name
                        ? "bg-orange-500 text-white shadow-glow scale-105"
                        : "bg-cream-100 hover:bg-orange-100 hover:scale-105"
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Result indicator */}
            {showResult && (
              <div className="glass-card animate-fade-up">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-sage-400 flex items-center justify-center">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold">Nearest bin found!</p>
                    <p className="text-sm text-muted-foreground">Central Mall • 0.3 km away</p>
                  </div>
                </div>
                <button className="btn-hero-primary w-full text-base py-3">
                  <Navigation className="w-4 h-4 inline mr-2" />
                  Get Directions
                </button>
              </div>
            )}
          </div>

          {/* Phone mockup */}
          <div
            ref={phoneRef}
            className="flex-1 flex justify-center perspective-1000"
          >
            <div className="relative">
              {/* Phone frame */}
              <div className="w-72 md:w-80 bg-foreground rounded-[3rem] p-3 shadow-lifted">
                <div className="bg-cream-50 rounded-[2.5rem] overflow-hidden">
                  {/* Status bar */}
                  <div className="flex justify-between items-center px-6 py-3 bg-white">
                    <span className="text-xs font-medium">9:41</span>
                    <div className="flex gap-1">
                      <div className="w-4 h-2 bg-foreground/20 rounded" />
                      <div className="w-4 h-2 bg-foreground/20 rounded" />
                      <div className="w-6 h-3 bg-sage-400 rounded" />
                    </div>
                  </div>

                  {/* App header */}
                  <div className="px-4 py-3 bg-white border-b border-cream-200">
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-5 h-5 text-orange-500" />
                      <span className="font-display font-bold">SmartRecycle</span>
                    </div>
                  </div>

                  {/* Map area */}
                  <div className="h-48 bg-sage-100 relative overflow-hidden">
                    {/* Simplified map grid */}
                    <div className="absolute inset-0 grid grid-cols-8 grid-rows-6 gap-px opacity-30">
                      {Array.from({ length: 48 }).map((_, i) => (
                        <div key={i} className="bg-sage-200" />
                      ))}
                    </div>
                    
                    {/* Map pins */}
                    <div className="absolute top-1/4 left-1/3">
                      <div className="relative">
                        <MapPin className="w-8 h-8 text-orange-500 animate-bounce" />
                        <div className="absolute inset-0 w-8 h-8 bg-orange-400/30 rounded-full animate-ping" />
                      </div>
                    </div>
                    <div className="absolute top-1/2 right-1/4">
                      <MapPin className="w-6 h-6 text-sage-400" />
                    </div>
                    <div className="absolute bottom-1/4 left-1/2">
                      <MapPin className="w-6 h-6 text-muted-foreground" />
                    </div>
                    
                    {/* User location */}
                    <div className="absolute bottom-1/3 left-1/4">
                      <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg" />
                    </div>
                  </div>

                  {/* Bin list */}
                  <div className="p-4 space-y-3 bg-white">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Nearby Bins</p>
                    {mockBins.map((bin) => (
                      <div
                        key={bin.id}
                        className={`flex items-center justify-between p-3 rounded-xl transition-all ${
                          bin.status === "full"
                            ? "bg-muted opacity-50"
                            : "bg-cream-50 hover:bg-orange-50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                              bin.status === "full" ? "bg-muted" : "bg-orange-100"
                            }`}
                          >
                            <MapPin
                              className={`w-5 h-5 ${
                                bin.status === "full" ? "text-muted-foreground" : "text-orange-500"
                              }`}
                            />
                          </div>
                          <div>
                            <p className="font-medium text-sm">{bin.name}</p>
                            <p className="text-xs text-muted-foreground">{bin.distance}</p>
                          </div>
                        </div>
                        
                        {/* Fill indicator */}
                        <div className="text-right">
                          <div className="w-16 h-2 bg-cream-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                bin.fill >= 100
                                  ? "bg-destructive"
                                  : bin.fill >= 70
                                  ? "bg-yellow-400"
                                  : "bg-sage-400"
                              }`}
                              style={{ width: `${bin.fill}%` }}
                            />
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            {bin.status === "full" ? "Full" : `${bin.fill}%`}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-orange-200/50 rounded-full blur-2xl" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-sage-200/50 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FindBinSection;
