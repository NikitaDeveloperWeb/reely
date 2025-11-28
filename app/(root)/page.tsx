import { Categories } from '@/shared/components/customs';
import { VideosGroup } from '@/shared/components/customs';

export default async function Home() {
  return (
    <div className="w-full">
      <Categories />
      <div className="w-full">
        <VideosGroup />
      </div>
    </div>
  );
}
