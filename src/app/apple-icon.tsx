import { ImageResponse } from "next/og";
import { LOGO_PATH, LOGO_VIEWBOX } from "@/components/ui/LogoMark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const logoSrc = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_VIEWBOX}"><path fill="#efe9dc" fill-rule="evenodd" d="${LOGO_PATH}"/></svg>`,
)}`;

/** The icon a phone uses when someone adds the site to their home screen. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        background: "#0e1f17",
      }}
    >
      <img src={logoSrc} alt="" width={116} height={100} />
    </div>,
    size,
  );
}
