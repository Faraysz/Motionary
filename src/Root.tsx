import "./index.css";
import { Composition, staticFile } from "remotion";
import {
  CaptionedVideo,
  calculateCaptionedVideoMetadata,
  captionedVideoSchema,
} from "./CaptionedVideo";
import { KineticShort } from "./KineticVideo";
import { kineticShortSchema } from "./KineticVideo/types";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 1. Video Pendek Vertikal Medsos (Teks Kinetik & Transisi Dinamis) */}
      <Composition
        id="KineticShort"
        component={KineticShort}
        schema={kineticShortSchema}
        durationInFrames={480}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          title: "3 TRIK BIKIN VIDEO VIRAL",
          accentColor: "#FFE600",
          secondaryColor: "#00F5FF",
          highlightColor: "#39E508",
          authorHandle: "@kreator.id",
        }}
      />

      {/* 2. Video Vertikal dengan Caption Otomatis Gaya TikTok */}
      <Composition
        id="CaptionedVideo"
        component={CaptionedVideo}
        calculateMetadata={calculateCaptionedVideoMetadata}
        schema={captionedVideoSchema}
        width={1080}
        height={1920}
        defaultProps={{
          src: staticFile("sample-video.mp4"),
        }}
      />
    </>
  );
};
