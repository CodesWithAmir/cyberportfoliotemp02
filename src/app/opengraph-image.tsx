import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.role}`;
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
          padding: "68px 76px",
          backgroundColor: "#0A0A0C",
          color: "#EDEDED",
          fontFamily: "sans-serif",
          backgroundImage:
            "linear-gradient(to right, rgba(237,237,237,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,237,237,0.04) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 46,
                height: 46,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 13,
                border: "2px solid #1F2229",
                backgroundColor: "#111216",
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              M
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span style={{ fontSize: 22, fontWeight: 600 }}>
                {site.name}
              </span>
              <span
                style={{
                  fontSize: 13,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "rgba(237,237,237,0.55)",
                }}
              >
                {site.role}
              </span>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 9,
                height: 9,
                borderRadius: 999,
                backgroundColor: "#E11D48",
              }}
            />
            <span
              style={{
                fontSize: 13,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "rgba(237,237,237,0.55)",
              }}
            >
              Sec / 01
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <span
            style={{
              fontSize: 106,
              lineHeight: 1,
              fontWeight: 500,
              letterSpacing: "-0.045em",
            }}
          >
            On watch,
          </span>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontSize: 106,
              lineHeight: 1,
              fontWeight: 500,
              letterSpacing: "-0.045em",
            }}
          >
            <span>so you can build</span>
            <span style={{ color: "#E11D48" }}>.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: 26,
            borderTop: "1px solid #1F2229",
            fontSize: 14,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(237,237,237,0.55)",
          }}
        >
          <span>Detection / Response / Resilience</span>
          <span>{site.email}</span>
        </div>
      </div>
    ),
    size,
  );
}
