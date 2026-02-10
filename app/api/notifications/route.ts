import { auth } from '@/shared/lib/auth/auth';
import prisma from '@/prisma/prisma-client';
import { NextResponse } from 'next/server';

// GET /api/notifications
export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const notifications = await prisma.notification.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' },
    take: 20,
  });

  return NextResponse.json(notifications);
}

// PATCH /api/notifications/mark-read
export async function PATCH(req: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { ids }: { ids?: string[] } = await req.json();

  if (!ids || !Array.isArray(ids)) {
    return NextResponse.json({ error: 'Invalid ids' }, { status: 400 });
  }

  await prisma.notification.updateMany({
    where: { id: { in: ids }, userId: session.user.id },
    data: { read: true },
  });

  return NextResponse.json({ success: true });
}
