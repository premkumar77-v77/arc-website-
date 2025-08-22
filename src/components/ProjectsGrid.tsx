import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import project5 from "@/assets/project-5.jpg";
import project6 from "@/assets/project-6.jpg";
import project7 from "@/assets/project-7.jpg";
import project8 from "@/assets/project-8.jpg";
import project9 from "@/assets/project-9.jpg";

const projects = [
  {
    id: 1,
    title: "Lumina Residences",
    year: "2024",
    location: "São Paulo, Brazil",
    image: project1,
    category: "Residential"
  },
  {
    id: 2,
    title: "EcoTech Campus",
    year: "2023",
    location: "Rio de Janeiro, Brazil", 
    image: project2,
    category: "Sustainable"
  },
  {
    id: 3,
    title: "Cultural Nexus",
    year: "2023",
    location: "Brasília, Brazil",
    image: project3,
    category: "Cultural"
  },
  {
    id: 4,
    title: "Urban Collective",
    year: "2024",
    location: "Belo Horizonte, Brazil",
    image: project4,
    category: "Mixed-Use"
  },
  {
    id: 5,
    title: "Harmony Center",
    year: "2022",
    location: "Salvador, Brazil",
    image: project5,
    category: "Cultural"
  },
  {
    id: 6,
    title: "Skyline Tower",
    year: "2024",
    location: "Recife, Brazil",
    image: project6,
    category: "Residential"
  },
  {
    id: 7,
    title: "Knowledge Hub",
    year: "2023",
    location: "Fortaleza, Brazil",
    image: project7,
    category: "Educational"
  },
  {
    id: 8,
    title: "Wellness Center",
    year: "2024",
    location: "Porto Alegre, Brazil",
    image: project8,
    category: "Healthcare"
  },
  {
    id: 9,
    title: "Athletic Complex",
    year: "2023",
    location: "Curitiba, Brazil",
    image: project9,
    category: "Sports"
  }
];

const ProjectsGrid = () => {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-3xl md:text-4xl font-light text-primary mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of our most recent architectural works spanning residential, 
            cultural, and sustainable design initiatives.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.id}
              className="group cursor-pointer animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden rounded-sm bg-card shadow-elegant">
                {/* Project Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-102"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-project-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Project Info Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="inline-block px-2 py-1 text-xs font-medium bg-accent/90 text-accent-foreground rounded mb-2">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-medium mb-1">{project.title}</h3>
                    <p className="text-sm opacity-90">{project.year} • {project.location}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="text-center mt-16 animate-fade-in">
          <button className="inline-flex items-center text-sm font-medium text-primary hover:text-accent transition-colors duration-300 group">
            View All Projects
            <svg 
              className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsGrid;