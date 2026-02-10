import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/shared/lib/auth/auth';
import prisma from '@/prisma/prisma-client';

// POST: подписаться
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ channelId: string }> },
) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { channelId } = await params;

  try {
    // Проверим, существует ли канал
    const channel = await prisma.channel.findUnique({
      where: { id: channelId },
    });

    if (!channel) {
      return NextResponse.json({ error: 'Channel not found' }, { status: 404 });
    }

    // Проверим, подписан ли уже
    const existing = await prisma.subscriptions.findFirst({
      where: {
        subscriberId: session.user.id,
        subscribedToId: channelId,
      },
    });

    if (existing) {
      return NextResponse.json({ success: true }); // уже подписан
    }

    // Создаём подписку
    await prisma.subscriptions.create({
      data: {
        subscriber: { connect: { id: session.user.id } },
        subscribedTo: { connect: { id: channelId } },
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('POST /api/subscribe', error);
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 });
  }
}

// DELETE: отписаться
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ channelId: string }> },
) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { channelId } = await params;

  try {
    await prisma.subscriptions.deleteMany({
      where: {
        subscriberId: session.user.id,
        subscribedToId: channelId,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('DELETE /api/subscribe', error);
    return NextResponse.json({ error: 'Failed to unsubscribe' }, { status: 500 });
  }
}
