import { NextResponse } from 'next/server';
import { auth } from '@/shared/lib/auth/auth';
import prisma from '@/prisma/prisma-client';
// PATCH: редактировать ответ
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id: replyId } = await params;
  const { text } = (await req.json()) as { text: string };

  if (!text || !text.trim()) {
    return NextResponse.json({ error: 'Текст обязателен' }, { status: 400 });
  }

  try {
    const updatedReply = await prisma.answerForComments.update({
      where: {
        id: replyId,
        userId: session.user.id,
      },
      data: {
        text: text.trim(),
        updatedAt: new Date(),
      },
    });

    return NextResponse.json(updatedReply);
  } catch (error) {
    console.error('PATCH /api/reply/[id]', error);
    return NextResponse.json({ error: 'Не удалось обновить ответ' }, { status: 500 });
  }
}
// DELETE: удалить ответ
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id: replyId } = await params;

  try {
    const deleted = await prisma.answerForComments.deleteMany({
      where: {
        id: replyId,
        userId: session.user.id, // только владелец
      },
    });

    if (deleted.count === 0) {
      return NextResponse.json({ error: 'Ответ не найден или недостаточно прав' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('DELETE /api/reply/[id]', error);
    return NextResponse.json({ error: 'Не удалось удалить ответ' }, { status: 500 });
  }
}
