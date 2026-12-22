/**
 * Platform-neutral deployment environment.
 * Prefer APP_ENV (Cloudflare Workers vars / .dev.vars). Fall back to VERCEL_ENV on Vercel.
 */
export function getDeploymentEnv(): string | undefined {
  return process.env.APP_ENV || process.env.VERCEL_ENV || undefined;
}

export function isProductionDeployment() {
  return getDeploymentEnv() === "production";
}

export function isPreviewDeployment() {
  return getDeploymentEnv() === "preview";
}

/** True when the build/runtime is Vercel (BotID is available). */
export function isVercelRuntime() {
  return process.env.VERCEL === "1";
}
