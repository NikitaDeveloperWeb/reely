'use client';

import { UploadButton } from '@uploadthing/react';
import { OurFileRouter } from '@/app/api/uploadthing/core'; // ✅ Единый роутер
import { useState } from 'react';
import toast from 'react-hot-toast';

export function VideoUploadButton({ onUpload }: { onUpload: (url: string) => void }) {
  const [isUploading, setIsUploading] = useState(false);

  return (
    <div>
      <UploadButton<OurFileRouter, 'videoUploader'>
        endpoint="videoUploader" // ✅ Теперь существует
        onUploadBegin={() => {
          setIsUploading(true);
          toast.loading('Загрузка видео...', { id: 'upload-video' });
        }}
        onClientUploadComplete={(res) => {
          setIsUploading(false);
          toast.dismiss('upload-video');
          console.log('✅ Видео загружено:', res[0].url);
          onUpload(res[0].url);
          toast.success('Видео загружено');
        }}
        onUploadError={(error) => {
          setIsUploading(false);
          toast.dismiss('upload-video');
          toast.error(`Ошибка: ${error.message}`);
        }}
      />
    </div>
  );
}
