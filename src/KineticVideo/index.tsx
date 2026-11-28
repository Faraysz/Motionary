import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Sequence,
  useDelayRender,
} from "remotion";
import { loadFont } from "../load-font";
import { Background } from "./Background";
import { DynamicTransition } from "./DynamicTransition";
import { ProgressBar } from "./ProgressBar";
import {
  HookScene,
  OutroScene,
  Point1Scene,
  Point2Scene,
  Point3Scene,
} from "./Scenes";
import { KineticShortProps } from "./types";

export const KineticShort: React.FC<KineticShortProps> = ({
  accentColor = "#FFE600",
  secondaryColor = "#00F5FF",
  highlightColor = "#39E508",
  authorHandle = "@kreator.id",
}) => {
  const { delayRender, continueRender } = useDelayRender();
  const [handle] = useState(() => delayRender());

  useEffect(() => {
    loadFont()
      .then(() => continueRender(handle))
      .catch((err) => {
        console.error("Font loading error:", err);
        continueRender(handle);
      });
  }, [continueRender, handle]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0F19" }}>
      {/* Dynamic Animated Background */}
      <Background accentColor={accentColor} secondaryColor={secondaryColor} />

      {/* Top Video Progress Bar */}
      <ProgressBar accentColor={accentColor} secondaryColor={secondaryColor} />

      {/* Persistent Author Handle Watermark */}
      <div
        style={{
          position: "absolute",
          top: 36,
          left: 48,
          zIndex: 40,
          color: "rgba(255, 255, 255, 0.65)",
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 2,
          fontFamily: "system-ui, sans-serif",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span
          style={{
            display: "inline-block",
            width: 10,
            height: 10,
            borderRadius: "50%",
            backgroundColor: accentColor,
            boxShadow: `0 0 10px ${accentColor}`,
          }}
        />
        <span>{authorHandle}</span>
      </div>

      {/* ---------------------------------------------------- */}
      {/* SCENE 1: HOOK (0 - 90 frames, 3s) */}
      {/* ---------------------------------------------------- */}
      <Sequence durationInFrames={90}>
        <DynamicTransition type="zoom-pop" durationInFrames={90}>
          <HookScene accentColor={accentColor} secondaryColor={secondaryColor} />
        </DynamicTransition>
      </Sequence>

      {/* ---------------------------------------------------- */}
      {/* SCENE 2: POIN 1 (90 - 195 frames, 3.5s) */}
      {/* ---------------------------------------------------- */}
      <Sequence from={90} durationInFrames={105}>
        <DynamicTransition type="slide-left" durationInFrames={105}>
          <Point1Scene accentColor={accentColor} secondaryColor={secondaryColor} />
        </DynamicTransition>
      </Sequence>

      {/* ---------------------------------------------------- */}
      {/* SCENE 3: POIN 2 (195 - 300 frames, 3.5s) */}
      {/* ---------------------------------------------------- */}
      <Sequence from={195} durationInFrames={105}>
        <DynamicTransition type="zoom-pop" durationInFrames={105}>
          <Point2Scene
            accentColor={accentColor}
            secondaryColor={secondaryColor}
            highlightColor={highlightColor}
          />
        </DynamicTransition>
      </Sequence>

      {/* ---------------------------------------------------- */}
      {/* SCENE 4: POIN 3 (300 - 390 frames, 3s) */}
      {/* ---------------------------------------------------- */}
      <Sequence from={300} durationInFrames={90}>
        <DynamicTransition type="slide-left" durationInFrames={90}>
          <Point3Scene accentColor={accentColor} secondaryColor={secondaryColor} />
        </DynamicTransition>
      </Sequence>

      {/* ---------------------------------------------------- */}
      {/* SCENE 5: OUTRO / CTA (390 - 480 frames, 3s) */}
      {/* ---------------------------------------------------- */}
      <Sequence from={390} durationInFrames={90}>
        <DynamicTransition type="fade-up" durationInFrames={90}>
          <OutroScene
            accentColor={accentColor}
            secondaryColor={secondaryColor}
            authorHandle={authorHandle}
          />
        </DynamicTransition>
      </Sequence>
    </AbsoluteFill>
  );
};
