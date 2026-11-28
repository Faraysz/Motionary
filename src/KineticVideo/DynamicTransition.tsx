import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export type TransitionType = "slide-left" | "zoom-pop" | "fade-up";

export const DynamicTransition: React.FC<{
  children: React.ReactNode;
  type?: TransitionType;
  durationInFrames: number;
}> = ({ children, type = "slide-left", durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  // Entrance spring
  const enterSpring = spring({
    frame,
    fps,
    config: {
      damping: 15,
      mass: 0.6,
      stiffness: 120,
    },
  });

  // Exit transition during the last 10 frames
  const exitFrames = 10;
  const exitStart = durationInFrames - exitFrames;
  const exitProgress = interpolate(
    frame,
    [exitStart, durationInFrames],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  let transform = "none";
  let opacity = 1;

  if (type === "slide-left") {
    const enterX = (1 - enterSpring) * width;
    const exitX = -exitProgress * width;
    transform = `translateX(${enterX + exitX}px)`;
    opacity = 1 - exitProgress * 0.5;
  } else if (type === "zoom-pop") {
    const scale = enterSpring * (1 - exitProgress * 0.3);
    transform = `scale(${scale})`;
    opacity = enterSpring * (1 - exitProgress);
  } else if (type === "fade-up") {
    const enterY = (1 - enterSpring) * 120;
    const exitY = -exitProgress * 120;
    transform = `translateY(${enterY + exitY}px)`;
    opacity = 1 - exitProgress;
  }

  // Flash effect on scene entrance (first 5 frames)
  const flashOpacity = interpolate(frame, [0, 6], [0.65, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ transform, opacity }}>
      {children}

      {/* Dynamic Flash Overlay */}
      {flashOpacity > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: "#FFFFFF",
            opacity: flashOpacity,
            pointerEvents: "none",
            mixBlendMode: "overlay",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
