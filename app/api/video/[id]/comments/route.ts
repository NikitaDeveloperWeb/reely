import { NextResponse } from 'next/server';
import prisma from '@/prisma/prisma-client';

// GET: получить все комментарии к видео + ответы
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id: videoId } = await params;

  try {
    const comments = await prisma.comments.findMany({
      where: {
        videoId,
      },
      include: {
        user: {
          include: {
            avatar: true,
          },
        },
        answerForComments: {
          include: {
            user: {
              include: {
                avatar: true,
              },
            },
          },
          orderBy: {
            createdAt: 'asc',
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(comments);
  } catch (error) {
    console.error('GET /api/video/[id]/comments', error);
    return NextResponse.json({ error: 'Не удалось загрузить комментарии' }, { status: 500 });
  }
}
