import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#1b4332",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
          <div style={{ width: "16px", height: "3px", backgroundColor: "#e6b15a" }} />
          <div style={{ width: "16px", height: "3px", backgroundColor: "#f3efe6" }} />
          <div style={{ width: "11px", height: "3px", backgroundColor: "#f3efe6" }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
