import prisma from '@/prisma/prisma-client';

export const getProfileById = async (userId: string) => {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      firstname: true,
      lastName: true,
      username: true,
      email: true,
      avatar: { select: { src: true } },
      channel: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });
};
