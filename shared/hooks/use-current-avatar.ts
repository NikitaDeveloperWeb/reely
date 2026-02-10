import { useSession } from 'next-auth/react';
import { useEffect } from 'react';

export const useCurrentAvatar = () => {
  const { update } = useSession();

  useEffect(() => {
    update();
  }, [update]);

  return useSession().data?.user.avatar?.src;
};
