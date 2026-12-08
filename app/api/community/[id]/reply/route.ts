// app/api/community/[id]/reply/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// در Next.js 16، context.params یک Promise است
export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const { body } = (await req.json()) as { body: string };
    const text = typeof body === "string" ? body.trim() : "";
    if (!text || text.length > 5000) {
      return NextResponse.json(
        { error: "Reply must be between 1 and 5000 characters" },
        { status: 400 }
      );
    }

    // چون در مدل Reply فقط author/role متن ساده داریم، فعلاً ثابت می‌گذاریم
    const reply = await prisma.reply.create({
      data: {
        threadId: id,
        body: text,
        author: "Demo User",
        role: "Community member",
      },
    });

    // شمارنده replies در خود Thread
    await prisma.thread.update({
      where: { id },
      data: {
        replies: { increment: 1 },
      },
    });

    return NextResponse.json({
      id: reply.id,
      body: reply.body,
      author: reply.author,
      role: reply.role,
      createdAt: reply.createdAt.toISOString(),
    });
  } catch (err) {
    console.error("POST /api/community/[id]/reply failed", err);
    return NextResponse.json(
      { error: "Failed to post reply" },
      { status: 500 }
    );
  }
}
