import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, RefreshCw, Cpu, Zap, Shield } from "lucide-react";
import ewasteItems from "@/assets/ewaste-items.png";

gsap.registerPlugin(ScrollTrigger);

const AIDetectionSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const scannerRef = useRef<HTMLDivElement>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<null | {
    item: string;
    confidence: number;
    explanation: string;
  }>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scanner animation on scroll
      gsap.fromTo(
        scannerRef.current,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            onEnter: () => {
              // Auto-trigger scan demo
              setTimeout(() => triggerScan(), 500);
            },
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const triggerScan = () => {
    setIsScanning(true);
    setScanResult(null);

    // Simulate AI scanning
    setTimeout(() => {
      setIsScanning(false);
      setScanResult({
        item: "Old Smartphone",
        confidence: 94,
        explanation: "Detected based on shape, weight, and material composition.",
      });
    }, 2500);
  };

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-cream-50 overflow-hidden">
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-orange-100 text-orange-600 text-sm font-medium mb-4">
            AI Detection
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            We don't hide <span className="gradient-text">how AI works</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our transparent AI shows exactly what it detects and why—building trust through clarity.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Scanner Interface */}
          <div ref={scannerRef} className="flex-1 flex justify-center">
            <div className="relative">
              {/* Main scanner circle */}
              <div className="w-80 h-80 md:w-96 md:h-96 rounded-full bg-white shadow-lifted relative overflow-hidden">
                {/* Scanning animation */}
                {isScanning && (
                  <>
                    <div className="absolute inset-4 rounded-full border-4 border-orange-200 animate-pulse" />
                    <div className="absolute inset-8 rounded-full border-2 border-orange-300/50 animate-ping" />
                    <div className="scan-line" />
                  </>
                )}

                {/* Center content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {isScanning ? (
                    <div className="text-center">
                      <RefreshCw className="w-12 h-12 text-orange-500 animate-spin mx-auto mb-4" />
                      <p className="font-display font-bold text-lg">Scanning...</p>
                      <p className="text-sm text-muted-foreground">Analyzing item</p>
                    </div>
                  ) : scanResult ? (
                    <div className="text-center p-8">
                      <div className="w-16 h-16 rounded-full bg-sage-400 flex items-center justify-center mx-auto mb-4">
                        <Check className="w-8 h-8 text-white" />
                      </div>
                      <p className="font-display font-bold text-xl mb-1">{scanResult.item}</p>
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <span className="text-3xl font-display font-bold text-orange-500">
                          {scanResult.confidence}%
                        </span>
                        <span className="text-sm text-muted-foreground">confidence</span>
                      </div>
                      <p className="text-sm text-muted-foreground max-w-[200px]">
                        {scanResult.explanation}
                      </p>
                    </div>
                  ) : (
                    <div className="text-center">
                      <img
                        src={ewasteItems}
                        alt="E-waste items"
                        className="w-48 h-48 object-contain mx-auto opacity-60"
                      />
                      <p className="text-sm text-muted-foreground mt-4">Place item to scan</p>
                    </div>
                  )}
                </div>

                {/* Outer ring */}
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle
                    cx="50%"
                    cy="50%"
                    r="48%"
                    fill="none"
                    stroke="hsl(var(--orange-100))"
                    strokeWidth="8"
                  />
                  {scanResult && (
                    <circle
                      cx="50%"
                      cy="50%"
                      r="48%"
                      fill="none"
                      stroke="hsl(var(--orange-400))"
                      strokeWidth="8"
                      strokeDasharray="301.6"
                      strokeDashoffset={301.6 * (1 - scanResult.confidence / 100)}
                      strokeLinecap="round"
                      className="transition-all duration-1000 ease-out"
                    />
                  )}
                </svg>
              </div>

              {/* Action buttons */}
              {scanResult && (
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
                  <button className="btn-hero-primary py-3 px-6 text-sm">
                    <Check className="w-4 h-4 inline mr-2" />
                    Confirm
                  </button>
                  <button
                    onClick={triggerScan}
                    className="btn-hero-secondary py-3 px-6 text-sm"
                  >
                    <RefreshCw className="w-4 h-4 inline mr-2" />
                    Rescan
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Features */}
          <div className="flex-1 max-w-lg">
            <div className="space-y-6">
              {[
                {
                  icon: Cpu,
                  title: "Multi-sensor Analysis",
                  description: "Combines weight, shape, and material sensors for accurate identification.",
                },
                {
                  icon: Zap,
                  title: "Instant Results",
                  description: "Get detection results in under 3 seconds with real-time feedback.",
                },
                {
                  icon: Shield,
                  title: "Transparent AI",
                  description: "Always see the confidence score and reasoning behind every detection.",
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="floating-card p-6 flex gap-4 items-start"
                >
                  <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={triggerScan}
              className="btn-hero-secondary w-full mt-8"
            >
              Try Demo Scan
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIDetectionSection;
