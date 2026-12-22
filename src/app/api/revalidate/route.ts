import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

export async function POST(req: NextRequest) {
    const secret = process.env.GITHUB_WEBHOOK_SECRET;

    if (!secret) {
        return NextResponse.json(
            { error: "Webhook secret not configured" },
            { status: 500 }
        );
    }

    console.log("Incoming request : ", req);

    const body = await req.text()

    console.log("Incoming body : ", body)

    const signature = req.headers.get("x-hub-signature-256")

    console.log("Incoming signature : ", signature)

    if (!signature || !/^sha256=[a-f0-9]{64}$/i.test(signature)) {
        return NextResponse.json(
            { error: "Invalid signature" },
            { status: 401 }
        );
    }

    const expectedSignature = createHmac("sha256", secret).update(body).digest();

    console.log("Expected Signature: ", expectedSignature);

    const receivedSignature = Buffer.from(signature.slice(7), "hex");

    console.log("Received Signature: ", receivedSignature);

    if (!timingSafeEqual(expectedSignature, receivedSignature)) {
        return NextResponse.json(
            { error: "Signature verification failed" },
            { status: 401 }
        );
    }

    const event = req.headers.get("x-github-event");

    console.log("Event : ", event);


    if (event !== "push") {
        return NextResponse.json({
            message: "Event ignored",
        });
    }

    const payload = JSON.parse(body);


    console.log("Payload : ", payload)

    const expectedRepo =
        `${process.env.GITHUB_CONTENT_OWNER}/${process.env.GITHUB_CONTENT_REPO}`;

    if (payload.repository?.full_name !== expectedRepo) {
        return NextResponse.json(
            { error: "Unexpected repository" },
            { status: 403 }
        );
    }

    revalidateTag("posts", { expire: 0 });

    return NextResponse.json({
        success: true,
        message: "Content cache invalidated",
    });
}
