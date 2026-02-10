import { NextResponse } from 'next/server';
import prisma from '@/prisma/prisma-client';

// GET: получить данные пользователя по ID
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id: userId } = await params;

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        avatar: true,
        channel: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json({ error: 'Пользователь не найден' }, { status: 404 });
    }

    // Приведём к нужной структуре
    return NextResponse.json({
      id: user.id,
      firstname: user.firstname,
      lastName: user.lastName,
      username: user.username,
      email: user.email,
      avatar: user.avatar ? { src: user.avatar.src } : null,
      channel: user.channel,
    });
  } catch (error) {
    console.error('GET /api/user/[id]', error);
    return NextResponse.json({ error: 'Не удалось загрузить профиль' }, { status: 500 });
  }
}
