import { NextResponse } from 'next/server';
import { auth } from '@/shared/lib/auth/auth';
import prisma from '@/prisma/prisma-client';

// POST: добавить комментарий
export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { videoId, text } = await req.json();

  try {
    const comment = await prisma.comments.create({
      data: {
        text,
        video: { connect: { id: videoId } },
        user: { connect: { id: session.user.id } },
      },
      include: {
        user: { include: { avatar: true } },
      },
    });

    return NextResponse.json(comment);
  } catch (error) {
    console.error('POST /api/comment', error);
    return NextResponse.json({ error: 'Failed to add comment' }, { status: 500 });
  }
}
