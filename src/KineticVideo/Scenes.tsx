import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Card } from "./Card";
import { KineticLine } from "./KineticWord";

// ----------------------------------------------------
// SCENE 1: THE HOOK
// ----------------------------------------------------
export const HookScene: React.FC<{
  accentColor: string;
  secondaryColor: string;
}> = ({ accentColor, secondaryColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle zoom-in punch for the entire scene
  const cameraZoom = interpolate(frame, [0, 90], [0.95, 1.05]);

  const badgeSpring = spring({
    frame,
    fps,
    config: { damping: 10, mass: 0.4 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        transform: `scale(${cameraZoom})`,
        padding: "0 40px",
      }}
    >
      {/* Alert Pill */}
      <div
        style={{
          background: "linear-gradient(90deg, #FF0055, #FF5500)",
          color: "white",
          padding: "16px 36px",
          borderRadius: 50,
          fontWeight: 900,
          fontSize: 32,
          letterSpacing: 3,
          boxShadow: "0 0 35px rgba(255, 0, 85, 0.6)",
          transform: `scale(${badgeSpring}) translateY(${
            (1 - badgeSpring) * -30
          }px)`,
          marginBottom: 36,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span>🚨</span>
        <span>PERINGATAN ALGORITMA</span>
      </div>

      {/* Main Kinetic Hook */}
      <KineticLine
        words={[
          { text: "STOP", color: "#FF3366", rotation: -4, highlight: true, highlightColor: "#FF2A5F" },
          { text: "SCROLLING!", color: "#FFFFFF", rotation: 3 },
        ]}
        startDelay={4}
        stagger={6}
        fontSize={105}
      />

      <div style={{ height: 20 }} />

      <KineticLine
        words={[
          { text: "3", highlight: true, highlightColor: accentColor },
          { text: "TRIK", highlight: true, highlightColor: accentColor },
          { text: "VIDEO", color: "#FFFFFF" },
          { text: "VIRAL", highlight: true, highlightColor: secondaryColor, rotation: 3 },
        ]}
        startDelay={18}
        stagger={5}
        fontSize={84}
      />

      <KineticLine
        words={[
          { text: "DI", color: "#E0E0E0" },
          { text: "TAHUN", color: "#E0E0E0" },
          { text: "2025!", highlight: true, highlightColor: accentColor, rotation: -2 },
        ]}
        startDelay={36}
        stagger={5}
        fontSize={78}
      />

      {/* Modern Subcard */}
      <Card delay={45} borderColor={accentColor} width="85%">
        <div style={{ textAlign: "center", color: "#F0F0F0", fontSize: 34, fontWeight: 700 }}>
          💡 <span style={{ color: accentColor }}>99% Kreator</span> Belum Terapkan Rumus Ini!
        </div>
      </Card>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------
// SCENE 2: POINT 1 (HOOK 3 DETIK)
// ----------------------------------------------------
export const Point1Scene: React.FC<{
  accentColor: string;
  secondaryColor: string;
}> = ({ accentColor, secondaryColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const numSpring = spring({
    frame,
    fps,
    config: { damping: 10, mass: 0.5 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 40px",
      }}
    >
      {/* Number Badge */}
      <div
        style={{
          width: 100,
          height: 100,
          borderRadius: 30,
          background: `linear-gradient(135deg, ${accentColor}, #FF8800)`,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#000",
          fontSize: 54,
          fontWeight: 900,
          boxShadow: `0 10px 40px ${accentColor}88`,
          transform: `scale(${numSpring}) rotate(-4deg)`,
          marginBottom: 30,
        }}
      >
        01
      </div>

      <KineticLine
        words={[
          { text: "HOOK", highlight: true, highlightColor: accentColor },
          { text: "3", highlight: true, highlightColor: "#FFFFFF" },
          { text: "DETIK", highlight: true, highlightColor: accentColor },
        ]}
        startDelay={5}
        stagger={5}
        fontSize={95}
      />

      <KineticLine
        words={[
          { text: "JANGAN", color: "#FF3366", rotation: -2 },
          { text: "BASA-BASI!", color: "#FF3366", rotation: 3, highlight: true, highlightColor: "#FF2A5F" },
        ]}
        startDelay={20}
        stagger={6}
        fontSize={85}
      />

      <Card delay={35} borderColor={secondaryColor}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 32, color: "#8E9BB0", fontWeight: 700 }}>Retensi Awal</span>
            <span style={{ fontSize: 44, color: "#39E508", fontWeight: 900 }}>+300% 📈</span>
          </div>
          <div style={{ height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 2 }}>
            <div style={{ width: "85%", height: "100%", background: "#39E508", borderRadius: 2 }} />
          </div>
          <p style={{ margin: "8px 0 0", color: "#F0F0F0", fontSize: 30, lineHeight: 1.4, textAlign: "center" }}>
            Tunjukkan hasil akhir atau pertanyaan provokatif di detik 0!
          </p>
        </div>
      </Card>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------
// SCENE 3: POINT 2 (TEKS KINETIK BERGERAK)
// ----------------------------------------------------
export const Point2Scene: React.FC<{
  accentColor: string;
  secondaryColor: string;
  highlightColor: string;
}> = ({ accentColor, secondaryColor, highlightColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const numSpring = spring({
    frame,
    fps,
    config: { damping: 10, mass: 0.5 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 40px",
      }}
    >
      <div
        style={{
          width: 100,
          height: 100,
          borderRadius: 30,
          background: `linear-gradient(135deg, ${secondaryColor}, #0066FF)`,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#000",
          fontSize: 54,
          fontWeight: 900,
          boxShadow: `0 10px 40px ${secondaryColor}88`,
          transform: `scale(${numSpring}) rotate(3deg)`,
          marginBottom: 30,
        }}
      >
        02
      </div>

      <KineticLine
        words={[
          { text: "TEKS", color: "#FFFFFF" },
          { text: "KINETIK", highlight: true, highlightColor: secondaryColor },
          { text: "DINAMIS", highlight: true, highlightColor: highlightColor, rotation: -3 },
        ]}
        startDelay={5}
        stagger={5}
        fontSize={88}
      />

      <KineticLine
        words={[
          { text: "80%", highlight: true, highlightColor: accentColor, rotation: -2 },
          { text: "NONTON", color: "#FFFFFF" },
          { text: "MUTE!", highlight: true, highlightColor: "#FF3366", rotation: 3 },
          { text: "🔇", color: "#FFFFFF" },
        ]}
        startDelay={20}
        stagger={5}
        fontSize={80}
      />

      <Card delay={35} borderColor={highlightColor}>
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              display: "inline-block",
              background: "rgba(57, 229, 8, 0.15)",
              color: highlightColor,
              padding: "10px 24px",
              borderRadius: 20,
              fontSize: 26,
              fontWeight: 800,
              marginBottom: 14,
            }}
          >
            POP-UP PER KATA
          </div>
          <p style={{ margin: 0, color: "#FFFFFF", fontSize: 32, lineHeight: 1.4 }}>
            Warna kata yang berganti menjaga mata penonton tetap terkunci di layar!
          </p>
        </div>
      </Card>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------
// SCENE 4: POINT 3 (SEAMLESS LOOPING)
// ----------------------------------------------------
export const Point3Scene: React.FC<{
  accentColor: string;
  secondaryColor: string;
}> = ({ accentColor, secondaryColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const numSpring = spring({
    frame,
    fps,
    config: { damping: 10, mass: 0.5 },
  });

  // Infinite rotate for loop icon
  const loopRotate = frame * 4;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 40px",
      }}
    >
      <div
        style={{
          width: 100,
          height: 100,
          borderRadius: 30,
          background: `linear-gradient(135deg, #FF00AA, #7700FF)`,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#FFF",
          fontSize: 54,
          fontWeight: 900,
          boxShadow: `0 10px 40px rgba(255, 0, 170, 0.6)`,
          transform: `scale(${numSpring}) rotate(-3deg)`,
          marginBottom: 30,
        }}
      >
        03
      </div>

      <KineticLine
        words={[
          { text: "SEAMLESS", highlight: true, highlightColor: "#FF00AA" },
          { text: "LOOPING", highlight: true, highlightColor: secondaryColor, rotation: 2 },
        ]}
        startDelay={5}
        stagger={6}
        fontSize={95}
      />

      <div
        style={{
          fontSize: 70,
          display: "inline-block",
          transform: `rotate(${loopRotate}deg)`,
          margin: "12px 0",
        }}
      >
        🔁
      </div>

      <KineticLine
        words={[
          { text: "BIKIN", color: "#FFFFFF" },
          { text: "NONTON", color: "#FFFFFF" },
          { text: "BERULANG", highlight: true, highlightColor: accentColor },
          { text: "KALI!", highlight: true, highlightColor: accentColor, rotation: 3 },
        ]}
        startDelay={18}
        stagger={5}
        fontSize={74}
      />

      <Card delay={35} borderColor="#FF00AA">
        <div style={{ textAlign: "center", color: "#F0F0F0", fontSize: 32 }}>
          Sambungkan kalimat terakhir kembali ke hook awal video! 🔥
        </div>
      </Card>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------
// SCENE 5: OUTRO & CALL TO ACTION
// ----------------------------------------------------
export const OutroScene: React.FC<{
  accentColor: string;
  secondaryColor: string;
  authorHandle: string;
}> = ({ accentColor, secondaryColor, authorHandle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pulse = interpolate(Math.sin(frame * 0.15), [-1, 1], [0.97, 1.05]);

  const buttonSpring = spring({
    frame,
    fps,
    config: { damping: 10, mass: 0.4 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 40px",
      }}
    >
      <KineticLine
        words={[
          { text: "SIMPAN", highlight: true, highlightColor: accentColor },
          { text: "VIDEO", color: "#FFFFFF" },
          { text: "INI!", highlight: true, highlightColor: secondaryColor, rotation: 3 },
          { text: "💾", color: "#FFFFFF" },
        ]}
        startDelay={4}
        stagger={6}
        fontSize={90}
      />

      <div style={{ height: 24 }} />

      {/* Pulsing CTA Follow Button */}
      <div
        style={{
          transform: `scale(${buttonSpring * pulse})`,
          background: `linear-gradient(90deg, ${accentColor}, #FF9900)`,
          color: "#000000",
          padding: "26px 52px",
          borderRadius: 60,
          fontWeight: 900,
          fontSize: 42,
          letterSpacing: 2,
          boxShadow: `0 15px 50px ${accentColor}99, 0 0 30px #FF990066`,
          display: "flex",
          alignItems: "center",
          gap: 16,
          cursor: "pointer",
          margin: "24px 0",
        }}
      >
        <span>FOLLOW</span>
        <span>👉</span>
        <span style={{ textDecoration: "underline" }}>{authorHandle}</span>
      </div>

      <KineticLine
        words={[
          { text: "UNTUK", color: "#A0AEC0" },
          { text: "TIPS", color: "#FFFFFF" },
          { text: "KONTEN", highlight: true, highlightColor: secondaryColor },
          { text: "LAINNYA! 🔥", color: "#FFFFFF" },
        ]}
        startDelay={20}
        stagger={5}
        fontSize={65}
      />
    </AbsoluteFill>
  );
};
