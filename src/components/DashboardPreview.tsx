import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BarChart3, Map, Bell, Users, TrendingUp, Settings } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const DashboardPreview = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Dashboard float in
      gsap.fromTo(
        dashboardRef.current,
        { opacity: 0, y: 100, rotateX: 15 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Animate cards inside dashboard
      const cards = dashboardRef.current?.querySelectorAll(".dash-card");
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, scale: 0.9 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: dashboardRef.current,
              start: "top 50%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-cream-50 overflow-hidden">
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-orange-100 text-orange-600 text-sm font-medium mb-4">
            For Administrators
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Designed to <span className="gradient-text">scale across cities</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful dashboard for municipalities and waste management teams.
          </p>
        </div>

        {/* Dashboard mockup */}
        <div
          ref={dashboardRef}
          className="max-w-5xl mx-auto perspective-1000"
        >
          <div className="bg-foreground rounded-2xl p-2 shadow-lifted preserve-3d">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="bg-white/10 rounded-lg px-4 py-1 text-xs text-white/50">
                  dashboard.smartrecycle.app
                </div>
              </div>
            </div>

            {/* Dashboard content */}
            <div className="bg-cream-50 rounded-lg overflow-hidden">
              <div className="flex">
                {/* Sidebar */}
                <div className="w-16 bg-white border-r border-cream-200 py-4 hidden md:flex flex-col items-center gap-4">
                  {[BarChart3, Map, Bell, Users, Settings].map((Icon, i) => (
                    <div
                      key={i}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        i === 0 ? "bg-orange-100 text-orange-500" : "text-muted-foreground hover:bg-cream-100"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  ))}
                </div>

                {/* Main content */}
                <div className="flex-1 p-6">
                  {/* Header row */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-display font-bold text-lg">City Overview</h3>
                      <p className="text-sm text-muted-foreground">Mumbai Metropolitan Region</p>
                    </div>
                    <div className="flex gap-2">
                      <div className="px-3 py-1.5 rounded-lg bg-sage-100 text-sage-500 text-sm font-medium">
                        Live
                      </div>
                    </div>
                  </div>

                  {/* Stats row */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    {[
                      { label: "Active Bins", value: "127", change: "+3" },
                      { label: "Items Today", value: "1,847", change: "+12%" },
                      { label: "Avg Fill Level", value: "58%", change: "-4%" },
                      { label: "Collections", value: "23", change: "+2" },
                    ].map((stat, i) => (
                      <div key={i} className="dash-card floating-card p-4">
                        <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
                        <div className="flex items-end gap-2">
                          <span className="font-display text-2xl font-bold">{stat.value}</span>
                          <span className={`text-xs ${stat.change.includes("-") ? "text-destructive" : "text-sage-500"}`}>
                            {stat.change}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Charts area */}
                  <div className="grid lg:grid-cols-2 gap-4">
                    {/* Map preview */}
                    <div className="dash-card floating-card p-4">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-sm font-medium">Bin Locations</p>
                        <Map className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div className="h-40 bg-sage-100/50 rounded-xl relative overflow-hidden">
                        {/* Simple map visualization */}
                        <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-1 p-2 opacity-30">
                          {Array.from({ length: 24 }).map((_, i) => (
                            <div key={i} className="bg-sage-200 rounded" />
                          ))}
                        </div>
                        {/* Bin dots with varying fill levels */}
                        {[
                          { x: "20%", y: "30%", fill: "bg-sage-400" },
                          { x: "45%", y: "50%", fill: "bg-orange-400" },
                          { x: "70%", y: "25%", fill: "bg-sage-400" },
                          { x: "30%", y: "70%", fill: "bg-yellow-400" },
                          { x: "80%", y: "60%", fill: "bg-destructive" },
                        ].map((bin, i) => (
                          <div
                            key={i}
                            className={`absolute w-3 h-3 rounded-full ${bin.fill} border-2 border-white shadow-sm`}
                            style={{ left: bin.x, top: bin.y }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Chart */}
                    <div className="dash-card floating-card p-4">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-sm font-medium">Weekly Collection</p>
                        <TrendingUp className="w-4 h-4 text-sage-500" />
                      </div>
                      <div className="h-40 flex items-end gap-2 pt-4">
                        {[65, 45, 80, 55, 90, 70, 85].map((height, i) => (
                          <div key={i} className="flex-1 flex flex-col items-center gap-1">
                            <div
                              className="w-full bg-orange-200 rounded-t-lg transition-all hover:bg-orange-400"
                              style={{ height: `${height}%` }}
                            />
                            <span className="text-xs text-muted-foreground">
                              {["M", "T", "W", "T", "F", "S", "S"][i]}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
