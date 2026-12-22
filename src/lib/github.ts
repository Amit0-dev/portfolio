import { cacheLife, cacheTag } from "next/cache";
import type {
  MetadataType,
  NowMetadata,
  ProjectMetadata,
} from "@/src/types/portfolio";
import {
  parseNowContent,
  parseProjectContent,
  type Now,
  type Project,
} from "./parser";

const OWNER = process.env.GITHUB_CONTENT_OWNER;
const REPO = process.env.GITHUB_CONTENT_REPO;
const BRANCH = process.env.GITHUB_CONTENT_BRANCH;
const GITHUB_API = process.env.GITHUB_API || "https://api.github.com";

export async function getMetadata(
  type: "now"
): Promise<NowMetadata[] | null>;
export async function getMetadata(
  type: "projects"
): Promise<ProjectMetadata[] | null>;
export async function getMetadata(
  type: MetadataType
): Promise<NowMetadata[] | ProjectMetadata[] | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(`${type}-metadata`);

  if (!OWNER || !REPO || !BRANCH) {
    return null;
  }

  const path = `${type}/metadata.json`;
  const url = new URL(`/repos/${OWNER}/${REPO}/contents/${path}`, GITHUB_API);
  url.searchParams.set("ref", BRANCH);

  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github.raw+json",
      "X-GitHub-Api-Version": "2026-03-10",
    },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status}`);
  }

  const source = await response.text();
  return JSON.parse(source) as NowMetadata[] | ProjectMetadata[];
}

export async function getContent(args: {
  slug: string;
  type: "now";
}): Promise<Now | null>;
export async function getContent(args: {
  slug: string;
  type: "projects";
}): Promise<Project | null>;
export async function getContent({
  slug,
  type,
}: {
  slug: string;
  type: MetadataType;
}): Promise<Now | Project | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(type, `${type}-${slug}`);

  if (!OWNER || !REPO || !BRANCH || !/^[a-z0-9-]+$/.test(slug)) {
    return null;
  }

  const path = `${type}/${slug}.mdx`;
  const url = new URL(`/repos/${OWNER}/${REPO}/contents/${path}`, GITHUB_API);
  url.searchParams.set("ref", BRANCH);

  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github.raw+json",
      "X-GitHub-Api-Version": "2026-03-10",
    },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status}`);
  }

  const source = await response.text();

  if (type === "now") {
    return parseNowContent(source);
  }

  if (type === "projects") {
    return parseProjectContent(source);
  }

  return null;
}
