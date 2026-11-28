import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TheBoldFont } from "../load-font";

export const KineticWord: React.FC<{
  text: string;
  delay?: number;
  highlight?: boolean;
  highlightColor?: string;
  fontSize?: number;
  rotation?: number;
  color?: string;
}> = ({
  text,
  delay = 0,
  highlight = false,
  highlightColor = "#FFE600",
  fontSize = 82,
  rotation = 0,
  color = "#FFFFFF",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 12,
      mass: 0.5,
      stiffness: 160,
    },
  });

  const scale = progress;
  const opacity = progress > 0.05 ? 1 : 0;

  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: TheBoldFont,
        fontSize,
        color: highlight ? highlightColor : color,
        WebkitTextStroke: "14px #000000",
        paintOrder: "stroke fill",
        textShadow: "0 10px 25px rgba(0, 0, 0, 0.8)",
        transform: `scale(${scale}) rotate(${rotation}deg)`,
        opacity,
        transformOrigin: "center center",
        margin: "0 10px",
        textTransform: "uppercase",
        letterSpacing: "2px",
      }}
    >
      {text}
    </span>
  );
};

export const KineticLine: React.FC<{
  words: Array<{
    text: string;
    highlight?: boolean;
    highlightColor?: string;
    rotation?: number;
    color?: string;
  }>;
  startDelay?: number;
  stagger?: number;
  fontSize?: number;
}> = ({ words, startDelay = 0, stagger = 4, fontSize = 80 }) => {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        lineHeight: 1.25,
        margin: "12px 0",
      }}
    >
      {words.map((w, i) => (
        <KineticWord
          key={i}
          text={w.text}
          delay={startDelay + i * stagger}
          highlight={w.highlight}
          highlightColor={w.highlightColor}
          fontSize={fontSize}
          rotation={w.rotation ?? (i % 2 === 0 ? -2 : 2)}
          color={w.color}
        />
      ))}
    </div>
  );
};
