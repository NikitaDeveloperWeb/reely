import prisma from '@/prisma/prisma-client';
import { auth } from '@/shared/lib/auth/auth';
import { extractFileKey } from '@/shared/lib/extract-file-key';
import { utapi } from '@/shared/lib/upload-api';
import { NextResponse } from 'next/server';

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  if (!session || session.user.id !== id) {
    return new NextResponse('Unauthorized', { status: 401 });
  }

  const { avatarUrl } = await req.json();

  // Получаем старый аватар
  const existingAvatar = await prisma.avatar.findUnique({
    where: { userId: id },
  });

  let avatar;
  if (existingAvatar) {
    // Удаляем старый файл, если URL изменился
    if (existingAvatar.src && existingAvatar.src !== avatarUrl) {
      const oldFileKey = extractFileKey(existingAvatar.src);
      if (oldFileKey) {
        try {
          await utapi.deleteFiles(oldFileKey);
          console.log('✅ Старый файл удалён:', oldFileKey);
        } catch (err) {
          console.error('❌ Ошибка при удалении файла:', err);
        }
      }
    }

    avatar = await prisma.avatar.update({
      where: { id: existingAvatar.id },
      data: { src: avatarUrl },
    });
  } else {
    avatar = await prisma.avatar.create({
      data: { src: avatarUrl, userId: id },
    });
  }

  return NextResponse.json({ success: true, avatar });
}
