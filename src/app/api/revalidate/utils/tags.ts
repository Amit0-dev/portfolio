export interface CommitFiles {
  added?: string[];
  modified?: string[];
  removed?: string[];
}

const MDX_PATH_RE = /^(now|projects)\/([a-z0-9-]+)\.mdx$/;

export const ALL_CONTENT_TAGS = [
  "now-metadata",
  "projects-metadata",
  "now",
  "projects",
] as const;

/**
 * Extracts unique Next.js cache tags from GitHub push commit file lists.
 */
export function getTagsFromCommits(commits: CommitFiles[] = []): string[] {
  if (!Array.isArray(commits)) {
    return [];
  }

  const tags = new Set<string>();

  for (const commit of commits) {
    const files = [
      ...(commit.added ?? []),
      ...(commit.modified ?? []),
      ...(commit.removed ?? []),
    ];

    for (const file of files) {
      if (file === "now/metadata.json") {
        tags.add("now-metadata");
      } else if (file === "projects/metadata.json") {
        tags.add("projects-metadata");
      } else {
        const match = MDX_PATH_RE.exec(file);
        if (match) {
          const [, type, slug] = match;
          tags.add(`${type}-${slug}`);
        }
      }
    }
  }

  return [...tags];
}
