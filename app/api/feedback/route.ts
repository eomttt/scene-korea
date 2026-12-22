import { handleFeedback } from "@/domains/feedback/utils/feedback-handler";
import { isVercelRuntime } from "@/common/utils/deployment-env";

export const runtime = "nodejs";

async function verifyBrowser() {
  if (!isVercelRuntime()) {
    // Cloudflare Workers: Turnstile is the bot check (required when not on Vercel).
    return true;
  }
  const { checkBotId } = await import("botid/server");
  return !(await checkBotId()).isBot;
}

export function POST(request: Request) {
  return handleFeedback(request, verifyBrowser);
}
