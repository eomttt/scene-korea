import { initBotId } from "botid/client/core";

// BotID only runs on Vercel. Cloudflare builds leave NEXT_PUBLIC_ENABLE_BOTID unset.
if (process.env.NEXT_PUBLIC_ENABLE_BOTID === "true") {
  initBotId({ protect: [{ path: "/api/feedback", method: "POST" }] });
}
