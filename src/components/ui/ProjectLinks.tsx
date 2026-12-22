import { ArrowUpRightIcon } from "@/src/components/ui/ArrowUpRightIcon";
import { SmartLink } from "@/src/components/ui/SmartLink";
import { SocialIcon } from "@/src/components/ui/SocialIcon";

interface ProjectLinksProps {
  title: string;
  githubUrl?: string | null;
  liveUrl?: string | null;
  isHosted?: boolean;
  className?: string;
}

/**
 * Renders GitHub repository and conditional live demo links for a project.
 */
export function ProjectLinks({
  title,
  githubUrl,
  liveUrl,
  isHosted,
  className = "",
}: ProjectLinksProps) {
  const showLiveLink = Boolean(isHosted && liveUrl);

  if (!githubUrl && !showLiveLink) {
    return null;
  }

  return (
    <div
      className={`flex flex-wrap items-center gap-4 text-xs text-muted ${className}`.trim()}
    >
      {githubUrl && (
        <SmartLink
          href={githubUrl}
          ariaLabel={`${title} GitHub repository`}
          className="inline-flex items-center gap-1 transition-colors hover:text-headline"
        >
          <SocialIcon platform="github" className="size-3.5" />
          <span>GitHub</span>
        </SmartLink>
      )}

      {showLiveLink && liveUrl && (
        <SmartLink
          href={liveUrl}
          ariaLabel={`${title} live demo`}
          className="inline-flex items-center gap-0.5 transition-colors hover:text-headline"
        >
          <span>Live</span>
          <ArrowUpRightIcon className="size-3" />
        </SmartLink>
      )}
    </div>
  );
}
