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

export type UserAuthType =
  | (User & {
      channel:
        | (Channel & {
            image: Avatar | null;
            video:
              | (Video & {
                  channel: (Channel & { image: Avatar | null }) | null;
                  comments: (Comments & {
                    user: User | null;
                    answerForComments: (AnswerForComments & { user: User | null })[];
                  })[];
                  likes: Likes[];
                  views: Views[];
                  category: Category | null;
                })[]
              | null;
          })
        | null;
    })
  | null;
