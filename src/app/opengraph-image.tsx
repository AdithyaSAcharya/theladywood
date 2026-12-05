import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/config/site";

export const alt = `${SITE_CONFIG.name} — live band and original music`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Read once at module scope: the asset is the same for every request.
const heroData = await readFile(join(process.cwd(), "src/assets/images/hero.jpg"), "base64");
const heroSrc = `data:image/jpeg;base64,${heroData}`;

/** Social share card used by every page unless a page sets its own. */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ position: "relative", display: "flex", width: "100%", height: "100%", background: "#0e1f17" }}>
      <img
        src={heroSrc}
        alt=""
        width={1200}
        height={675}
        style={{ position: "absolute", inset: 0, objectFit: "cover" }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "56px 64px",
          backgroundImage: "linear-gradient(to top, rgba(14,31,23,0.95), rgba(14,31,23,0.1))",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 132,
            fontWeight: 800,
            color: "#efe9dc",
            letterSpacing: -4,
            lineHeight: 0.9,
          }}
        >
          THE <span style={{ color: "#ff5b3a", marginLeft: 28 }}>LADYWOOD</span>
        </div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 34, color: "#efe9dc" }}>
          Live band · Original music · Bookings open
        </div>
      </div>
    </div>,
    size,
  );
}
