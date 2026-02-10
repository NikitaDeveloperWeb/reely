import { NextResponse } from 'next/server';
import prisma from '@/prisma/prisma-client';
import { auth } from '@/shared/lib/auth/auth';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();

  const isSubscribed = session?.user
    ? await prisma.subscriptions.findFirst({
        where: { subscriberId: session.user.id, subscribedToId: id },
      })
    : null;

  try {
    const channel = await prisma.channel.findUnique({
      where: { id },
      include: {
        image: true,
        subscriptions: true,
        _count: {
          select: { video: true },
        },
      },
    });

    if (!channel) {
      return NextResponse.json({ error: 'Channel not found' }, { status: 404 });
    }

    return NextResponse.json({
      id: channel.id,
      name: channel.name,
      author: channel.userId,
      description: channel.description,
      avatar: channel.image?.src,
      subscribersCount: channel.subscriptions.length,
      videoCount: channel._count.video,
      isSubscribed: !!isSubscribed,
    });
  } catch (error) {
    console.error('GET /api/channel/[id]', error);
    return NextResponse.json({ error: 'Server Error' }, { status: 500 });
  }
}
// PATCH: обновить канал
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const { name, description } = await req.json();

  try {
    // Проверяем, владелец ли
    const channel = await prisma.channel.findUnique({
      where: { id },
    });

    if (!channel || channel.userId !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const updatedChannel = await prisma.channel.update({
      where: { id },
      data: {
        name: name?.trim(),
        description: description?.trim(),
      },
    });

    return NextResponse.json(updatedChannel);
  } catch (error) {
    console.error('PATCH /api/channel/[id]', error);
    return NextResponse.json({ error: 'Failed to update channel' }, { status: 500 });
  }
}
