import { Button } from "@/components/ui/button";

const RecordsSection = () => {
  return (
    <section id="records" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-3xl md:text-4xl font-light text-primary mb-4">
            EXCLUSIVE
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          </p>
        </div>

        {/* Records Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Podcast */}
          <div className="group animate-scale-in">
            <div className="bg-card border border-border rounded-sm overflow-hidden shadow-elegant hover:shadow-lg transition-shadow duration-500">
              {/* Podcast Visual */}
              <div className="aspect-[16/10] bg-gradient-to-br from-accent/10 via-primary/5 to-secondary/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-accent/20 rounded-full mb-4 mx-auto flex items-center justify-center">
                    <svg className="w-10 h-10 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium">3D Rendering</p>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-light text-primary mb-3">3D Rendering</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Our architectural podcast exploring the intersection of design, 
                  sustainability, and innovation. Join us for conversations with leading 
                  architects, urban planners, and design thinkers.
                </p>
                <div className="flex items-center space-x-4 mb-6">
                  <span className="text-sm text-muted-foreground">Latest Episode:</span>
                  <span className="text-sm font-medium text-primary">"Future Cities: Designing for Climate Resilience"</span>
                </div>

              </div>
            </div>
          </div>

          {/* Book */}
          <div className="group animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <div className="bg-card border border-border rounded-sm overflow-hidden shadow-elegant hover:shadow-lg transition-shadow duration-500">
              {/* Book Visual */}
              <div className="aspect-[16/10] bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-primary/20 rounded-sm mb-4 mx-auto flex items-center justify-center">
                    <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium">3D Walkthrough</p>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-light text-primary mb-3">3D Walkthrough</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  A collection of essays and reflections on contemporary architecture, 
                  exploring the philosophical and practical aspects of spatial design 
                  in the 21st century.
                </p>
                <div className="flex items-center space-x-4 mb-6">
                  <span className="text-sm text-muted-foreground">Published:</span>
                  <span className="text-sm font-medium text-primary">2024 • Editora Arquitetura</span>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecordsSection;