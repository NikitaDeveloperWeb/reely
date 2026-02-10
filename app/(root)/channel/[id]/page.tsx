import { ChannelPageContent } from '@/shared/components/customs/channel-page-content';

export const metadata = {
  title: 'Канал',
};

export default async function ChannelPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: channelId } = await params;

  return <ChannelPageContent channelId={channelId} />;
}
