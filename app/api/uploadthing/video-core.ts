import { createUploadthing, type FileRouter } from 'uploadthing/next';
import { auth } from '@/shared/lib/auth/auth';

const f = createUploadthing();

export const videoFileRouter = {
  videoUploader: f({ video: { maxFileSize: '1GB', maxFileCount: 1 } })
    .middleware(async ({ req }) => {
      const session = await auth();
      if (!session?.user) throw new Error('Unauthorized');
      return { userId: session.user.id };
    })
    .onUploadComplete(async ({ file }) => {
      console.log('Видео загружено:', file.url);
      return { videoUrl: file.url };
    }),
} satisfies FileRouter;

export type VideoFileRouter = typeof videoFileRouter;
