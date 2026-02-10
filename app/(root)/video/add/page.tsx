import { VideoCreateForm } from '@/shared/components/customs/forms/video-create-form.tsx';

export default function NewVideoPage() {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Загрузить видео</h1>
      <VideoCreateForm />
    </div>
  );
}
