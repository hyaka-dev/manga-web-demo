import { useId } from "react";
import { noise } from "../utils";

export function Landscape({
  variant = 0,
  className = "",
}: {
  variant?: number;
  className?: string;
}) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;
  const moonX = variant === 1 ? 450 : 676;
  return (
    <svg
      className={className}
      viewBox="0 0 1000 475"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Minh họa cổng cổ giữa rừng dưới vầng trăng đỏ"
    >
      <defs>
        <linearGradient
          id={id("sky")}
          x2=".15"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor="#140c13" />
          <stop offset=".53" stopColor="#52241e" />
          <stop offset="1" stopColor="#82422b" />
        </linearGradient>
        <radialGradient id={id("moon")} cx=".42" cy=".32" r=".75">
          <stop stopColor="#ffd18c" />
          <stop offset=".48" stopColor="#ed9857" />
          <stop offset="1" stopColor="#af4630" />
        </radialGradient>
        <radialGradient id={id("glow")}>
          <stop stopColor="#e47d4f" stopOpacity=".37" />
          <stop offset="1" stopColor="#b85838" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("ground")} x2="0" y2="1">
          <stop stopColor="#2d201e" />
          <stop offset="1" stopColor="#0d0b0e" />
        </linearGradient>
        <clipPath id={id("clip")}>
          <circle cx={moonX} cy="156" r="127" />
        </clipPath>
        <filter id={id("grain")}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".52"
            numOctaves="3"
            seed="12"
            stitchTiles="stitch"
          />
        </filter>
      </defs>
      <path fill={url("sky")} d="M0 0h1000v475H0z" />
      <ellipse cx={moonX} cy="171" rx="400" ry="290" fill={url("glow")} />
      <circle cx={moonX} cy="156" r="127" fill={url("moon")} />
      <g clipPath={url("clip")}>
        {Array.from({ length: 125 }, (_, i) => (
          <ellipse
            key={i}
            cx={moonX - 129 + noise(i + 20) * 258}
            cy={25 + noise(i + 300) * 263}
            rx={2 + noise(i + 900) * 36}
            ry={1 + noise(i + 70) * 9}
            fill={i % 3 ? "#78372e" : "#ffdc9a"}
            opacity={0.04 + noise(i + 90) * 0.14}
          />
        ))}
      </g>
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M0 ${180 + i * 44} ${Array.from({ length: 46 }, (_, j) => `L${j * 23} ${224 + i * 36 + Math.sin(j * 0.21 + i) * 34 + noise(j + i * 85) * 23}`).join(" ")} V475H0Z`}
          fill={["#512a29", "#462725", "#342021", "#24191c"][i]}
          opacity=".89"
        />
      ))}
      {Array.from({ length: 72 }, (_, i) => {
        const x = i * 14 + noise(i + 19) * 17,
          h = 13 + noise(i + 100) * 77,
          y = 308 + Math.sin(i * 0.15) * 22 + noise(i + 50) * 48;
        return (
          <path
            key={i}
            d={`M${x} ${y - h}l-4 ${h * 0.34} 2 -1 -7 ${h * 0.33} 3 -1 -9 ${h * 0.34} 13 -2v12h3v-12l12 2 -9 ${-h * 0.34} 4 1 -8 ${-h * 0.35} 3 1Z`}
            fill={i % 3 === 0 ? "#271b1d" : "#342121"}
            opacity=".86"
          />
        );
      })}
      <path
        d="M0 336Q158 302 293 360T543 371Q661 334 782 369T1000 330V475H0Z"
        fill={url("ground")}
      />
      <path
        d="M588 475q73-73 129-103-27 37 26 103z"
        fill="#765144"
        opacity=".52"
      />
      <path
        d="M616 475q43-46 87-85m-35 85q13-40 45-82m-3 82q-12-35 4-67"
        fill="none"
        stroke="#c68c60"
        opacity=".28"
        strokeWidth="3"
      />
      <g fill="#201317" stroke="#201317" strokeLinejoin="round">
        <path d="M566 258Q624 268 667 238L689 225l21 13q44 28 112 18l-14 13q-112 17-230 1Z" />
        <path d="M593 267h199v12H593zm18 11h15l-5 111h-12zm150 0h15l4 112h-13zm-136 8h139v9H625z" />
        <path d="M665 270h44v35h-44zM625 295h11l-11 18zm129 0h11v18z" />
        <path d="M628 272v44m130-44v44" strokeWidth="2" />
        <path d="M619 306h13v16h-13zm133 0h13v16h-13z" fill="#c47e48" />
        <path
          d="M584 266q117 15 222-1"
          stroke="#b5754d"
          strokeWidth="1.5"
          fill="none"
        />
      </g>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const x = [10, 82, 139, 248, 330, 848, 905, 965, 998][i],
          top = [-42, 71, -15, 153, 191, 125, 13, -43, 52][i];
        return (
          <g
            key={i}
            stroke={i === 4 || i === 5 ? "#211719" : "#141014"}
            strokeLinecap="round"
            fill="none"
          >
            <path
              d={`M${x - 15} 480Q${x + 8} 247 ${x} ${top}`}
              strokeWidth={i % 2 ? 8 : 16}
            />
            {[0, 1, 2, 3, 4].map((j) => {
              const y = top + 47 + j * 33,
                d = (j % 2 ? 1 : -1) * (37 + j * 7);
              return (
                <path
                  key={j}
                  strokeWidth={Math.max(1, 5 - j * 0.55)}
                  d={`M${x} ${y + 43}q${d * 0.53} -27 ${d} -51m${-d * 0.42} 22 ${d * 0.12} -31m${d * 0.12} 48 ${-d * 0.68} -16`}
                />
              );
            })}
          </g>
        );
      })}
      <g fill="#120e12">
        <circle cx="690" cy="394" r="9" />
        <path d="M678 402q12-10 24 0l12 36-11 4-7-8 3 23h-6l-5-18-5 18h-6l3-23-8 7-7-4z" />
        <path d="m670 397 20-12 21 12z" />
      </g>
      <path d="M688 404q-16 13-36 7 19 16 38-1" fill="#a74c39" />
      {Array.from({ length: 48 }, (_, i) => (
        <circle
          key={i}
          cx={noise(i + 700) * 1000}
          cy={noise(i + 910) * 418}
          r={0.45 + noise(i + 111) * 1.5}
          fill="#ffb66e"
          opacity={0.25 + noise(i + 500) * 0.65}
        />
      ))}
      <path
        d="M0 0h1000v475H0z"
        filter={url("grain")}
        opacity=".2"
        style={{ mixBlendMode: "soft-light" }}
      />
    </svg>
  );
}
