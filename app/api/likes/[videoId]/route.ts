import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/shared/lib/auth/auth';
import prisma from '@/prisma/prisma-client';

export async function GET(req: NextRequest, { params }: { params: { videoId: string } }) {
  const param = await params;
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const like = await prisma.likes.findUnique({
      where: {
        userId_videoId: {
          userId: session.user.id,
          videoId: param.videoId,
        },
      },
      select: { id: true },
    });

    return NextResponse.json({ isLiked: !!like });
  } catch (error) {
    console.error('GET /api/likes/[videoId]', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
