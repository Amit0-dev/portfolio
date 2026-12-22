import { Container } from "@/src/components/layout/Container";
import { HeroSection } from "@/src/components/sections/HeroSection";
import { NowSection } from "@/src/components/sections/NowSection";
import { ProjectsSection } from "@/src/components/sections/ProjectsSection";
import { heroContent } from "@/src/data/portfolio";
import { getMetadata } from "@/src/lib/github";

export default async function Home() {
  const [nowMetadata, projectMetadata] = await Promise.all([
    getMetadata("now"),
    getMetadata("projects"),
  ]);

  return (
    <Container className="pb-24">
      <HeroSection content={heroContent} />

      <div className="mt-12 space-y-12">
        <NowSection items={nowMetadata} />
        <ProjectsSection items={projectMetadata} />
      </div>
    </Container>
  );
}
