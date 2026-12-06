/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CapabilityFitSection } from './components/CapabilityFitSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { CraftGallerySection } from './components/CraftGallerySection';
import { ExperienceSection } from './components/ExperienceSection';
import { FeaturedCasesSection } from './components/FeaturedCasesSection';
import { HeroSection } from './components/HeroSection';
import { ImageLightboxState, MediaLightbox } from './components/MediaLightbox';
import { MethodologySection } from './components/MethodologySection';
import { Navbar } from './components/Navbar';
import { CaseStudy, FEATURED_CASES, VideoItem } from './data/portfolioData';

export default function App() {
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [imageLightbox, setImageLightbox] = useState<ImageLightboxState | null>(null);

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5]">
      <Navbar />

      <main>
        <HeroSection onPlayVideo={(video) => setActiveVideo(video)} />

        <CapabilityFitSection
          onSelectCase={(caseStudy) => setActiveCase(caseStudy)}
        />

        <FeaturedCasesSection
          onSelectCase={(caseStudy) => setActiveCase(caseStudy)}
          onPlayVideo={(video) => setActiveVideo(video)}
        />

        <CraftGallerySection
          onPlayVideo={(video) => setActiveVideo(video)}
          onOpenImageLightbox={(state) => setImageLightbox(state)}
        />

        <MethodologySection
          onOpenImageLightbox={(state) => setImageLightbox(state)}
        />

        <ExperienceSection />
      </main>

      <ContactSection />

      <CaseStudyModal
        caseStudy={activeCase}
        allCases={FEATURED_CASES}
        onSelectCase={(caseStudy) => setActiveCase(caseStudy)}
        onClose={() => setActiveCase(null)}
        onPlayVideo={(video) => setActiveVideo(video)}
        onOpenGalleryLightbox={(state) => setImageLightbox(state)}
      />

      <MediaLightbox
        video={activeVideo}
        imageLightbox={imageLightbox}
        onCloseVideo={() => setActiveVideo(null)}
        onCloseImage={() => setImageLightbox(null)}
        onChangeImageIndex={(nextIndex) =>
          setImageLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
      />
    </div>
  );
}
