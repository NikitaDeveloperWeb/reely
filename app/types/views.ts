export type UserViewType = {
  id: string;
  videoId: string;
  title: string | null;
  wallpaper: string;
  date: Date;
  views: number;
  channel: {
    id: string;
    name: string;
    avatar: string;
  };
  watchedAt: Date;
};
