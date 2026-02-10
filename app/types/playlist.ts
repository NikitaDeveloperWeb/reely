import {
  AnswerForComments,
  Avatar,
  Category,
  Channel,
  Comments,
  Likes,
  Playlists,
  PlaylistsItem,
  User,
  Video,
  Views,
} from '@prisma/client';

export type PlaylistType =
  | Playlists & {
      user: User | null;
      playlistsItems:
        | (PlaylistsItem & {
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
                })
              | null;
          })[]
        | null;
    };

export type PlaylistItemsTypes =
  | (PlaylistsItem & {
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
          })
        | null;
    })[]
  | null
  | undefined;
