import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#07080B",
          color: "#FAFAFA",
          border: "1px solid #27272A",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 24, fontWeight: 700 }}>
            <span>Hany Mamdouh</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 18,
              color: "#60A5FA",
              border: "1px solid #27272A",
              padding: "8px 18px",
              borderRadius: 999,
            }}
          >
            Cloud & Infrastructure Engineer
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", fontSize: 56, fontWeight: 700, lineHeight: 1.1 }}>
            Architecting scalable, resilient cloud systems.
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#A1A1AA", maxWidth: 940 }}>
            Interactive AWS Failover · Policy-Gated Linux CLI · Air-Gapped Private AI · IaC Proof
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #27272A",
            paddingTop: "24px",
            fontSize: 20,
            color: "#A1A1AA",
          }}
        >
          <span>Cairo, Egypt</span>
          <span style={{ color: "#60A5FA" }}>github.com/hanyMamdouh10</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
