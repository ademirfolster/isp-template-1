import { createRouteHandler } from "uploadthing/next";
import { ourFileRouter } from "./core"; // Você ainda vai criar o core.ts

export const { GET, POST } = createRouteHandler({
  router: ourFileRouter,
});
