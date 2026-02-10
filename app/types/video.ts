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

export type VideoPlayerType = Video & {
  channel: (Channel & { image: Avatar | null }) | null;
  comments: (Comments & {
    user: (User & { avatar: Avatar | null }) | null;
    answerForComments: ((AnswerForComments & { user: User & { avatar: Avatar | null } }) | null)[];
  })[];
  likes: Likes[];
  views: Views[];
  category: Category | null;
  isWatched?: boolean;
};
export type VideoSuggestion = {
  id: string;
  title: string;
};
