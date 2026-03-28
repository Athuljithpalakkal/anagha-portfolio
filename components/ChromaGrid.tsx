"use client";

import { CSSProperties, MouseEvent, PointerEvent, useEffect, useMemo, useRef } from "react";
import styles from "./ChromaGrid.module.css";

export type ChromaGridItem = {
  image: string;
  title: string;
  subtitle?: string;
  handle?: string;
  location?: string;
  borderColor?: string;
  gradient?: string;
  url?: string;
};

type ChromaGridProps = {
  items?: ChromaGridItem[];
  className?: string;
  radius?: number;
  columns?: number;
  rows?: number;
  damping?: number;
  fadeOut?: number;
  ease?: string;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const demoItems: ChromaGridItem[] = [
  {
    image: "https://i.pravatar.cc/300?img=8",
    title: "Alex Rivera",
    subtitle: "Full Stack Developer",
    handle: "@alexrivera",
    borderColor: "#4F46E5",
    gradient: "linear-gradient(145deg, #4F46E5, #000)",
    url: "https://github.com/"
  },
  {
    image: "https://i.pravatar.cc/300?img=11",
    title: "Jordan Chen",
    subtitle: "DevOps Engineer",
    handle: "@jordanchen",
    borderColor: "#10B981",
    gradient: "linear-gradient(210deg, #10B981, #000)",
    url: "https://linkedin.com/in/"
  },
  {
    image: "https://i.pravatar.cc/300?img=3",
    title: "Morgan Blake",
    subtitle: "UI/UX Designer",
    handle: "@morganblake",
    borderColor: "#F59E0B",
    gradient: "linear-gradient(165deg, #F59E0B, #000)",
    url: "https://dribbble.com/"
  },
  {
    image: "https://i.pravatar.cc/300?img=16",
    title: "Casey Park",
    subtitle: "Data Scientist",
    handle: "@caseypark",
    borderColor: "#EF4444",
    gradient: "linear-gradient(195deg, #EF4444, #000)",
    url: "https://kaggle.com/"
  },
  {
    image: "https://i.pravatar.cc/300?img=25",
    title: "Sam Kim",
    subtitle: "Mobile Developer",
    handle: "@thesamkim",
    borderColor: "#8B5CF6",
    gradient: "linear-gradient(225deg, #8B5CF6, #000)",
    url: "https://github.com/"
  },
  {
    image: "https://i.pravatar.cc/300?img=60",
    title: "Tyler Rodriguez",
    subtitle: "Cloud Architect",
    handle: "@tylerrod",
    borderColor: "#06B6D4",
    gradient: "linear-gradient(135deg, #06B6D4, #000)",
    url: "https://aws.amazon.com/"
  }
];

export default function ChromaGrid({
  items,
  className = "",
  radius = 300,
  columns = 5,
  rows = 2,
  damping = 0.45,
  fadeOut = 0.9,
  ease = "power3.out"
}: ChromaGridProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const fadeRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });

  const data = items?.length ? items : demoItems;

  const smoothing = useMemo(() => {
    const normalized = clamp(damping, 0.08, 0.95);
    return clamp(normalized * 0.22, 0.08, 0.24);
  }, [damping]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const updateCssVars = () => {
      root.style.setProperty("--x", `${posRef.current.x}px`);
      root.style.setProperty("--y", `${posRef.current.y}px`);
    };

    const setCenter = () => {
      const rect = root.getBoundingClientRect();
      posRef.current = { x: rect.width / 2, y: rect.height / 2 };
      targetRef.current = { ...posRef.current };
      updateCssVars();
    };

    setCenter();

    let frame = 0;
    const tick = () => {
      posRef.current.x += (targetRef.current.x - posRef.current.x) * smoothing;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * smoothing;
      updateCssVars();
      frame = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("resize", setCenter);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", setCenter);
    };
  }, [smoothing, ease]);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const root = rootRef.current;
    if (!root) return;

    const rect = root.getBoundingClientRect();
    targetRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };

    if (fadeRef.current) {
      fadeRef.current.style.transition = "opacity 0.25s ease";
      fadeRef.current.style.opacity = "0";
    }
  };

  const handleLeave = () => {
    if (!fadeRef.current) return;
    fadeRef.current.style.transition = `opacity ${fadeOut}s ease`;
    fadeRef.current.style.opacity = "1";
  };

  const handleCardMove = (event: MouseEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleCardClick = (url?: string) => {
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const gridStyle = {
    "--r": `${radius}px`,
    "--cols": String(columns),
    "--rows": String(rows)
  } as CSSProperties;

  return (
    <div
      ref={rootRef}
      className={`${styles.chromaGrid} ${className}`.trim()}
      style={gridStyle}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {data.map((card, i) => (
        <article
          key={`${card.title}-${i}`}
          className={styles.chromaCard}
          onMouseMove={handleCardMove}
          onClick={() => handleCardClick(card.url)}
          style={
            {
              "--card-border": card.borderColor ?? "transparent",
              "--card-gradient": card.gradient ?? "linear-gradient(145deg, #6b38d4, #000)"
            } as CSSProperties
          }
        >
          <div className={styles.chromaImgWrapper}>
            <img src={card.image} alt={card.title} loading="lazy" />
          </div>
          <footer className={styles.chromaInfo}>
            <h3 className={styles.name}>{card.title}</h3>
            {card.handle && <span className={styles.handle}>{card.handle}</span>}
            {card.subtitle && <p className={styles.role}>{card.subtitle}</p>}
            {card.location && <span className={styles.location}>{card.location}</span>}
          </footer>
        </article>
      ))}
      <div className={styles.chromaOverlay} />
      <div ref={fadeRef} className={styles.chromaFade} />
    </div>
  );
}
