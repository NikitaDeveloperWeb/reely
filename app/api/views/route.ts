import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/shared/lib/auth/auth';
import prisma from '@/prisma/prisma-client';

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const views = await prisma.views.findMany({
      where: {
        userId: session.user.id,
      },
      orderBy: {
        updatedAt: 'desc',
      },
      include: {
        video: {
          include: {
            channel: {
              include: {
                image: true,
              },
            },
            likes: true,
            views: true,
          },
        },
      },
    });

    // Преобразуем в нужный формат
    const result = views.map((view) => ({
      id: view.id,
      videoId: view.video.id,
      title: view.video.title,
      wallpaper: view.video.wallpaper,
      date: view.video.createdAt,
      views: view.video.views.length,
      channel: {
        id: view.video.channel?.id || '',
        name: view.video.channel?.name || '',
        avatar: view.video.channel?.image?.src || '',
      },
      watchedAt: view.createdAt,
    }));

    return NextResponse.json(result);
  } catch (error) {
    console.error('GET /api/views', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { videoId } = await req.json();

    if (!videoId) {
      return NextResponse.json({ error: 'videoId is required' }, { status: 400 });
    }

    // Создаём или обновляем запись (если уже есть — не дублируем)
    const view = await prisma.views.upsert({
      where: {
        userId_videoId: {
          userId: session.user.id,
          videoId,
        },
      },
      update: {
        updatedAt: new Date(),
      },
      create: {
        user: { connect: { id: session.user.id } },
        video: { connect: { id: videoId } },
      },
    });

    return NextResponse.json({ success: true, view });
  } catch (error) {
    console.error('POST /api/views', error);
    return NextResponse.json({ error: 'Failed to record view' }, { status: 500 });
  }
}
export async function DELETE(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await prisma.views.deleteMany({
      where: {
        userId: session.user.id,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('DELETE /api/views', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
