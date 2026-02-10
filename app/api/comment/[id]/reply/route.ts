import { NextResponse } from 'next/server';
import { auth } from '@/shared/lib/auth/auth';
import prisma from '@/prisma/prisma-client';

// POST: ответить на комментарий
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id: commentId } = await params;

  try {
    const { text } = (await req.json()) as { text: string };

    if (!text || !text.trim()) {
      return NextResponse.json({ error: 'Текст ответа обязателен' }, { status: 400 });
    }

    const reply = await prisma.answerForComments.create({
      data: {
        text: text.trim(),
        comment: { connect: { id: commentId } },
        user: { connect: { id: session.user.id } },
      },
      include: {
        user: {
          include: {
            avatar: true,
          },
        },
      },
    });

    return NextResponse.json(reply);
  } catch (error) {
    console.error('POST /api/comment/[id]/reply', error);
    return NextResponse.json({ error: 'Не удалось добавить ответ' }, { status: 500 });
  }
}
