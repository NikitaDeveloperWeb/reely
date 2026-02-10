import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/prisma/prisma-client';
import { auth } from '@/shared/lib/auth/auth';
import { extractFileKey } from '@/shared/lib/extract-file-key';
import { utapi } from '@/shared/lib/upload-api';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  // ✅ Распаковываем params
  const { id } = await params;

  try {
    const video = await prisma.video.findUnique({
      where: { id: id },
      include: {
        channel: { include: { image: true } },
        comments: {
          include: {
            user: { include: { avatar: true } },
            answerForComments: {
              include: { user: { include: { avatar: true } } },
            },
          },
        },
        likes: true,
        views: true,
        category: true,
      },
    });

    if (!video) {
      return NextResponse.json({ error: 'Video not found' }, { status: 404 });
    }

    return NextResponse.json(video);
  } catch (error) {
    console.error('GET /api/video/[id]', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // ✅ Распаковываем params
  const { id } = await params;

  if (!id) {
    return NextResponse.json({ error: 'Video ID is required' }, { status: 400 });
  }

  const { title, descriprion, wallpaper } = await req.json();

  try {
    // Проверяем, существует ли видео и принадлежит ли пользователю
    const video = await prisma.video.findUnique({
      where: { id },
      include: {
        channel: true,
      },
    });
    if (video?.wallpaper && video.wallpaper !== wallpaper) {
      const oldFileKey = extractFileKey(video.wallpaper);
      if (oldFileKey) {
        try {
          await utapi.deleteFiles(oldFileKey);
          console.log('🗑️ Старая обложка удалена:', oldFileKey);
        } catch (err) {
          console.error('❌ Не удалось удалить старую обложку:', err);
        }
      }
    }
    if (!video) {
      return NextResponse.json({ error: 'Video not found' }, { status: 404 });
    }

    // Проверка владельца
    if (video.channel?.userId !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Обновляем видео
    const updatedVideo = await prisma.video.update({
      where: { id },
      data: {
        title,
        descriprion, // ⚠️ Опечатка: должно быть description
        wallpaper,
      },
    });

    return NextResponse.json(updatedVideo);
  } catch (error) {
    console.error('PATCH /api/video/[id]', error);
    return NextResponse.json({ error: 'Server Error' }, { status: 500 });
  }
}
