import { Container } from "@/src/components/layout/Container";
import { HeroSection } from "@/src/components/sections/HeroSection";
import { NowSection } from "@/src/components/sections/NowSection";
import { ProjectsSection } from "@/src/components/sections/ProjectsSection";
import {
  heroContent,
  nowSectionContent,
  projectsSectionContent,
} from "@/src/data/portfolio";

export default function Home() {
  return (
    <Container className="pb-24">
      <HeroSection content={heroContent} />

      <div className="mt-12 space-y-12">
        <NowSection content={nowSectionContent} />
        <ProjectsSection content={projectsSectionContent} />
      </div>
    </Container>
  );
}
