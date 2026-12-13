import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #fffdf8 0%, #f5efe1 100%)",
          padding: 10,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "9999px",
            border: "5px solid #b69b66",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            background: "radial-gradient(circle at 50% 40%, #fffdf8, #f7f1e3)",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 8,
              borderRadius: "9999px",
              border: "1.5px solid rgba(182, 155, 102, 0.55)",
              display: "flex",
            }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "center",
              gap: 6,
              fontFamily: "Georgia, serif",
              color: "#7c5f2f",
            }}
          >
            <span style={{ fontSize: 56, fontWeight: 600 }}>A</span>
            <span
              style={{
                fontSize: 30,
                fontStyle: "italic",
                color: "#b69b66",
                marginBottom: 4,
              }}
            >
              &amp;
            </span>
            <span style={{ fontSize: 56, fontWeight: 600 }}>M</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
