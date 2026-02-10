import { Avatar, Channel, User } from '@prisma/client';

export type ChannelInfo = Channel & {
  user: User | null;
  image: Avatar | null;
};
export type UpdateChannelData = {
  name: string;
  description: string;
};
