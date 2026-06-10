import React, { useState } from "react";

// DIRECTION FOR USER:
// 1. If you have a direct internet link to your logo, paste it below (e.g., "https://yourdomain.com/logo.png")
// 2. If you want to upload the file, upload it as "aplicon-logo.png" to the `/public/` directory.
export const OFFICIAL_LOGO_URL = ""; 

interface LogoProps {
  className?: string;
  altText?: string;
}

export default function Logo({ className = "h-10 w-auto", altText = "APLICON Logo" }: LogoProps) {
  const [imageFailed, setImageFailed] = useState(false);

  // Determine which image path to load
  const logoSrc = OFFICIAL_LOGO_URL || "/aplicon-logo.png";

  if (!imageFailed) {
    return (
      <img
        src={logoSrc}
        alt={altText}
        className={`${className} object-contain transition-transform duration-300 group-hover:scale-105`}
        onError={() => setImageFailed(true)}
        referrerPolicy="no-referrer"
      />
    );
  }

  // Beautiful high-fidelity SVG fallback representing the classic industrial APL structure if image fails to load
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 500 500"
      className={`${className} transition-transform duration-300 group-hover:scale-105`}
      aria-label="APLICON Logo Fallback"
    >
      <defs>
        <linearGradient id="redGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
        <linearGradient id="greenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>

      <g transform="translate(10, 10) scale(0.96)">
        {/* 'A' Shape */}
        <path
          d="M 180 120 
             L 10 440 
             L 90 440 
             L 173 282 
             C 178 272, 192 272, 197 282 
             L 242 368 
             C 246 376, 252 384, 260 384 
             L 282 384
             L 282 380
             C 282 364, 276 348, 268 332
             L 182 170 
             C 175 156, 175 134, 182 120 
             Z"
          fill="#2d2d2d"
        />
        <path
          d="M 160 216 
             L 115 304 
             L 205 304 
             Z"
          fill="#545454"
          opacity="0.15"
        />

        {/* 'P' Shape */}
        <path
          d="M 200 120 
             L 360 120 
             C 390 120, 396 140, 386 168 
             L 348 272 
             C 334 312, 312 340, 276 340
             L 115 340
             C 210 340, 265 315, 285 260
             L 332 128
             C 334 122, 328 120, 320 120
             L 200 120
             Z"
          fill="url(#redGrad)"
        />

        {/* 'L' Shape */}
        <path
          d="M 373 120 
             L 290 354 
             C 282 376, 288 398, 308 412 
             C 328 426, 348 426, 370 426 
             L 468 426 
             C 474 426, 480 420, 478 412
             C 474 398, 465 384, 452 384
             L 370 384
             C 350 384, 342 376, 346 364
             L 412 178
             L 476 120
             Z"
          fill="url(#greenGrad)"
        />
      </g>
    </svg>
  );
}
