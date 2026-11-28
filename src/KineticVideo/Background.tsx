import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const Background: React.FC<{
  accentColor?: string;
  secondaryColor?: string;
}> = ({ accentColor = "#FFE600", secondaryColor = "#00F5FF" }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Subtle floating motions for glowing orbs
  const orb1X = interpolate(
    Math.sin(frame * 0.03),
    [-1, 1],
    [width * 0.2, width * 0.4],
  );
  const orb1Y = interpolate(
    Math.cos(frame * 0.02),
    [-1, 1],
    [height * 0.25, height * 0.35],
  );

  const orb2X = interpolate(
    Math.cos(frame * 0.025),
    [-1, 1],
    [width * 0.6, width * 0.8],
  );
  const orb2Y = interpolate(
    Math.sin(frame * 0.035),
    [-1, 1],
    [height * 0.65, height * 0.75],
  );

  // Subtle pulsing grid opacity
  const gridOpacity = interpolate(
    Math.sin(frame * 0.05),
    [-1, 1],
    [0.08, 0.15],
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B0F19",
        overflow: "hidden",
      }}
    >
      {/* Animated Glowing Orb 1 */}
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          left: orb1X - 350,
          top: orb1Y - 350,
          background: `radial-gradient(circle, ${accentColor}33 0%, rgba(0,0,0,0) 70%)`,
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />

      {/* Animated Glowing Orb 2 */}
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          borderRadius: "50%",
          left: orb2X - 400,
          top: orb2Y - 400,
          background: `radial-gradient(circle, ${secondaryColor}33 0%, rgba(0,0,0,0) 70%)`,
          filter: "blur(90px)",
          pointerEvents: "none",
        }}
      />

      {/* Subtle Cyber Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, ${gridOpacity}) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, ${gridOpacity}) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 80%)",
        }}
      />

      {/* Vignette border */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(5, 7, 12, 0.85) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
