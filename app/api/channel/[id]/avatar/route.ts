import { auth } from '@/shared/lib/auth/auth';
import prisma from '@/prisma/prisma-client';
import { NextResponse } from 'next/server';
import { extractFileKey } from '@/shared/lib/extract-file-key';
import { utapi } from '@/shared/lib/upload-api';

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: channelId } = await params;
    const session = await auth();

    // Проверка авторизации
    if (!session?.user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    // Проверка, что канал принадлежит пользователю
    const channel = await prisma.channel.findUnique({
      where: { id: channelId },
      include: { user: true },
    });

    if (!channel || channel.userId !== session.user.id) {
      return new NextResponse('Forbidden', { status: 403 });
    }

    const { imageUrl } = await req.json();
    const existingAvatar = await prisma.avatar.findUnique({
      where: { channelId: channelId },
    });

    if (existingAvatar && existingAvatar.src !== imageUrl) {
      const oldFileKey = extractFileKey(existingAvatar.src);
      if (oldFileKey) {
        await utapi.deleteFiles(oldFileKey);
      }
    }
    // Найдём или создадим аватар
    let avatar = await prisma.avatar.findUnique({
      where: { channelId },
    });

    if (avatar) {
      avatar = await prisma.avatar.update({
        where: { id: avatar.id },
        data: { src: imageUrl },
      });
    } else {
      avatar = await prisma.avatar.create({
        data: {
          src: imageUrl,
          channelId: channelId,
        },
      });
    }

    return NextResponse.json({ success: true, avatar });
  } catch (error) {
    console.error('[UPDATE_CHANNEL_AVATAR]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}
