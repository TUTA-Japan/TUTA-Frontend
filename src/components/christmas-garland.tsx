"use client";

import { useId, useSyncExternalStore, type CSSProperties } from "react";

// Shown from SEASON_START up to (not including) SEASON_END, Vietnam time.
const SEASON_START = "12-01";
const SEASON_END = "12-26";

// Kept short so ornaments stay clear of breadcrumbs and page titles.
const SAG = 7;
const DROPS = [2, 6, 3, 8, 2, 5, 7, 4];
const SIZES = [13, 11, 14, 12, 13, 14, 11, 13];
const VARIANTS = ["orange", "green", "gold", "cream"] as const;

type Variant = (typeof VARIANTS)[number];

function inSeason() {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Ho_Chi_Minh",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  return today >= SEASON_START && today < SEASON_END;
}

const subscribe = () => () => {};

export function ChristmasGarland() {
  const visible = useSyncExternalStore(subscribe, inSeason, () => false);
  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-full h-0"
    >
      <Garland swags={4} scale={1.2} className="md:hidden" />
      <Garland swags={8} scale={1.7} className="hidden md:block" />
    </div>
  );
}

function Garland({
  swags,
  scale,
  className,
}: {
  swags: number;
  scale: number;
  className: string;
}) {
  const width = swags * 100;
  const cord = (sag: number) => {
    let d = "M0 1";
    for (let i = 0; i < swags; i++) {
      d += ` Q${i * 100 + 50} ${2 * sag + 1} ${(i + 1) * 100} 1`;
    }
    return d;
  };

  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox={`0 0 ${width} ${SAG + 5}`}
        preserveAspectRatio="none"
        className="block w-full"
        style={{ height: SAG + 5 }}
      >
        <path
          d={cord(SAG + 3)}
          fill="none"
          stroke="#c9a24a"
          strokeWidth="1"
          strokeDasharray="1 3"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={cord(SAG)}
          fill="none"
          stroke="var(--tuta-green)"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {Array.from({ length: swags + 1 }, (_, i) => (
        <span
          key={`pin-${i}`}
          className="absolute top-0 size-1.5 -translate-x-1/2 rounded-full bg-tuta-green-dark"
          style={{ left: `${(i / swags) * 100}%` }}
        />
      ))}

      {Array.from({ length: swags }, (_, i) => (
        <span
          key={i}
          className="absolute -translate-x-1/2"
          style={{ left: `${((i + 0.5) / swags) * 100}%`, top: SAG }}
        >
          <Ornament
            index={i}
            drop={DROPS[i % DROPS.length]}
            size={SIZES[i % SIZES.length] * scale}
            variant={VARIANTS[i % VARIANTS.length]}
          />
        </span>
      ))}
    </div>
  );
}

function Ornament({
  index,
  drop,
  size,
  variant,
}: {
  index: number;
  drop: number;
  size: number;
  variant: Variant;
}) {
  const swing = (element: HTMLElement) => {
    element.classList.remove("is-swinging");
    void element.offsetWidth;
    element.classList.add("is-swinging");
  };

  return (
    <span
      className="garland-ornament block"
      style={{ "--i": index } as CSSProperties}
    >
      <span
        className="garland-swing pointer-events-auto flex flex-col items-center"
        onPointerEnter={(event) => swing(event.currentTarget)}
        onPointerDown={(event) => swing(event.currentTarget)}
        onAnimationEnd={(event) =>
          event.currentTarget.classList.remove("is-swinging")
        }
      >
        <span className="w-px bg-tuta-green/60" style={{ height: drop }} />
        <span className="relative">
          <Bauble size={size} variant={variant} />
          <svg
            viewBox="0 0 10 10"
            className="garland-sparkle absolute top-[20%] right-[-35%]"
            style={{ width: size * 0.5 }}
          >
            <path
              d="M5 0 Q5.6 4.4 10 5 Q5.6 5.6 5 10 Q4.4 5.6 0 5 Q4.4 4.4 5 0Z"
              fill="#e2b84f"
            />
          </svg>
        </span>
      </span>
    </span>
  );
}

function Bauble({ size, variant }: { size: number; variant: Variant }) {
  const clipId = useId();

  return (
    <svg viewBox="0 0 24 29" className="block" style={{ width: size }}>
      <defs>
        <clipPath id={clipId}>
          <circle cx="12" cy="17" r="11" />
        </clipPath>
      </defs>
      <rect x="9" y="2" width="6" height="4" rx="1" fill="#b48a35" />
      <circle
        cx="12"
        cy="17"
        r="11"
        fill={BODY[variant]}
        stroke={variant === "cream" ? "var(--tuta-orange)" : "none"}
        strokeWidth="1"
      />
      <g clipPath={`url(#${clipId})`}>
        {variant === "green" && (
          <rect x="0" y="14" width="24" height="5" fill="#f7f5ef" />
        )}
        {variant === "cream" && (
          <rect x="0" y="15" width="24" height="3" fill="var(--tuta-green)" />
        )}
        {variant === "gold" && (
          <ellipse
            cx="12"
            cy="17"
            rx="5"
            ry="11"
            fill="none"
            stroke="#a37a2c"
            strokeWidth="0.8"
          />
        )}
      </g>
      <ellipse
        cx="8"
        cy="12"
        rx="2.5"
        ry="3.5"
        fill="#fff"
        opacity="0.3"
        transform="rotate(-25 8 12)"
      />
    </svg>
  );
}

const BODY: Record<Variant, string> = {
  orange: "var(--tuta-orange)",
  green: "var(--tuta-green-dark)",
  gold: "#c9a24a",
  cream: "#fbf8f1",
};
