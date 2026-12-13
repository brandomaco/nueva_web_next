import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Next Idea Lab: practica el cambio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public/images/logo-dark.svg"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#0B0E1A", color: "white" }}>
        <img src={`data:image/svg+xml;base64,${logo}`} width={446} height={72} alt="" />
        <div style={{ display: "flex", fontSize: 68, lineHeight: 1.15, maxWidth: 980 }}>
          Los líderes no cambian escuchando. Cambian practicando.
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#00FFD9" }}>Practica el cambio</div>
      </div>
    ),
    size
  );
}
