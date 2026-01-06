import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Target, Cpu } from "lucide-react";

/**
 * High-Tech Precision Design
 * - Sharp geometric forms and clean lines
 * - Monochromatic base (charcoal) with electric yellow accents
 * - Asymmetric layouts with intentional negative space
 * - Bold typography with technical sans-serif fonts
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-accent/20">
        <div className="container flex items-center justify-between py-4">
          <div className="text-2xl font-bold glow-accent" style={{ fontFamily: "'IBM Plex Mono', sans-serif" }}>
            KILLER BEE
          </div>
          <div className="flex gap-8 items-center">
            <a href="#features" className="text-sm hover:text-accent transition-colors">FEATURES</a>
            <a href="#specs" className="text-sm hover:text-accent transition-colors">SPECS</a>
            <Button className="bg-accent text-background hover:bg-accent/90 font-bold">
              GET STARTED
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden hexagon-pattern">
        {/* Accent line decoration */}
        <div className="absolute top-32 left-0 w-1 h-40 bg-accent/20"></div>
        
        <div className="container">
          <div className="grid grid-cols-2 gap-16 items-center">
            {/* Left content */}
            <div className="space-y-8">
              <div>
                <h1 className="text-6xl font-bold leading-tight mb-4 glow-accent" style={{ fontFamily: "'IBM Plex Mono', sans-serif" }}>
                  PRECISION
                  <br />
                  ENGINEERING
                </h1>
                <p className="text-lg text-muted-foreground max-w-md">
                  Advanced autonomous drone technology designed for maximum efficiency and control. Experience the future of precision flight.
                </p>
              </div>

              <div className="flex gap-4">
                <Button className="bg-accent text-background hover:bg-accent/90 font-bold px-8 flex items-center gap-2">
                  EXPLORE <ArrowRight size={18} />
                </Button>
                <Button variant="outline" className="border-accent/50 text-accent hover:bg-accent/10 font-bold">
                  LEARN MORE
                </Button>
              </div>

              {/* Tech specs preview */}
              <div className="space-y-3 pt-8 border-t border-accent/20">
                <div className="flex items-center gap-3">
                  <Zap size={18} className="text-accent" />
                  <span className="text-sm">Maximum Flight Speed: 85 km/h</span>
                </div>
                <div className="flex items-center gap-3">
                  <Target size={18} className="text-accent" />
                  <span className="text-sm">Precision Accuracy: ±2cm</span>
                </div>
                <div className="flex items-center gap-3">
                  <Cpu size={18} className="text-accent" />
                  <span className="text-sm">AI-Powered Navigation</span>
                </div>
              </div>
            </div>

            {/* Right image */}
            <div className="relative">
              <div className="relative aspect-square overflow-hidden rounded-lg tech-border">
                <img 
                  src="/images/drone-hero.jpg" 
                  alt="Killer Bee Drone" 
                  className="w-full h-full object-cover"
                />
                {/* Glowing corner accent */}
                <div className="absolute top-4 right-4 w-8 h-8 border-2 border-accent rounded-full opacity-60"></div>
                <div className="absolute bottom-4 left-4 w-12 h-1 bg-accent/40"></div>
              </div>
              
              {/* Floating accent elements */}
              <div className="absolute -top-8 -right-8 w-24 h-24 border border-accent/20 rounded-full"></div>
              <div className="absolute -bottom-12 -left-12 w-32 h-32 border border-accent/10 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 border-t border-accent/20">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-4 accent-line" style={{ fontFamily: "'IBM Plex Mono', sans-serif" }}>
              ADVANCED CAPABILITIES
            </h2>
            <p className="text-muted-foreground max-w-2xl">
              Built with cutting-edge technology to deliver unmatched performance and reliability.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="tech-border p-8 rounded-lg bg-card/50 hover:bg-card transition-colors group">
              <div className="w-12 h-12 bg-accent/20 rounded-lg mb-6 flex items-center justify-center group-hover:bg-accent/40 transition-colors">
                <Cpu className="text-accent" size={24} />
              </div>
              <h3 className="text-lg font-bold mb-3" style={{ fontFamily: "'IBM Plex Mono', sans-serif" }}>
                AI NAVIGATION
              </h3>
              <p className="text-sm text-muted-foreground">
                Intelligent pathfinding with real-time obstacle detection and autonomous decision-making.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="tech-border p-8 rounded-lg bg-card/50 hover:bg-card transition-colors group">
              <div className="w-12 h-12 bg-accent/20 rounded-lg mb-6 flex items-center justify-center group-hover:bg-accent/40 transition-colors">
                <Zap className="text-accent" size={24} />
              </div>
              <h3 className="text-lg font-bold mb-3" style={{ fontFamily: "'IBM Plex Mono', sans-serif" }}>
                POWER EFFICIENCY
              </h3>
              <p className="text-sm text-muted-foreground">
                Extended flight time with advanced battery management and optimized power distribution.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="tech-border p-8 rounded-lg bg-card/50 hover:bg-card transition-colors group">
              <div className="w-12 h-12 bg-accent/20 rounded-lg mb-6 flex items-center justify-center group-hover:bg-accent/40 transition-colors">
                <Target className="text-accent" size={24} />
              </div>
              <h3 className="text-lg font-bold mb-3" style={{ fontFamily: "'IBM Plex Mono', sans-serif" }}>
                PRECISION CONTROL
              </h3>
              <p className="text-sm text-muted-foreground">
                Millimeter-level accuracy with advanced stabilization and gyroscopic systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Specs Section */}
      <section id="specs" className="py-20 bg-card/30 border-t border-accent/20">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 accent-line" style={{ fontFamily: "'IBM Plex Mono', sans-serif" }}>
            TECHNICAL SPECIFICATIONS
          </h2>

          <div className="grid grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="border-l-2 border-accent pl-6">
                <h3 className="text-sm font-bold text-accent mb-2">DIMENSIONS</h3>
                <p className="text-muted-foreground">245 × 290 × 110 mm (folded)</p>
              </div>
              <div className="border-l-2 border-accent pl-6">
                <h3 className="text-sm font-bold text-accent mb-2">WEIGHT</h3>
                <p className="text-muted-foreground">1,435 g (with batteries)</p>
              </div>
              <div className="border-l-2 border-accent pl-6">
                <h3 className="text-sm font-bold text-accent mb-2">MAX SPEED</h3>
                <p className="text-muted-foreground">85 km/h (in S-mode)</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="border-l-2 border-accent pl-6">
                <h3 className="text-sm font-bold text-accent mb-2">FLIGHT TIME</h3>
                <p className="text-muted-foreground">34 minutes (no wind)</p>
              </div>
              <div className="border-l-2 border-accent pl-6">
                <h3 className="text-sm font-bold text-accent mb-2">TRANSMISSION RANGE</h3>
                <p className="text-muted-foreground">10 km (unobstructed)</p>
              </div>
              <div className="border-l-2 border-accent pl-6">
                <h3 className="text-sm font-bold text-accent mb-2">CAMERA</h3>
                <p className="text-muted-foreground">4K video, 48MP photos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-accent/20">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: "'IBM Plex Mono', sans-serif" }}>
            READY TO TAKE FLIGHT?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join the revolution in autonomous drone technology. Experience precision engineering like never before.
          </p>
          <Button className="bg-accent text-background hover:bg-accent/90 font-bold px-12 py-6 text-lg">
            ORDER NOW
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-accent/20 py-8 bg-card/30">
        <div className="container flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            © 2026 Killer Bee Drones. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-accent transition-colors">PRIVACY</a>
            <a href="#" className="hover:text-accent transition-colors">TERMS</a>
            <a href="#" className="hover:text-accent transition-colors">CONTACT</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
