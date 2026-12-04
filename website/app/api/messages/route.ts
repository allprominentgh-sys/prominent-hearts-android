import { NextRequest, NextResponse } from "next/server";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { prisma } from "@/lib/prisma";
import { moderateChatMessage } from "@/lib/chat-moderation";

export const runtime = "nodejs";

function getFirebaseAdminAuth() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error("FIREBASE_ADMIN_CREDENTIALS_MISSING");
  }

  const app =
    getApps()[0] ??
    initializeApp({
      credential: cert({ projectId, clientEmail, privateKey }),
    });

  return getAuth(app);
}

async function getAuthenticatedUid(request: NextRequest) {
  const authorization = request.headers.get("authorization") ?? "";
  if (!authorization.startsWith("Bearer ")) {
    throw new Error("UNAUTHORIZED");
  }

  const token = authorization.slice(7).trim();
  if (!token) throw new Error("UNAUTHORIZED");

  const decoded = await getFirebaseAdminAuth().verifyIdToken(token);
  return decoded.uid;
}

export async function POST(request: NextRequest) {
  try {
    const senderUid = await getAuthenticatedUid(request);
    const payload = await request.json().catch(() => null);

    const conversationId =
      typeof payload?.conversationId === "string"
        ? payload.conversationId.trim()
        : "";
    const body = typeof payload?.body === "string" ? payload.body.trim() : "";

    if (!conversationId || !body) {
      return NextResponse.json(
        { error: "A conversation and message are required." },
        { status: 400 },
      );
    }

    if (body.length > 2000) {
      return NextResponse.json(
        { error: "Messages must be 2,000 characters or fewer." },
        { status: 413 },
      );
    }

    const moderation = moderateChatMessage(body);
    if (!moderation.allowed) {
      return NextResponse.json(
        {
          error:
            moderation.warning ??
            "This message does not follow the Prominent Hearts chat rules.",
          code: "MESSAGE_BLOCKED_BY_MODERATION",
        },
        { status: 422 },
      );
    }

    const membership = await prisma.conversationMember.findFirst({
      where: { conversationId, memberUid: senderUid },
      select: { conversationId: true },
    });

    if (!membership) {
      return NextResponse.json(
        { error: "You are not a member of this conversation." },
        { status: 403 },
      );
    }

    const message = await prisma.message.create({
      data: {
        conversationId,
        senderUid,
        body,
      },
      select: {
        id: true,
        conversationId: true,
        senderUid: true,
        body: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ message }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Please sign in to send messages." }, { status: 401 });
    }

    if (
      error instanceof Error &&
      error.message === "FIREBASE_ADMIN_CREDENTIALS_MISSING"
    ) {
      console.error("Firebase Admin credentials are not configured for chat.");
      return NextResponse.json(
        { error: "Messaging is not configured yet." },
        { status: 503 },
      );
    }

    console.error("Chat message POST error:", error);
    return NextResponse.json(
      { error: "Unable to send this message right now." },
      { status: 500 },
    );
  }
}
