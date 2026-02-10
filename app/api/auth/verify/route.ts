import prisma from '@/prisma/prisma-client';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { token, email } = await request.json();

    // Ищем токен
    const existingToken = await prisma.verificationToken.findFirst({
      where: { token, identifier: email },
    });

    if (!existingToken) {
      return NextResponse.json({ error: 'Неверный токен' }, { status: 400 });
    }

    // Проверяем срок действия
    if (existingToken.expires < new Date()) {
      return NextResponse.json({ error: 'Токен просрочен' }, { status: 400 });
    }

    // Обновляем пользователя
    await prisma.user.update({
      where: {
        email: email,
      },
      data: { emailVerified: new Date() },
    });

    // Удаляем токен
    await prisma.verificationToken.delete({
      where: { token },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Ошибка подтверждения:', error);
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}
