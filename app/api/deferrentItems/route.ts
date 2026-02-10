import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/shared/lib/auth/auth'; // ✅ Ваш конфиг
import prisma from '@/prisma/prisma-client';

export async function GET() {
  const session = await auth(); // или getServerSession(authOptions)
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const deferred = await prisma.deferred.findUnique({
    where: { userId: session.user.id },
    include: {
      deferredItems: {
        include: {
          video: {
            include: {
              channel: { include: { image: true } },
            },
          },
        },
      },
    },
  });

  const videos =
    deferred?.deferredItems.map((item) => ({
      id: item.video.id,
      title: item.video.title,
      wallpaper: item.video.wallpaper,
      channelId: item.video.channel?.id || '',
      channelName: item.video.channel?.name || '',
      channelAvatar: item.video.channel?.image?.src || '',
    })) || [];

  return NextResponse.json(videos);
}
