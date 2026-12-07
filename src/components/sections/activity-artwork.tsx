"use client";

interface ActivityArtworkProps {
  variant: "multiplayer" | "group" | "tournaments";
}

export function ActivityArtwork({ variant }: ActivityArtworkProps) {
  if (variant === "multiplayer") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#231A13] via-[#1A140F] to-[#30241A]">
        <div
          aria-hidden="true"
          className="absolute inset-0 vaybik-grid-bg opacity-60"
        />
        <div
          aria-hidden="true"
          className="absolute h-44 w-44 rounded-full bg-[#B08968]/25 blur-3xl transition-transform duration-700 group-hover:scale-125"
        />
        <svg
          viewBox="0 0 360 240"
          fill="none"
          aria-hidden="true"
          className="relative z-10 h-full w-full p-4 transition-transform duration-700 group-hover:scale-105"
        >
          {/* Connection Grid Rings */}
          <circle
            cx="180"
            cy="120"
            r="74"
            stroke="#B08968"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <circle
            cx="180"
            cy="120"
            r="46"
            stroke="#8D6847"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          {/* Quad Squad Nodes */}
          {[
            { x: 180, y: 46, label: "P1" },
            { x: 254, y: 120, label: "P2" },
            { x: 180, y: 194, label: "P3" },
            { x: 106, y: 120, label: "P4" },
          ].map((node) => (
            <g key={node.label}>
              <line
                x1="180"
                y1="120"
                x2={node.x}
                y2={node.y}
                stroke="#B08968"
                strokeWidth="1.5"
              />
              <circle
                cx={node.x}
                cy={node.y}
                r="17"
                fill="#111111"
                stroke="#C8A882"
                strokeWidth="1.8"
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                fill="#F4EEF0"
                fontSize="10"
                fontFamily="monospace"
                fontWeight="700"
              >
                {node.label}
              </text>
            </g>
          ))}
          {/* Center Controller Core */}
          <rect
            x="150"
            y="98"
            width="60"
            height="44"
            rx="14"
            fill="#30241A"
            stroke="#C8A882"
            strokeWidth="2"
          />
          <circle cx="167" cy="120" r="5" fill="#F4EEF0" />
          <circle cx="193" cy="116" r="3" fill="#C8A882" />
          <circle cx="198" cy="124" r="3" fill="#F4EEF0" />
        </svg>
      </div>
    );
  }

  if (variant === "group") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#231A13] via-[#1A140F] to-[#30241A]">
        <div
          aria-hidden="true"
          className="absolute inset-0 vaybik-grid-bg opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute h-44 w-44 rounded-full bg-[#8D6847]/30 blur-3xl transition-transform duration-700 group-hover:scale-125"
        />
        <svg
          viewBox="0 0 360 240"
          fill="none"
          aria-hidden="true"
          className="relative z-10 h-full w-full p-4 transition-transform duration-700 group-hover:scale-105"
        >
          {/* Round Social Table */}
          <ellipse
            cx="180"
            cy="126"
            rx="84"
            ry="44"
            fill="#111111"
            stroke="#B08968"
            strokeWidth="2"
          />
          <ellipse
            cx="180"
            cy="126"
            rx="56"
            ry="26"
            fill="#30241A"
            stroke="#8D6847"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
          {/* Playing Cards on Table */}
          <rect
            x="156"
            y="112"
            width="20"
            height="28"
            rx="4"
            transform="rotate(-12 156 112)"
            fill="#30241A"
            stroke="#F4EEF0"
            strokeWidth="1.4"
          />
          <rect
            x="182"
            y="110"
            width="20"
            height="28"
            rx="4"
            transform="rotate(10 182 110)"
            fill="#5D4B3D"
            stroke="#C8A882"
            strokeWidth="1.4"
          />
          {/* Seating Nodes around table */}
          {[
            [115, 72],
            [180, 56],
            [245, 72],
            [92, 126],
            [268, 126],
            [125, 184],
            [180, 194],
            [235, 184],
          ].map(([cx, cy], idx) => (
            <g key={`${cx}-${cy}`}>
              <circle
                cx={cx}
                cy={cy}
                r="11"
                fill={idx % 2 === 0 ? "#30241A" : "#5D4B3D"}
                stroke={idx % 2 === 0 ? "#B08968" : "#C8A882"}
                strokeWidth="1.6"
              />
              <circle cx={cx} cy={cy} r="3.2" fill="#F4EEF0" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // Tournaments & Competitions artwork
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#231A13] via-[#1A140F] to-[#30241A]">
      <div
        aria-hidden="true"
        className="absolute inset-0 vaybik-grid-bg opacity-60"
      />
      <div
        aria-hidden="true"
        className="absolute h-48 w-48 rounded-full bg-[#B08968]/24 blur-3xl transition-transform duration-700 group-hover:scale-125"
      />
      <svg
        viewBox="0 0 360 240"
        fill="none"
        aria-hidden="true"
        className="relative z-10 h-full w-full p-4 transition-transform duration-700 group-hover:scale-105"
      >
        {/* Bracket Left Lines */}
        <path
          d="M42 64H86V102H42M86 83H126V120H148"
          stroke="#B08968"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M42 138H86V176H42M86 157H126V120"
          stroke="#B08968"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Bracket Right Lines */}
        <path
          d="M318 64H274V102H318M274 83H234V120H212"
          stroke="#B08968"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M318 138H274V176H318M274 157H234V120"
          stroke="#B08968"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Center Championship Cup Emblem */}
        <circle
          cx="180"
          cy="120"
          r="38"
          fill="#30241A"
          stroke="#C8A882"
          strokeWidth="2.2"
        />
        <path
          d="M164 102H196V117C196 126.5 188.8 134 180 134C171.2 134 164 126.5 164 117V102Z"
          fill="#5D4B3D"
          stroke="#F4EEF0"
          strokeWidth="1.8"
        />
        <path
          d="M164 107H156C156 116 159 121 164 122M196 107H204C204 116 201 121 196 122"
          stroke="#F4EEF0"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M180 134V144M168 144H192"
          stroke="#F4EEF0"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
