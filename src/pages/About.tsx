import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-background py-24 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-primary mb-8">About Studio MEMM</h1>
        
        <div className="prose prose-lg prose-zinc dark:prose-invert">
          <p className="text-muted-foreground mb-6">
            Studio MEMM is a forward-thinking architectural practice dedicated to creating
            spaces that harmoniously blend innovation, sustainability, and human experience.
            Founded with a vision to transform the built environment, we approach each project
            as an opportunity to push boundaries while respecting context and tradition.
          </p>

          <h2 className="text-2xl font-semibold text-primary mt-12 mb-6">Our Philosophy</h2>
          <p className="text-muted-foreground mb-6">
            We believe architecture should serve both function and inspiration. Our designs
            emerge from a deep understanding of our clients' needs, site context, and
            environmental responsibility. Every project is an exploration of space, light,
            and materials, crafted to create meaningful experiences.
          </p>

          <h2 className="text-2xl font-semibold text-primary mt-12 mb-6">Our Team</h2>
          <p className="text-muted-foreground mb-6">
            Our diverse team brings together expertise in architecture, urban planning,
            interior design, and sustainable technologies. We foster a collaborative
            environment where creativity thrives and innovation is constant.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="bg-muted/50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-primary mb-4">Experience</h3>
              <p className="text-muted-foreground">
                With over a decade of experience in architectural design, our portfolio
                spans residential, commercial, and cultural projects across the globe.
              </p>
            </div>

            <div className="bg-muted/50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-primary mb-4">Approach</h3>
              <p className="text-muted-foreground">
                We combine traditional architectural principles with cutting-edge
                technology and sustainable practices to create future-proof designs.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-primary mt-12 mb-6">Our Values</h2>
          <ul className="list-none space-y-4 text-muted-foreground mb-8">
            <li className="flex items-start">
              <span className="font-semibold mr-2">Innovation:</span>
              Pushing boundaries while maintaining functionality
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">Sustainability:</span>
              Incorporating eco-friendly solutions in every project
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">Collaboration:</span>
              Working closely with clients and stakeholders
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">Quality:</span>
              Maintaining the highest standards in design and execution
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;