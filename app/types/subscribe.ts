export type SubscribeUser = {
  id: string;
  subscriberId: string;
  subscribedToId: string;
  createdAt: string; // ← string (ISO)
  updatedAt: string; // ← string (ISO)
  subscribedTo: {
    id: string;
    name: string | null;
    image: { src: string } | null;
  } | null;
};
