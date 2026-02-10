import { NextResponse } from 'next/server';
import { auth } from '@/shared/lib/auth/auth';
import prisma from '@/prisma/prisma-client';

// DELETE: удалить комментарий + ответы
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id: commentId } = await params;

  try {
    // Удаляем все ответы → потом комментарий
    await prisma.answerForComments.deleteMany({
      where: { commentId },
    });

    const deleted = await prisma.comments.deleteMany({
      where: {
        id: commentId,
        userId: session.user.id, // только владелец
      },
    });

    if (deleted.count === 0) {
      return NextResponse.json({ error: 'Comment not found or unauthorized' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('DELETE /api/comment', error);
    return NextResponse.json({ error: 'Failed to delete comment' }, { status: 500 });
  }
}
// PATCH: редактировать комментарий
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id: commentId } = await params;
  const { text } = (await req.json()) as { text: string };

  if (!text || !text.trim()) {
    return NextResponse.json({ error: 'Текст обязателен' }, { status: 400 });
  }

  try {
    const updatedComment = await prisma.comments.update({
      where: {
        id: commentId,
        userId: session.user.id, // только владелец
      },
      data: {
        text: text.trim(),
        updatedAt: new Date(),
      },
    });

    return NextResponse.json(updatedComment);
  } catch (error) {
    console.error('PATCH /api/comment/[id]', error);
    return NextResponse.json({ error: 'Не удалось обновить комментарий' }, { status: 500 });
  }
}
