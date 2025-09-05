//The front gate of the integration, can direct different requests to their needed functions.

import router from "./router/oldrouter.mts";

Deno.serve({
  port: 8000,
  hostname: "127.0.0.1",
}, (req) => router(req));
