import { createRouteHandler } from 'uploadthing/next';
import { ourFileRouter } from './core';

// Создаёт /api/uploadthing
export const { GET, POST } = createRouteHandler({
  router: ourFileRouter,
});
