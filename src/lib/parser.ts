import matter from "gray-matter";
import type { NowStatus, ProjectStatus } from "@/src/types/portfolio";

export type NowFrontMatter = {
    title: string;
    description: string;
    date: string;
    tags: string[];
    status: NowStatus;
};

export type Now = {
    metadata: NowFrontMatter;
    content: string;
};

export type ProjectFrontMatter = {
    title: string;
    description: string;
    tags: string[];
    githubUrl: string;
    liveUrl: string | null;
    isHosted: boolean;
    status: ProjectStatus;
    coverImage: string | null;
};

export type Project = {
    metadata: ProjectFrontMatter;
    content: string;
};

const VALID_PROJECT_STATUSES: readonly ProjectStatus[] = [
    "Completed",
    "Paused",
    "Ongoing",
];

const VALID_NOW_STATUSES: readonly NowStatus[] = [
    "current",
    "done",
];

function isValidProjectStatus(value: unknown): value is ProjectStatus {
    return (
        typeof value === "string" &&
        VALID_PROJECT_STATUSES.includes(value as ProjectStatus)
    );
}

function isValidNowStatus(value: unknown): value is NowStatus {
    return (
        typeof value === "string" &&
        VALID_NOW_STATUSES.includes(value as NowStatus)
    );
}

function normalizeOptionalString(value: unknown): string | null {
    if (typeof value === "string" && value.trim().length > 0) {
        return value.trim();
    }
    return null;
}

function normalizeDate(value: unknown): string | null {
    if (value instanceof Date && !Number.isNaN(value.getTime())) {
        return value.toISOString().slice(0, 10);
    }
    if (typeof value === "string" && value.trim().length > 0) {
        return value.trim();
    }
    return null;
}

export function parseNowContent(source: string): Now {
    const { data, content } = matter(source);

    const title = typeof data.title === "string" ? data.title.trim() : "";
    const description =
        typeof data.description === "string" ? data.description.trim() : "";
    const date = normalizeDate(data.date);
    const tags = data.tags;
    const status = data.status;

    if (
        !title ||
        !description ||
        !date ||
        !Array.isArray(tags) ||
        !tags.every((tag: unknown) => typeof tag === "string") ||
        !isValidNowStatus(status)
    ) {
        throw new Error("Invalid now frontmatter");
    }

    return {
        metadata: {
            title,
            description,
            date,
            tags,
            status
        },
        content: content.trim(),
    };
}

export function parseProjectContent(source: string): Project {
    const { data, content } = matter(source);

    const title = typeof data.title === "string" ? data.title.trim() : "";
    const description =
        typeof data.description === "string" ? data.description.trim() : "";
    const tags = data.tags;
    const githubUrl = typeof data.githubUrl === "string" ? data.githubUrl : "";
    const liveUrl = normalizeOptionalString(data.liveUrl);
    const isHosted =
        typeof data.isHosted === "boolean" ? data.isHosted : false;
    const status = data.status;
    const coverImage = typeof data.coverImage === "string" ? data.coverImage : null;

    if (
        !title ||
        !description ||
        !Array.isArray(tags) ||
        !tags.every((t: unknown) => typeof t === "string") ||
        !githubUrl ||
        typeof data.isHosted !== "boolean" ||
        !isValidProjectStatus(status)
    ) {
        throw new Error("Invalid project frontmatter");
    }

    return {
        metadata: {
            title,
            description,
            tags,
            githubUrl,
            liveUrl,
            isHosted,
            status,
            coverImage
        },
        content: content.trim(),
    };
}
