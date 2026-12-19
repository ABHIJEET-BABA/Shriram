import React, { useId } from 'react';

interface ShriRamLogoProps {
  variant?: 'brand' | 'dark' | 'wireframe' | 'knockout' | 'light';
  imageHref?: string;
  rimColor?: string;
  imageShiftY?: number;
  className?: string;
}

/**
 * Vector reproduction of the Shri Ram Properties roof-and-wordmark logo,
 * supporting solid gold brand lockup, crisp architectural wireframe outline,
 * light monochrome lockup, and sunset farmhouse image-knockout mode.
 */
export const ShriRamLogo: React.FC<ShriRamLogoProps> = ({
  variant = 'brand',
  imageHref,
  rimColor = 'rgba(17,17,17,0.22)',
  imageShiftY = 0,
  className = 'w-full h-auto',
}) => {
  const uid = useId().replace(/:/g, '');
  const maskId = `shriram-mask-${uid}`;

  const renderArtwork = (fill: string, stroke?: string, strokeWidth?: number) => (
    <g
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="miter"
      strokeMiterlimit={4}
      style={{ transition: 'fill 320ms ease, stroke 320ms ease' }}
    >
      {/* Left Gable Roof + Chimney */}
      <path d="M 38 112 H 134 L 260 12 L 294 40 L 279 52 L 260 36 L 146 126 H 38 Z" />
      <rect x="180" y="36" width="22" height="46" />

      {/* Main Right Overlapping Gable Roof */}
      <path d="M 205 126 L 330 12 L 456 112 H 562 V 126 H 445 L 330 35 L 228 126 Z" />

      {/* Inner Nested Gable Accent */}
      <path d="M 262 108 L 330 49 L 398 108 L 388 113 L 330 63 L 272 113 Z" />

      {/* 2x2 Window Panes */}
      <rect x="317" y="81" width="11" height="11" />
      <rect x="332" y="81" width="11" height="11" />
      <rect x="317" y="96" width="11" height="11" />
      <rect x="332" y="96" width="11" height="11" />

      {/* Bold Wordmark: SHRI RAM */}
      <text
        x="300"
        y="204"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        fontSize="76"
        letterSpacing="2"
      >
        SHRI RAM
      </text>

      {/* Flanking Horizontal Bars & PROPERTIES */}
      <rect x="44" y="238" width="64" height="6" />
      <text
        x="300"
        y="253"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="700"
        fontSize="30"
        letterSpacing="8"
      >
        PROPERTIES
      </text>
      <rect x="492" y="238" width="64" height="6" />
    </g>
  );

  if (variant === 'wireframe') {
    return (
      <svg
        viewBox="0 0 600 272"
        className={className}
        role="img"
        aria-label="Shri Ram Properties Outline Logo"
      >
        {renderArtwork('none', '#FFFFFF', 1.65)}
      </svg>
    );
  }

  if (variant === 'knockout' && imageHref) {
    return (
      <svg
        viewBox="0 0 600 272"
        className={className}
        role="img"
        aria-label="Shri Ram Properties"
      >
        <defs>
          <mask id={maskId}>
            <rect width="600" height="272" fill="black" />
            {renderArtwork('white')}
          </mask>
        </defs>
        <g mask={`url(#${maskId})`}>
          <image
            href={imageHref}
            x="-40"
            y={-55 + imageShiftY}
            width="680"
            height="420"
            preserveAspectRatio="xMidYMid slice"
          />
          <rect width="600" height="272" fill="#C58917" fillOpacity="0.24" />
        </g>
        {/* Subtle crisp rim so every letter stays razor-sharp */}
        {renderArtwork('none', rimColor, 1.1)}
      </svg>
    );
  }

  if (variant === 'light') {
    return (
      <svg
        viewBox="0 0 600 272"
        className={className}
        role="img"
        aria-label="Shri Ram Properties"
      >
        {renderArtwork('#FFFFFF')}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 600 272"
      className={className}
      role="img"
      aria-label="Shri Ram Properties"
    >
      {renderArtwork(variant === 'dark' ? '#111111' : '#C58917')}
    </svg>
  );
};
