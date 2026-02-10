import NextAuth, { DefaultSession } from 'next-auth';
import Google from 'next-auth/providers/google';
import Credentials from 'next-auth/providers/credentials';
import prisma from '@/prisma/prisma-client';
import { compare } from 'bcrypt';
import toast from 'react-hot-toast';
import { signInSchema } from './zod';
import { Avatar, Channel } from '@prisma/client';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      role: string;
      firstName: string;
      lastName: string;
      username: string;
      phone: string | null;
      emailVerified: Date | null;

      avatar: Avatar | null;
      channel: Channel | null;
    } & DefaultSession['user'];
  }

  interface User {
    id: string;
    firstName: string;
    lastName: string;
    phone: string | null;
    role: string;
    emailVerified: Date | null;

    username: string;
    avatar: Avatar | null;
    channel: Channel | null;
  }
}

declare module '@auth/core/jwt' {
  /** Returned by the `jwt` callback and `auth`, when using JWT sessions */
  interface JWT {
    id: string;
    firstName: string;
    lastName: string;
    phone: string | null;
    role: string;
    username: string;
    emailVerified: Date | null;
    avatar: Avatar | null;
    channel: Channel | null;
  }
}

export const authOptions = {};

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email', placeholder: 'example@mail.ru' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        try {
          const { email, password } = await signInSchema.parseAsync(credentials);
          const user = await prisma.user.findFirst({
            where: { email: email },
            include: {
              avatar: true,
              channel: true,
            },
          });

          if (!user) {
            console.log('Пользователь не найден');
            toast.error('Пользователь не найден.');
            return null;
          }

          if (user.emailVerified === null) {
            console.log('Email не подтверждён');
            toast.error('Email не подтверждён');

            return null;
          }

          const isPasswordValid = await compare(password, user.password);

          if (!isPasswordValid) {
            console.log('Неверный пароль');
            toast.error('Неверный пароль');

            return null;
          }

          return {
            id: user.id,
            firstName: user.firstname,
            lastName: user.lastName,
            email: user.email,
            phone: user.phone,
            username: user.username,
            role: user.role,
            avatar: user.avatar,
            channel: user.channel,
            emailVerified: user.emailVerified,
          };
        } catch (error) {
          if (error instanceof Error && 'issues' in error) {
            console.error('Ошибка валидации:', error.issues);
          } else {
            console.error('Ошибка авторизации:', error);
            toast.error('Ошибка авторизации.');
          }
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
  },
  secret: process.env.AUTH_SECRET,
  callbacks: {
    // Сохраняем данные в JWT
    async jwt({ token, user }) {
      if (user) {
        // `user` доступен только при первом входе
        token.id = user.id;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
        token.phone = user.phone;
        token.username = user.username;
        token.role = user.role;
        token.avatar = user.avatar;
        token.channel = user.channel;
        token.emailVerified = user.emailVerified;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.firstName = token.firstName as string;
        session.user.lastName = token.lastName as string;
        session.user.username = token.username as string;
        session.user.phone = token.phone as string | null;
        session.user.role = token.role as string;
        session.user.avatar = token.avatar as Avatar | null;
        session.user.channel = token.channel as Channel | null;
        session.user.emailVerified = token.emailVerified;
      }
      return session;
    },
  },
});
