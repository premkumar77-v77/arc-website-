import React from 'react';
import ProjectsGrid from '../components/ProjectsGrid';

const Projects = () => {
  return (
    <div className="container mx-auto py-12">
      <h2 className="text-4xl font-bold text-center mb-8">Our Projects</h2>
      <ProjectsGrid />
    </div>
  );
};

export default Projects;