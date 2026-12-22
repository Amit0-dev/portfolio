import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import {
  ALL_CONTENT_TAGS,
  getTagsFromCommits,
  type CommitFiles,
} from "./utils/tags";

interface GitHubPushPayload {
  ref?: string;
  forced?: boolean;
  repository?: {
    full_name?: string;
  };
  commits?: CommitFiles[];
}

export async function POST(req: NextRequest) {
  const secret = process.env.GITHUB_WEBHOOK_SECRET;
  const owner = process.env.GITHUB_CONTENT_OWNER;
  const repo = process.env.GITHUB_CONTENT_REPO;
  const branch = process.env.GITHUB_CONTENT_BRANCH;

  if (!secret || !owner || !repo) {
    return NextResponse.json(
      { error: "Webhook environment variables not configured" },
      { status: 500 }
    );
  }

  const body = await req.text();
  const signature = req.headers.get("x-hub-signature-256");

  if (!signature || !/^sha256=[a-f0-9]{64}$/i.test(signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const expectedSignature = createHmac("sha256", secret).update(body).digest();
  const receivedSignature = Buffer.from(signature.slice(7), "hex");

  if (!timingSafeEqual(expectedSignature, receivedSignature)) {
    return NextResponse.json(
      { error: "Signature verification failed" },
      { status: 401 }
    );
  }

  const event = req.headers.get("x-github-event");

  if (event === "ping") {
    return NextResponse.json({ ok: true, message: "Pong" });
  }

  if (event !== "push") {
    return NextResponse.json({ message: "Event ignored" });
  }

  let payload: GitHubPushPayload;
  try {
    payload = JSON.parse(body) as GitHubPushPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const expectedRepo = `${owner}/${repo}`;
  if (payload.repository?.full_name !== expectedRepo) {
    return NextResponse.json(
      { error: "Unexpected repository" },
      { status: 403 }
    );
  }

  if (branch && payload.ref !== `refs/heads/${branch}`) {
    return NextResponse.json({ message: "Branch ignored" });
  }

  const commits = Array.isArray(payload.commits) ? payload.commits : [];
  const tags =
    commits.length === 0 && payload.forced
      ? [...ALL_CONTENT_TAGS]
      : getTagsFromCommits(commits);

  try {
    for (const tag of tags) {
      revalidateTag(tag, { expire: 0 });
    }
  } catch {
    return NextResponse.json(
      { error: "Failed to revalidate cache tags" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    revalidatedTags: tags,
    message:
      tags.length > 0
        ? "Content cache invalidated"
        : "No matching content files changed",
  });
}
