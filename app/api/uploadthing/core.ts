import { createUploadthing, type FileRouter } from 'uploadthing/next';
import { auth } from '@/shared/lib/auth/auth';

const f = createUploadthing();

// Основной роутер с изображениями и видео
export const ourFileRouter = {
  // Для аватаров и обложек
  imageUploader: f({ image: { maxFileSize: '4MB', maxFileCount: 1 } })
    .middleware(async ({ req }) => {
      const session = await auth();
      if (!session?.user) throw new Error('Unauthorized');
      return { userId: session.user.id };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      return { uploadedBy: metadata.userId, url: file.url };
    }),

  // Для загрузки видео
  videoUploader: f({ video: { maxFileSize: '1GB', maxFileCount: 1 } })
    .middleware(async ({ req }) => {
      const session = await auth();
      if (!session?.user) throw new Error('Unauthorized');
      return { userId: session.user.id };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log('Видео загружено:', file.url);
      return { videoUrl: file.url, uploadedBy: metadata.userId };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
