import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SHARE_IMAGE } from "@/lib/seo";

export const SHARE_IMAGE_ALT = SHARE_IMAGE.alt;
export const SHARE_IMAGE_SIZE = { width: SHARE_IMAGE.width, height: SHARE_IMAGE.height };

/**
 * The 1200×630 card shown when a page is shared (Open Graph and Twitter):
 * the ByRoice logo and tagline on black. Generated once at build time.
 */
export async function renderShareImage() {
  const logo = await readFile(join(process.cwd(), "public/assets/logo-white.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#000000",
          color: "#ffffff",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse, not the page */}
        <img src={logoSrc} width={520} height={184} alt="" />
        <div style={{ width: 96, height: 3, marginTop: 56, background: "#FFE100" }} />
        <div
          style={{
            marginTop: 40,
            fontSize: 34,
            letterSpacing: 10,
            textTransform: "uppercase",
            color: "#FFE100",
          }}
        >
          Audit. Strategy. Execution.
        </div>
      </div>
    ),
    SHARE_IMAGE_SIZE,
  );
}
