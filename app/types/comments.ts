import { AnswerForComments, Avatar, Comments, User } from '@prisma/client';

export type CommentType = Comments & {
  user: (User & { avatar: Avatar | null }) | null;
  answerForComments: (AnswerForComments & { user: User & { avatar: Avatar | null } })[];
};
export type ReplyType = AnswerForComments & {
  user: User & { avatar: Avatar | null };
};
