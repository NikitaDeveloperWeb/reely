'use client';

import { ChannelEditForm } from '@/shared/components/customs/forms/channel-edit-form';
import { useChannel } from '@/shared/hooks/use-channel';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React from 'react';
import { useEffect } from 'react';

export default function EditChannelPage({ params }: { params: Promise<{ id: string }> }) {
  // ✅ Распаковываем params с помощью React.use()
  const { id } = React.use(params);

  const { data: session } = useSession();
  const router = useRouter();
  const { data: channel } = useChannel(id);

  useEffect(() => {
    if (channel && session?.user.id !== channel.author) {
      router.push(`/channel/${id}`);
    }
  }, [channel, session, router, id]);

  if (channel && session?.user.id !== channel.author) {
    return null;
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Редактирование канала</h1>
      <ChannelEditForm channelId={id} />
    </div>
  );
}
