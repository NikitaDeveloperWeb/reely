import { NextResponse } from 'next/server';
import prisma from '@/prisma/prisma-client';
import { auth } from '@/shared/lib/auth/auth';

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const subscriptions = await prisma.subscriptions.findMany({
      where: {
        subscriberId: session.user.id,
      },
      include: {
        subscribedTo: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
    });

    return NextResponse.json(subscriptions);
  } catch (error) {
    console.error('GET /api/subscription/my', error);
    return NextResponse.json({ error: 'Server Error' }, { status: 500 });
  }
}
