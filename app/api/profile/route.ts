import { NextResponse } from 'next/server';
import { auth } from '@/shared/lib/auth/auth';
import prisma from '@/prisma/prisma-client';

// PATCH: обновить профиль
export async function PATCH(req: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { firstname, lastName, username } = await req.json();

  try {
    const updatedUser = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        firstname: firstname?.trim() || null,
        lastName: lastName?.trim() || null,
        username: username?.trim() || null,
      },
    });

    return NextResponse.json(updatedUser);
  } catch (error) {
    console.error('PATCH /api/profile', error);
    return NextResponse.json({ error: 'Не удалось обновить профиль' }, { status: 500 });
  }
}
