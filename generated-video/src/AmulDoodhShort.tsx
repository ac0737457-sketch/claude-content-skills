import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";

const colors = {
  cream: "#FFF7E6",
  blue: "#0A4B78",
  yellow: "#FFD447",
  red: "#D92D20",
  green: "#5ABF8A",
  white: "#FFFFFF",
  dark: "#16324F",
};

const Card: React.FC<{
  eyebrow: string;
  title: string;
  caption: string;
  accent: string;
  icon: "milk" | "factory" | "bottle" | "hook";
}> = ({ eyebrow, title, caption, accent, icon }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const iconBounce = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(155deg, ${colors.cream} 0%, #FFFFFF 72%)`,
        color: colors.dark,
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: accent,
          opacity: 0.12,
          right: -210,
          top: -170,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 150,
          left: 82,
          right: 82,
          transform: `translateY(${interpolate(enter, [0, 1], [70, 0])}px)`,
          opacity: enter,
        }}
      >
        <div
          style={{
            color: accent,
            fontSize: 36,
            fontWeight: 900,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            marginTop: 26,
            fontSize: 82,
            lineHeight: 0.98,
            fontWeight: 900,
            maxWidth: 860,
          }}
        >
          {title}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 82,
          right: 82,
          top: 790,
          height: 620,
          borderRadius: 70,
          background: colors.white,
          boxShadow: "0 28px 70px rgba(10,75,120,0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${interpolate(iconBounce, [0, 1], [0.72, 1])})`,
          opacity: iconBounce,
        }}
      >
        {icon === "milk" && <MilkIcon />}
        {icon === "factory" && <FactoryIcon />}
        {icon === "bottle" && <BottleIcon />}
        {icon === "hook" && <HookIcon />}
      </div>

      <div
        style={{
          position: "absolute",
          left: 82,
          right: 82,
          bottom: 135,
          borderLeft: `14px solid ${accent}`,
          paddingLeft: 28,
          fontSize: 48,
          lineHeight: 1.18,
          fontWeight: 800,
        }}
      >
        {caption}
      </div>
    </AbsoluteFill>
  );
};

const MilkIcon: React.FC = () => (
  <svg width="560" height="420" viewBox="0 0 560 420" fill="none">
    <path d="M95 260C95 185 155 125 230 125C305 125 365 185 365 260" fill="#D8EFF8" stroke={colors.blue} strokeWidth="18" />
    <path d="M230 125C230 125 190 80 190 48C190 20 211 0 238 0C265 0 286 20 286 48C286 80 230 125 230 125Z" fill="#FFFFFF" stroke={colors.blue} strokeWidth="18" />
    <circle cx="365" cy="270" r="112" fill={colors.yellow} stroke={colors.blue} strokeWidth="18" />
    <path d="M330 270C330 250 346 234 366 234C386 234 402 250 402 270C402 290 386 306 366 306C346 306 330 290 330 270Z" fill={colors.white} />
    <path d="M70 305H470" stroke={colors.blue} strokeWidth="20" strokeLinecap="round" />
  </svg>
);

const FactoryIcon: React.FC = () => (
  <svg width="560" height="420" viewBox="0 0 560 420" fill="none">
    <path d="M55 350V180L170 250V180L300 250V350H55Z" fill="#D8EFF8" stroke={colors.blue} strokeWidth="18" strokeLinejoin="round" />
    <path d="M300 350V145H430V350" fill={colors.yellow} stroke={colors.blue} strokeWidth="18" />
    <path d="M338 145V75" stroke={colors.blue} strokeWidth="18" />
    <path d="M390 145V55" stroke={colors.blue} strokeWidth="18" />
    <path d="M338 75C350 48 371 38 390 55" stroke={colors.blue} strokeWidth="18" />
    <circle cx="365" cy="230" r="48" fill={colors.white} stroke={colors.blue} strokeWidth="18" />
    <path d="M55 350H505" stroke={colors.blue} strokeWidth="20" strokeLinecap="round" />
  </svg>
);

const BottleIcon: React.FC = () => (
  <svg width="560" height="420" viewBox="0 0 560 420" fill="none">
    <path d="M215 75H345V140L390 205V350C390 378 367 400 340 400H220C193 400 170 378 170 350V205L215 140V75Z" fill="#FFFFFF" stroke={colors.blue} strokeWidth="18" />
    <path d="M215 75H345" stroke={colors.blue} strokeWidth="18" />
    <path d="M175 205H385" stroke={colors.blue} strokeWidth="18" />
    <path d="M190 260H370V350H190V260Z" fill={colors.yellow} />
    <path d="M235 310C235 289 252 272 273 272H287C308 272 325 289 325 310C325 331 308 348 287 348H273C252 348 235 331 235 310Z" fill={colors.white} stroke={colors.red} strokeWidth="12" />
  </svg>
);

const HookIcon: React.FC = () => (
  <svg width="560" height="420" viewBox="0 0 560 420" fill="none">
    <circle cx="280" cy="210" r="170" fill="#D8EFF8" stroke={colors.blue} strokeWidth="18" />
    <path d="M280 62V358" stroke={colors.white} strokeWidth="24" strokeLinecap="round" />
    <path d="M132 210H428" stroke={colors.white} strokeWidth="24" strokeLinecap="round" />
    <path d="M280 210L378 112" stroke={colors.red} strokeWidth="30" strokeLinecap="round" />
    <circle cx="280" cy="210" r="42" fill={colors.yellow} stroke={colors.blue} strokeWidth="18" />
  </svg>
);

export const AmulDoodhShort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const scene =
    frame < 225 ? 0 :
    frame < 450 ? 1 :
    frame < 675 ? 2 : 3;

  const sceneFrame = frame - scene * 225;
  const fade = 1;

  const cards = [
    {
      eyebrow: "From village to bottle",
      title: "How does Amul milk reach India?",
      caption: "The story is more network than factory.",
      accent: colors.yellow,
      icon: "milk" as const,
    },
    {
      eyebrow: "The cooperative loop",
      title: "Farmers collect. Plants test.",
      caption: "Milk is pooled, tested and chilled for quality.",
      accent: colors.green,
      icon: "factory" as const,
    },
    {
      eyebrow: "The process",
      title: "Pasteurized. Packed. Distributed.",
      caption: "Heat treatment helps safety. A cold chain protects freshness.",
      accent: colors.blue,
      icon: "bottle" as const,
    },
    {
      eyebrow: "Why it can go viral",
      title: "One familiar brand. One surprising system.",
      caption: "Hook + scale + everyday payoff = shareable short.",
      accent: colors.red,
      icon: "hook" as const,
    },
  ];

  const card = cards[scene];

  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Card {...card} />
      <div
        style={{
          position: "absolute",
          left: 82,
          right: 82,
          bottom: 58,
          height: 10,
          borderRadius: 20,
          background: "rgba(22,50,79,0.12)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${interpolate(frame, [0, durationInFrames], [0, 100], {
              extrapolateRight: "clamp",
            })}%`,
            height: "100%",
            background: card.accent,
            borderRadius: 20,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
