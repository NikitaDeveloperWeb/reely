import {
  AnswerForComments,
  Avatar,
  Category,
  Channel,
  Comments,
  Likes,
  User,
  Video,
  Views,
} from '@prisma/client';

// export type LikedType = Likes & {
//   user: User | null;
//   video: Video & {
//     channel: (Channel & { image: Avatar | null }) | null;
//     comments: (Comments & {
//       user: User | null;
//       answerForComments: (AnswerForComments & { user: User | null })[];
//     })[];
//     likes: Likes[];
//     views: Views[];
//     category: Category | null;
//   };
// };
export type LikedType = {
  id: string;
  title: string | null;
  wallpaper: string;
  views: { id: string }[];
  channelId: string;
  channelName: string | null;
  channelAvatar: string | null;
  videDate: Date;
};
