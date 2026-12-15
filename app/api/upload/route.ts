import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { MAX_PHOTO_BYTES, PHOTO_TYPES } from "@/lib/photos";

// Issues short-lived tokens so the browser can upload lead photos straight to
// Vercel Blob. Files go directly from the visitor to Blob, so they don't hit the
// 4.5 MB limit on function request bodies. Needs BLOB_READ_WRITE_TOKEN (see README).

export async function POST(request: Request) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ error: "Photo uploads are not set up yet." }, { status: 503 });
  }

  let body: HandleUploadBody;
  try {
    body = (await request.json()) as HandleUploadBody;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        if (!pathname.startsWith("lead-photos/")) throw new Error("Invalid upload path.");
        return {
          allowedContentTypes: PHOTO_TYPES,
          maximumSizeInBytes: MAX_PHOTO_BYTES,
          addRandomSuffix: true, // makes each photo link hard to guess
        };
      },
    });
    return NextResponse.json(result);
  } catch (err) {
    console.error("Photo upload error", err);
    return NextResponse.json({ error: "Photo upload failed." }, { status: 400 });
  }
}
