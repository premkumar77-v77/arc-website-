import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-white" />
      
      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <div className="animate-slide-up">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-black leading-tight mb-8">
            We combine the art of drawing with{" "}
            <span className="font-medium text-accent">construction techniques</span>{" "}
            and <span className="font-medium text-accent">technology</span> to achieve{" "}
            <span className="font-medium text-accent">the surprising</span>.
          </h1>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12 animate-fade-in">
            <Button 
              size="lg"
              variant="outline"
              className="bg-transparent border-black/30 text-black hover:bg-black/10 hover:border-black px-8 py-3"
            >
              View Projects
            </Button>
            <Button 
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-3"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-fade-in">
        <div className="w-px h-16 bg-black/30 mx-auto mb-2"></div>
        <p className="text-xs text-black/70 uppercase tracking-wider">Scroll</p>
      </div>
    </section>
  );
};

export default Hero;