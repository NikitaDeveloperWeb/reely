import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/shared/lib/auth/auth';
import prisma from '@/prisma/prisma-client';

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { videoId } = await req.json();
  if (!videoId) return NextResponse.json({ error: 'Video ID required' }, { status: 400 });

  const video = await prisma.video.findUnique({
    where: { id: videoId },
    include: { channel: { include: { image: true } } },
  });

  if (!video) return NextResponse.json({ error: 'Video not found' }, { status: 404 });

  let deferred = await prisma.deferred.findUnique({
    where: { userId: session.user.id },
  });

  if (!deferred) {
    deferred = await prisma.deferred.create({
      data: { user: { connect: { id: session.user.id } } },
    });
  }

  const existing = await prisma.deferredItem.findFirst({
    where: {
      deferredId: deferred.id,
      videoId,
    },
  });

  if (existing) {
    return NextResponse.json({ error: 'Already in deferred' }, { status: 409 });
  }

  await prisma.deferredItem.create({
    data: {
      deferred: { connect: { id: deferred.id } },
      video: { connect: { id: videoId } },
    },
  });

  return NextResponse.json({
    id: video.id,
    title: video.title,
    wallpaper: video.wallpaper,
    channelId: video.channel?.id || '',
    channelName: video.channel?.name || '',
    channelAvatar: video.channel?.image?.src || '',
  });
}
export async function DELETE(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { videoId } = await req.json();
  if (!videoId) {
    return NextResponse.json({ error: 'Video ID required' }, { status: 400 });
  }

  try {
    // Найти `Deferred` пользователя
    console.log({
      userId: session.user.id,
      videoId: videoId,
    });
    const deferred = await prisma.deferred.findUnique({
      where: { userId: session.user.id },
    });

    if (!deferred) {
      return NextResponse.json({ error: 'No deferred list found' }, { status: 404 });
    }

    // Найти `DeferredItem`
    const existingItem = await prisma.deferredItem.findFirst({
      where: {
        deferredId: deferred.id,
        videoId,
      },
    });

    if (!existingItem) {
      return NextResponse.json({ error: 'Video not in deferred' }, { status: 404 });
    }

    // Удалить из отложенных
    await prisma.deferredItem.delete({
      where: { id: existingItem.id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('DELETE /api/deferred error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    // Найти `Deferred` пользователя
    const deferred = await prisma.deferred.findUnique({
      where: { userId: session.user.id },
      include: {
        deferredItems: {
          include: {
            video: {
              include: {
                channel: {
                  include: {
                    image: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    // Преобразовать в массив видео
    const videos =
      deferred?.deferredItems.map((item) => ({
        id: item.video.id,
        title: item.video.title,
        date: item.video.createdAt,
        wallpaper: item.video.wallpaper,
        channelId: item.video.channel?.id,
        channelName: item.video.channel?.name,
        channelAvatar: item.video.channel?.image?.src || null,
      })) || [];

    return NextResponse.json(videos);
  } catch (error) {
    console.error('API /deferred GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
