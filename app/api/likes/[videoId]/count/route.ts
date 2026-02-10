import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/prisma/prisma-client';

export async function GET(req: NextRequest, { params }: { params: { videoId: string } }) {
  const param = await params;
  try {
    const count = await prisma.likes.count({
      where: { videoId: param.videoId },
    });
    return NextResponse.json({ count });
  } catch (error) {
    console.error('GET /api/likes/[videoId]/count', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
