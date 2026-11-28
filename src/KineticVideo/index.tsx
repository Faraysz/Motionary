import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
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

export const SCENE_DURATIONS = {
  scene1: 200, // ~6.6s (audio 6.46s)
  scene2: 205, // ~6.8s (audio 6.67s)
  scene3: 250, // ~8.3s (audio 8.16s)
  scene4: 215, // ~7.1s (audio 6.84s)
  scene5: 170, // ~5.6s (audio 5.26s)
};

export const TOTAL_KINETIC_FRAMES =
  SCENE_DURATIONS.scene1 +
  SCENE_DURATIONS.scene2 +
  SCENE_DURATIONS.scene3 +
  SCENE_DURATIONS.scene4 +
  SCENE_DURATIONS.scene5; // 1040 frames

export const KineticShort: React.FC<KineticShortProps> = ({
  accentColor = "#FFE600",
  secondaryColor = "#00F5FF",
  highlightColor = "#39E508",
  authorHandle = "@notyourraysz",
  includeVoiceover = true,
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

  const scene1Start = 0;
  const scene2Start = scene1Start + SCENE_DURATIONS.scene1; // 200
  const scene3Start = scene2Start + SCENE_DURATIONS.scene2; // 405
  const scene4Start = scene3Start + SCENE_DURATIONS.scene3; // 655
  const scene5Start = scene4Start + SCENE_DURATIONS.scene4; // 870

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
      {/* SCENE 1: HOOK (0 - 200 frames) */}
      {/* ---------------------------------------------------- */}
      <Sequence durationInFrames={SCENE_DURATIONS.scene1}>
        {includeVoiceover && (
          <Audio src={staticFile("voice-scene1.mp3")} volume={1} />
        )}
        <DynamicTransition type="zoom-pop" durationInFrames={SCENE_DURATIONS.scene1}>
          <HookScene accentColor={accentColor} secondaryColor={secondaryColor} />
        </DynamicTransition>
      </Sequence>

      {/* ---------------------------------------------------- */}
      {/* SCENE 2: POIN 1 (200 - 405 frames) */}
      {/* ---------------------------------------------------- */}
      <Sequence from={scene2Start} durationInFrames={SCENE_DURATIONS.scene2}>
        {includeVoiceover && (
          <Audio src={staticFile("voice-scene2.mp3")} volume={1} />
        )}
        <DynamicTransition type="slide-left" durationInFrames={SCENE_DURATIONS.scene2}>
          <Point1Scene accentColor={accentColor} secondaryColor={secondaryColor} />
        </DynamicTransition>
      </Sequence>

      {/* ---------------------------------------------------- */}
      {/* SCENE 3: POIN 2 (405 - 655 frames) */}
      {/* ---------------------------------------------------- */}
      <Sequence from={scene3Start} durationInFrames={SCENE_DURATIONS.scene3}>
        {includeVoiceover && (
          <Audio src={staticFile("voice-scene3.mp3")} volume={1} />
        )}
        <DynamicTransition type="zoom-pop" durationInFrames={SCENE_DURATIONS.scene3}>
          <Point2Scene
            accentColor={accentColor}
            secondaryColor={secondaryColor}
            highlightColor={highlightColor}
          />
        </DynamicTransition>
      </Sequence>

      {/* ---------------------------------------------------- */}
      {/* SCENE 4: POIN 3 (655 - 870 frames) */}
      {/* ---------------------------------------------------- */}
      <Sequence from={scene4Start} durationInFrames={SCENE_DURATIONS.scene4}>
        {includeVoiceover && (
          <Audio src={staticFile("voice-scene4.mp3")} volume={1} />
        )}
        <DynamicTransition type="slide-left" durationInFrames={SCENE_DURATIONS.scene4}>
          <Point3Scene accentColor={accentColor} secondaryColor={secondaryColor} />
        </DynamicTransition>
      </Sequence>

      {/* ---------------------------------------------------- */}
      {/* SCENE 5: OUTRO / CTA (870 - 1040 frames) */}
      {/* ---------------------------------------------------- */}
      <Sequence from={scene5Start} durationInFrames={SCENE_DURATIONS.scene5}>
        {includeVoiceover && (
          <Audio src={staticFile("voice-scene5.mp3")} volume={1} />
        )}
        <DynamicTransition type="fade-up" durationInFrames={SCENE_DURATIONS.scene5}>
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
