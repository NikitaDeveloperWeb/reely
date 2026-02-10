import { Metadata } from 'next';
import { ClientChannelVideos } from '@/shared/components/customs';
import { ProfileHeader } from '@/shared/components/customs/profile-header';
import prisma from '@/prisma/prisma-client';
import { getProfileById } from '@/shared/lib/get-profile-by-id';

export const metadata: Metadata = {
  title: 'Reely | Профиль',
};

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id: userId } = await params;

  const profile = await getProfileById(userId);

  if (!profile) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-semibold text-gray-800">Профиль не найден</h1>
        <p className="text-gray-500 mt-1">Пользователь не существует.</p>
      </div>
    );
  }

  // Найдём канал для видео
  const channel = await prisma.channel.findFirst({
    where: { userId },
    select: { id: true, name: true },
  });

  return (
    <div className="flex flex-col max-w-6xl mx-auto p-4 ">
      {/* Хедер профиля */}
      <div className="bg-white border-b border-gray-200 rounded-lg shadow-sm overflow-hidden">
        <div className="bg-linear-to-r from-blue-500 to-purple-600 h-24"></div>
        <div className="px-6 pb-6 relative -mt-12">
          <ProfileHeader profile={profile} />
        </div>
      </div>

      {/* Видео канала */}
      {channel ? (
        <div
          className="mt-8 pb-15npm install uploadthing@latest
">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Видео канала: <span className="font-bold">{channel.name}</span>
          </h2>
          <ClientChannelVideos channelId={channel.id} />
        </div>
      ) : (
        <div className="text-center py-12">
          <h3 className="text-xl font-medium text-gray-700">Канал не создан</h3>
          <p className="text-gray-500 mt-1">У этого пользователя пока нет видео.</p>
        </div>
      )}
    </div>
  );
}
