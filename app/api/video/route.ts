import { auth } from '@/shared/lib/auth/auth';
import prisma from '@/prisma/prisma-client';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { title, description, src, wallpaper } = await req.json();

  if (!title || !src) {
    return NextResponse.json({ error: 'Title and src required' }, { status: 400 });
  }

  try {
    // Найдём канал автора
    const channel = await prisma.channel.findFirst({
      where: { userId: session.user.id },
    });

    if (!channel) {
      return NextResponse.json({ error: 'Channel not found' }, { status: 404 });
    }

    // Создаём видео
    const video = await prisma.video.create({
      data: {
        title,
        descriprion: description || '',
        src,
        wallpaper: wallpaper || null,
        channelId: channel.id,
      },
    });

    // Находим всех подписчиков канала
    const subscribers = await prisma.subscriptions.findMany({
      where: { subscribedToId: channel.id },
      include: { subscriber: true },
    });

    // Создаём уведомления для каждого подписчика
    if (subscribers.length > 0) {
      await prisma.notification.createMany({
        data: subscribers.map((sub) => ({
          title: 'Новое видео!',
          message: `${channel.name} только что опубликовал видео "${title}"`,
          type: 'NEW_VIDEO',
          userId: sub.subscriber.id,
        })),
      });
    }

    return NextResponse.json(video, { status: 201 });
  } catch (error) {
    console.error('POST /api/video', error);
    return NextResponse.json({ error: 'Server Error' }, { status: 500 });
  }
}
