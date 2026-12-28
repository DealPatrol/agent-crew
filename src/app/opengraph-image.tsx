import { ImageResponse } from "next/og";

import { brand } from "@/config/brand";

export const alt = `${brand.name}: collected invoices, closed quotes, and quiet mornings`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const prices = "Office Team $1,000 + $500/mo  ·  Plus $2,000 + $1,000/mo  ·  Full $3,000 + $1,500/mo";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#143028",
          color: "#f3efe6",
          padding: "64px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: "0.12em" }}>
          {brand.name.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 68, lineHeight: 1.05 }}>
            Collected invoices, closed quotes, quiet mornings
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 32, color: "#e6b15a" }}>
            {`Set up for you in ${brand.setupDays} days`}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26 }}>{prices}</div>
      </div>
    ),
    { ...size },
  );
}
