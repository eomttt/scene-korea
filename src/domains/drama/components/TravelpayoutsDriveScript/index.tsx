const DEFAULT_SRC = "https://emrldtp.cc/NjIyMjM0.js?t=622234";

export function isTravelpayoutsDriveEnabled() {
  return process.env.NEXT_PUBLIC_TRAVELPAYOUTS_DRIVE_ENABLED !== "false";
}

export function getTravelpayoutsDriveSrc() {
  return process.env.NEXT_PUBLIC_TRAVELPAYOUTS_DRIVE_SRC || DEFAULT_SRC;
}

/**
 * Inline Travelpayouts Drive loader for <head>.
 * Renders a raw script tag so the connection verifier can detect it on every page.
 */
export function TravelpayoutsDriveScript() {
  if (!isTravelpayoutsDriveEnabled()) return null;
  const src = getTravelpayoutsDriveSrc();
  return (
    <script
      id="travelpayouts-drive"
      data-cmp-ab="2"
      data-noptimize="1"
      data-cfasync="false"
      data-wpfc-render="false"
      data-no-defer="1"
      dangerouslySetInnerHTML={{
        __html: `(function(){var script=document.createElement("script");script.async=1;script.setAttribute("data-cmp-ab","2");script.src=${JSON.stringify(src)};document.head.appendChild(script);})();`,
      }}
    />
  );
}
