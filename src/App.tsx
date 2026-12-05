import { useState } from 'react';
import { ClientCommissions } from './components/ClientCommissions';
import { ContactSection } from './components/ContactSection';
import { ExperienceProfile } from './components/ExperienceProfile';
import { Hero } from './components/Hero';
import { Lightbox } from './components/Lightbox';
import { Navbar } from './components/Navbar';
import { ProjectGallery } from './components/ProjectGallery';
import { ProjectModal } from './components/ProjectModal';
import { TechnicalDrawings } from './components/TechnicalDrawings';
import {
  PORTFOLIO_PROJECTS,
  type MediaPlate,
  type PortfolioProject,
} from './data/portfolioData';

interface LightboxState {
  plates: MediaPlate[];
  index: number;
}

export default function App() {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const handleOpenProjectById = (projectId: string) => {
    const found = PORTFOLIO_PROJECTS.find((p) => p.id === projectId);
    if (found) setSelectedProject(found);
  };

  const handleOpenLightbox = (plates: MediaPlate[], index: number) => {
    setLightbox({ plates, index });
  };

  return (
    <div className="min-h-screen bg-[#F8F6F2] text-[#1A1714]">
      <Navbar />

      <main>
        <Hero onOpenProject={handleOpenProjectById} />

        <ClientCommissions onOpenLightbox={handleOpenLightbox} />

        <ProjectGallery
          onSelectProject={setSelectedProject}
          onOpenLightbox={handleOpenLightbox}
        />

        <TechnicalDrawings onOpenLightbox={handleOpenLightbox} />

        <ExperienceProfile />
      </main>

      <ContactSection />

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          isLightboxOpen={Boolean(lightbox)}
          onClose={() => setSelectedProject(null)}
          onOpenLightbox={handleOpenLightbox}
        />
      )}

      {lightbox && (
        <Lightbox
          plates={lightbox.plates}
          initialIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}
