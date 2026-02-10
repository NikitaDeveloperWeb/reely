/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { UploadButton } from '@/shared/lib/uploadthing';

interface Props {
  onUpload: (url: string) => void;
  initialUrl?: string;
  label?: string;
  type?: 'WALPAPER' | 'AVATAR';
}

export const ImageUploadUploadThing: React.FC<Props> = ({
  onUpload,
  initialUrl,
  label = 'Загрузить изображение',
  type,
}) => {
  const [imageUrl, setImageUrl] = useState<string | null>(initialUrl || null);

  return (
    <div className="space-y-4">
      {imageUrl ? (
        <div
          className={
            type === 'WALPAPER'
              ? 'relative w-200 h-100  overflow-hidden '
              : 'relative w-50 h-50 rounded-full overflow-hidden'
          }>
          <img src={imageUrl} alt="Preview" className="object-cover" />
        </div>
      ) : null}

      <UploadButton
        endpoint="imageUploader"
        onBeforeUploadBegin={(files) => {
          // Логируем тип файла
          console.log('📁 Загружаемый файл:', files[0].name, files[0].type);
          return files;
        }}
        onClientUploadComplete={(res) => {
          const url = res[0].url;
          console.log('✅ URL получен:', url);
          setImageUrl(url);
          onUpload(url);
          toast.success('Изображение загружено');
        }}
        onUploadError={(error) => {
          console.error('❌ Ошибка загрузки:', error);
          toast.error(`Ошибка: ${error.message}`);
        }}
      />

      <p className="text-sm text-gray-500">{label}</p>
    </div>
  );
};
