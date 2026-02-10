import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/shared/lib/auth/auth';
import prisma from '@/prisma/prisma-client';

// GET: все плейлисты пользователя
export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const playlists = await prisma.playlists.findMany({
      where: { userId: session.user.id },
      include: {
        user: true,
        playlistsItems: {
          include: {
            video: {
              include: {
                channel: { include: { image: true } },
                likes: true,
                views: true,
              },
            },
            playlists: {
              // ✅ Добавьте это
              select: {
                userId: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(playlists);
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST: создать плейлист
export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { name, description } = await req.json();

    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }

    const playlist = await prisma.playlists.create({
      data: {
        name,
        descriprion: description || '',
        user: { connect: { id: session.user.id } },
      },
    });

    return NextResponse.json(playlist);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create playlist' }, { status: 500 });
  }
}

// DELETE: удалить плейлист
export async function DELETE(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Playlist id is required' }, { status: 400 });
    }

    await prisma.playlists.deleteMany({
      where: {
        id,
        userId: session.user.id,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete playlist' }, { status: 500 });
  }
}
