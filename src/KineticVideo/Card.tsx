import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Card: React.FC<{
  children: React.ReactNode;
  delay?: number;
  borderColor?: string;
  width?: string | number;
}> = ({
  children,
  delay = 0,
  borderColor = "rgba(255, 255, 255, 0.2)",
  width = "88%",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 14,
      mass: 0.7,
      stiffness: 140,
    },
  });

  return (
    <div
      style={{
        width,
        background: "rgba(18, 24, 38, 0.8)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: `2px solid ${borderColor}`,
        borderRadius: 32,
        padding: "36px 40px",
        boxShadow: `0 20px 50px rgba(0, 0, 0, 0.5), 0 0 30px ${borderColor}33`,
        transform: `scale(${progress}) translateY(${(1 - progress) * 40}px)`,
        opacity: progress > 0.05 ? 1 : 0,
        margin: "20px auto",
      }}
    >
      {children}
    </div>
  );
};
