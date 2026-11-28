import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

export const ProgressBar: React.FC<{
  accentColor?: string;
  secondaryColor?: string;
}> = ({ accentColor = "#FFE600", secondaryColor = "#00F5FF" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = Math.min(1, Math.max(0, frame / durationInFrames));

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        height: 16,
        top: 0,
        zIndex: 50,
      }}
    >
      {/* Background track */}
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(255, 255, 255, 0.12)",
        }}
      >
        {/* Active progress fill */}
        <div
          style={{
            width: `${progress * 100}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${accentColor}, ${secondaryColor})`,
            boxShadow: `0 0 16px ${secondaryColor}99`,
            borderRadius: "0 8px 8px 0",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
