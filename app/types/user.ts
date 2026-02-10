import { Avatar, User } from '@prisma/client';

export type UserData =
  | (
      | (User & {
          avatar: Avatar | null;
        })
      | null
    )
  | undefined;
