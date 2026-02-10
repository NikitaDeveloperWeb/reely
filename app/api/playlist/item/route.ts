import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/shared/lib/auth/auth';
import prisma from '@/prisma/prisma-client';

// POST: добавить видео в плейлист
export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { playlistId, videoId } = await req.json();

    if (!playlistId || !videoId) {
      return NextResponse.json({ error: 'playlistId and videoId required' }, { status: 400 });
    }

    // Проверим, что плейлист принадлежит пользователю
    const playlist = await prisma.playlists.findFirst({
      where: { id: playlistId, userId: session.user.id },
    });

    if (!playlist) {
      return NextResponse.json({ error: 'Playlist not found or access denied' }, { status: 403 });
    }

    // Проверим, нет ли уже такого видео
    const existing = await prisma.playlistsItem.findFirst({
      where: { playlistId, videoId },
    });

    if (existing) {
      return NextResponse.json({ success: true }); // уже есть
    }

    await prisma.playlistsItem.create({
      data: { playlistId, videoId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add video' }, { status: 500 });
  }
}

// DELETE: удалить видео из плейлиста
export async function DELETE(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id'); // PlaylistsItem.id

    if (!id) {
      return NextResponse.json({ error: 'Item id required' }, { status: 400 });
    }

    const item = await prisma.playlistsItem.findUnique({
      where: { id },
      include: {
        playlists: true,
      },
    });

    if (!item || item.playlists?.userId !== session.user.id) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    await prisma.playlistsItem.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to remove video' }, { status: 500 });
  }
}
