import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/shared/lib/auth/auth';
import prisma from '@/prisma/prisma-client';

// ✅ Получить все лайки пользователя
export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const userLikes = await prisma.likes.findMany({
      where: { userId: session.user.id },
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
      orderBy: {
        createdAt: 'desc',
      },
    });

    const videos = userLikes.map((like) => ({
      id: like.video.id,
      title: like.video.title,
      wallpaper: like.video.wallpaper,
      channelId: like.video.channel?.id || '',
      channelName: like.video.channel?.name || '',
      channelAvatar: like.video.channel?.image?.src || null,
      videDate: like.video.date,
    }));

    return NextResponse.json(videos);
  } catch (error) {
    console.error('GET /api/likes error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// ✅ Добавить/удалить лайк
export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { videoId, action } = await req.json(); // action: 'like' | 'unlike'
  if (!videoId) {
    return NextResponse.json({ error: 'Video ID required' }, { status: 400 });
  }

  try {
    const existingLike = await prisma.likes.findUnique({
      where: {
        userId_videoId: {
          userId: session.user.id,
          videoId,
        },
      },
    });

    if (action === 'like') {
      if (!existingLike) {
        await prisma.likes.create({
          data: {
            user: { connect: { id: session.user.id } },
            video: { connect: { id: videoId } },
          },
        });
      }
      return NextResponse.json({ liked: true });
    }

    if (action === 'unlike') {
      if (existingLike) {
        await prisma.likes.delete({
          where: { id: existingLike.id },
        });
      }
      return NextResponse.json({ liked: false });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('POST /api/likes error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
