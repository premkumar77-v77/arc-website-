import { Button } from "@/components/ui/button";

const SustainabilitySection = () => {
  return (
    <section id="sustainability" className="py-24 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="animate-slide-up">
            <div className="inline-block px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full mb-6">
              MEMM Sustainable
            </div>
            <h2 className="text-3xl md:text-4xl font-light text-primary mb-6">
              Building for{" "}
              <span className="font-medium text-accent">Tomorrow</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our sustainable design approach integrates ecological consciousness with 
              architectural innovation. We believe in creating spaces that not only serve 
              their immediate purpose but contribute to a more sustainable future for 
              generations to come.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full mt-3 flex-shrink-0"></div>
                <p className="text-muted-foreground">
                  <span className="font-medium text-primary">Carbon Neutral Design:</span> 
                  {" "}All our projects target net-zero carbon emissions
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full mt-3 flex-shrink-0"></div>
                <p className="text-muted-foreground">
                  <span className="font-medium text-primary">Regenerative Materials:</span>
                  {" "}Locally sourced and renewable building materials
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full mt-3 flex-shrink-0"></div>
                <p className="text-muted-foreground">
                  <span className="font-medium text-primary">Biophilic Integration:</span>
                  {" "}Nature-integrated spaces for human wellbeing
                </p>
              </div>
            </div>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              Explore Sustainable Projects
            </Button>
          </div>

          {/* Visual Element */}
          <div className="relative animate-scale-in">
            <div className="aspect-[4/3] bg-muted rounded-sm overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-accent/20 via-primary/5 to-secondary flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-accent/20 rounded-full mb-4 mx-auto flex items-center justify-center">
                    <svg className="w-12 h-12 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium">Sustainable Design Philosophy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;