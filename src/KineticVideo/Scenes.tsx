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
// SCENE 1: THE HOOK (200 frames / ~6.6s)
// Audio: "Stop scrolling! Tiga trik bikin video viral di tahun 2025!"
// ----------------------------------------------------
export const HookScene: React.FC<{
  accentColor: string;
  secondaryColor: string;
}> = ({ accentColor, secondaryColor }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Subtle continuous camera zoom
  const cameraZoom = interpolate(frame, [0, durationInFrames], [0.97, 1.04]);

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

      {/* "Stop scrolling!" -> frame 4 */}
      <KineticLine
        words={[
          { text: "STOP", color: "#FF3366", rotation: -4, highlight: true, highlightColor: "#FF2A5F" },
          { text: "SCROLLING!", color: "#FFFFFF", rotation: 3 },
        ]}
        startDelay={4}
        stagger={8}
        fontSize={105}
      />

      <div style={{ height: 20 }} />

      {/* "Tiga trik bikin video viral" -> frame 42 */}
      <KineticLine
        words={[
          { text: "3", highlight: true, highlightColor: accentColor },
          { text: "TRIK", highlight: true, highlightColor: accentColor },
          { text: "VIDEO", color: "#FFFFFF" },
          { text: "VIRAL", highlight: true, highlightColor: secondaryColor, rotation: 3 },
        ]}
        startDelay={42}
        stagger={7}
        fontSize={84}
      />

      {/* "di tahun 2025!" -> frame 85 */}
      <KineticLine
        words={[
          { text: "DI", color: "#E0E0E0" },
          { text: "TAHUN", color: "#E0E0E0" },
          { text: "2025!", highlight: true, highlightColor: accentColor, rotation: -2 },
        ]}
        startDelay={85}
        stagger={7}
        fontSize={78}
      />

      {/* Modern Subcard -> frame 120 */}
      <Card delay={120} borderColor={accentColor} width="85%">
        <div style={{ textAlign: "center", color: "#F0F0F0", fontSize: 34, fontWeight: 700 }}>
          💡 <span style={{ color: accentColor }}>99% Kreator</span> Belum Terapkan Rumus Ini!
        </div>
      </Card>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------
// SCENE 2: POINT 1 (205 frames / ~6.8s)
// Audio: "Satu. Hook tiga detik pertama. Jangan pernah basa-basi!"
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

      {/* "Hook tiga detik pertama" -> frame 10 */}
      <KineticLine
        words={[
          { text: "HOOK", highlight: true, highlightColor: accentColor },
          { text: "3", highlight: true, highlightColor: "#FFFFFF" },
          { text: "DETIK", highlight: true, highlightColor: accentColor },
        ]}
        startDelay={10}
        stagger={8}
        fontSize={95}
      />

      {/* "Jangan pernah basa-basi!" -> frame 55 */}
      <KineticLine
        words={[
          { text: "JANGAN", color: "#FF3366", rotation: -2 },
          { text: "BASA-BASI!", color: "#FF3366", rotation: 3, highlight: true, highlightColor: "#FF2A5F" },
        ]}
        startDelay={55}
        stagger={9}
        fontSize={85}
      />

      {/* Retensi Card -> frame 95 */}
      <Card delay={95} borderColor={secondaryColor}>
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
// SCENE 3: POINT 2 (250 frames / ~8.3s)
// Audio: "Dua. Gunakan teks kinetik dinamis. Delapan puluh persen orang nonton tanpa suara!"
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

      {/* "Gunakan teks kinetik dinamis" -> frame 12 */}
      <KineticLine
        words={[
          { text: "TEKS", color: "#FFFFFF" },
          { text: "KINETIK", highlight: true, highlightColor: secondaryColor },
          { text: "DINAMIS", highlight: true, highlightColor: highlightColor, rotation: -3 },
        ]}
        startDelay={12}
        stagger={8}
        fontSize={88}
      />

      {/* "Delapan puluh persen nonton tanpa suara!" -> frame 68 */}
      <KineticLine
        words={[
          { text: "80%", highlight: true, highlightColor: accentColor, rotation: -2 },
          { text: "NONTON", color: "#FFFFFF" },
          { text: "MUTE!", highlight: true, highlightColor: "#FF3366", rotation: 3 },
          { text: "🔇", color: "#FFFFFF" },
        ]}
        startDelay={68}
        stagger={8}
        fontSize={80}
      />

      {/* Card -> frame 125 */}
      <Card delay={125} borderColor={highlightColor}>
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
// SCENE 4: POINT 3 (215 frames / ~7.1s)
// Audio: "Tiga. Seamless looping. Bikin penonton nonton berulang kali!"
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

      {/* "Seamless looping" -> frame 12 */}
      <KineticLine
        words={[
          { text: "SEAMLESS", highlight: true, highlightColor: "#FF00AA" },
          { text: "LOOPING", highlight: true, highlightColor: secondaryColor, rotation: 2 },
        ]}
        startDelay={12}
        stagger={8}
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

      {/* "Bikin penonton nonton berulang kali!" -> frame 60 */}
      <KineticLine
        words={[
          { text: "BIKIN", color: "#FFFFFF" },
          { text: "NONTON", color: "#FFFFFF" },
          { text: "BERULANG", highlight: true, highlightColor: accentColor },
          { text: "KALI!", highlight: true, highlightColor: accentColor, rotation: 3 },
        ]}
        startDelay={60}
        stagger={7}
        fontSize={74}
      />

      {/* Card -> frame 110 */}
      <Card delay={110} borderColor="#FF00AA">
        <div style={{ textAlign: "center", color: "#F0F0F0", fontSize: 32 }}>
          Sambungkan kalimat terakhir kembali ke hook awal video! 🔥
        </div>
      </Card>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------
// SCENE 5: OUTRO & CALL TO ACTION (170 frames / ~5.6s)
// Audio: "Simpan video ini, dan follow untuk tips konten kreator lainnya!"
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
    frame: frame - 40,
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
      {/* "Simpan video ini" -> frame 6 */}
      <KineticLine
        words={[
          { text: "SIMPAN", highlight: true, highlightColor: accentColor },
          { text: "VIDEO", color: "#FFFFFF" },
          { text: "INI!", highlight: true, highlightColor: secondaryColor, rotation: 3 },
          { text: "💾", color: "#FFFFFF" },
        ]}
        startDelay={6}
        stagger={7}
        fontSize={90}
      />

      <div style={{ height: 24 }} />

      {/* Pulsing CTA Follow Button -> frame 40 */}
      <div
        style={{
          transform: `scale(${buttonSpring * pulse})`,
          opacity: buttonSpring > 0.05 ? 1 : 0,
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

      {/* "Dan follow untuk tips konten kreator lainnya!" -> frame 65 */}
      <KineticLine
        words={[
          { text: "UNTUK", color: "#A0AEC0" },
          { text: "TIPS", color: "#FFFFFF" },
          { text: "KONTEN", highlight: true, highlightColor: secondaryColor },
          { text: "LAINNYA! 🔥", color: "#FFFFFF" },
        ]}
        startDelay={65}
        stagger={7}
        fontSize={65}
      />
    </AbsoluteFill>
  );
};
