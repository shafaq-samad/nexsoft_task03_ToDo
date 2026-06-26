import React from 'react';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  strokeWidth?: number;
}

// Cozy, hand-drawn house icon for "All Categories"
export const HouseIcon: React.FC<IconProps> = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Roof with a slight wobble */}
    <path d="M2.5 10.5 L12 2.5 L21.5 10.5" />
    {/* Main body, slightly imperfect lines */}
    <path d="M4.5 10 L4.5 21 C4.5 21.5 5 22 5.5 22 L18.5 22 C19 22 19.5 21.5 19.5 21 L19.5 10" />
    {/* Cute arched door */}
    <path d="M9.5 22 L9.5 15.5 C9.5 14.5 10.5 13.5 12 13.5 C13.5 13.5 14.5 14.5 14.5 15.5 L14.5 22" />
    {/* Small round attic window */}
    <circle cx="12" cy="7" r="1.5" />
  </svg>
);

// Whimsical candy/lollipop icon for "General"
export const CandyIcon: React.FC<IconProps> = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Lollipop stick */}
    <path d="M8.5 15.5 L3 21" />
    {/* Main candy circle with wobbly organic feel */}
    <circle cx="14.5" cy="9.5" r="5.5" />
    {/* Spiral inside */}
    <path d="M14.5 9.5 C14.5 8 13.5 7.5 12.5 8.5 C11.5 9.5 12 11.5 14.5 11.5 C17 11.5 18.5 9.5 17 7" />
  </svg>
);

// Cute hand-drawn briefcase for "Work"
export const BriefcaseIcon: React.FC<IconProps> = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Main briefcase bag with rounded corners */}
    <rect x="3.5" y="7.5" width="17" height="12" rx="3" />
    {/* Handle on top */}
    <path d="M8.5 7.5 C8.5 5 9.5 4 12 4 C14.5 4 15.5 5 15.5 7.5" />
    {/* Inner lock divider line */}
    <path d="M3.5 12.5 L20.5 12.5" />
    {/* Cute center lock */}
    <rect x="10.5" y="11.5" width="3" height="3" rx="1" />
  </svg>
);

// Whimsical diagonal pencil for "Study"
export const PencilIcon: React.FC<IconProps> = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Pencil shaft */}
    <path d="M5 19 L16.5 7.5 L19.5 10.5 L8 22 Z" />
    {/* Sharp tip cone */}
    <path d="M5 19 L2 22 L5 19 Z" />
    {/* Pencil lead tip filled */}
    <path d="M2 22 L3.5 20.5 L2 22 Z" fill="currentColor" />
    {/* Eraser band on top */}
    <path d="M16.5 7.5 L18 6 L21 9 L19.5 10.5" />
    {/* Tiny wavy pencil line on paper */}
    <path d="M21 21 C19.5 18 17 20 15.5 17.5" />
  </svg>
);

// Minimalist hand-drawn flower for "Personal" and "Bloom Badge"
export const FlowerIcon: React.FC<IconProps> = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Central circle */}
    <circle cx="12" cy="12" r="3" />
    {/* 5 Petals */}
    <path d="M12 9 C12 6.5 10 5.5 12 4 C14 5.5 12 6.5 12 9" />
    <path d="M14.5 10.5 C16.8 9.2 17.3 7 18.5 8.3 C17.3 9.7 16.8 9.2 14.5 10.5" />
    <path d="M13.5 14 C15 16 15.5 18.2 14.2 19 C13 18.2 13 16 13.5 14" />
    <path d="M10.5 14 C9 16 7.5 18 6.5 17 C7.5 15.5 9 14 10.5 14" />
    <path d="M9.5 10.5 C7.2 9.2 5.5 8 5.2 9.5 C6 10.5 7.2 10.2 9.5 10.5" />
  </svg>
);

// Cozy hand-drawn sprout/seedling for "Health"
export const SproutIcon: React.FC<IconProps> = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Curved stem */}
    <path d="M12 21 C12 14.5 11 11.5 14 6.5" />
    {/* Left leaf (teardrop) */}
    <path d="M11.8 13.5 C9 11 7 13.5 11.8 13.5 Z" />
    {/* Right leaf (teardrop) */}
    <path d="M13.2 9.5 C16.5 7 17 10 13.2 9.5 Z" />
    {/* Soil ground base line */}
    <path d="M6 21 C10 20.5 14 21.5 18 21" />
  </svg>
);

// Whimsical lopsided hand-sketched star for "Star Badge" / Progress
export const StarIcon: React.FC<IconProps> = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Slightly wobbly hand-drawn star paths */}
    <path d="M12 2 L14.8 8.2 L21.5 8.8 L16.3 13.2 L17.9 19.8 L12 16.2 L6.1 19.8 L7.7 13.2 L2.5 8.8 L9.2 8.2 Z" />
  </svg>
);

// Cozy hand-drawn sparkle for "Spark Badge" / Stats
export const SparkIcon: React.FC<IconProps> = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Big sparkle */}
    <path d="M12 4 C12 8 11 11 7 12 C11 13 12 16 12 20 C12 16 13 13 17 12 C13 11 12 8 12 4 Z" />
    {/* Small dots on sides */}
    <circle cx="5" cy="6" r="0.75" fill="currentColor" />
    <circle cx="19" cy="17" r="0.75" fill="currentColor" />
  </svg>
);

// Whimsical hand-drawn ribbon/bow for "Ribbon Badge"
export const RibbonIcon: React.FC<IconProps> = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Central circle of bow */}
    <circle cx="12" cy="10" r="1.5" />
    {/* Left bow loop */}
    <path d="M10.5 10 C8.5 7.5 5 8 6 10.5 C7 13 10.5 10.5 10.5 10" />
    {/* Right bow loop */}
    <path d="M13.5 10 C15.5 7.5 19 8 18 10.5 C17 13 13.5 10.5 13.5 10" />
    {/* Left ribbon tail */}
    <path d="M11 11.5 L8 18 C7.5 19 8.5 19.5 9 18.5 L11.5 12" />
    {/* Right ribbon tail */}
    <path d="M13 11.5 L16 18 C16.5 19 15.5 19.5 15 18.5 L12.5 12" />
  </svg>
);

// Cute, fluffy hand-drawn doodle cloud for Empty states
export const CloudIcon: React.FC<IconProps> = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Soft cloud bumps */}
    <path d="M5.5 17 C3.5 17 2 15.5 2 13.5 C2 11.8 3.5 10 5.5 10.5 C6.5 8 9 6.5 11.5 7 C14 6.5 16.5 8.5 17.5 10.5 C19.5 10 21.5 11.5 21.5 13.5 C21.5 15.5 20 17 18 17 Z" />
    {/* Little sleepy eyes under or inside, let's keep it simple and clean */}
  </svg>
);

// Cozy steaming coffee/tea mug for "Daily Note"
export const MugIcon: React.FC<IconProps> = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Cup body */}
    <path d="M5.5 9 L16.5 9 C16.5 15 15.5 19 11 19 C6.5 19 5.5 15 5.5 9 Z" />
    {/* Handle on the right */}
    <path d="M16.5 11 C19 11 19.5 12.5 19.5 13.5 C19.5 14.5 19 16 16.5 16" />
    {/* Steaming waves */}
    <path d="M8 6 C8 4.5 9 5 9 3.5" />
    <path d="M11 6 C11 4.5 12 5 12 3.5" />
    <path d="M14 6 C14 4.5 13.5 5 13.5 3.5" />
  </svg>
);

// Cozy hand-drawn lopsided heart for stats/happiness
export const HeartIcon: React.FC<IconProps> = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Cute organic hand-sketched heart shape */}
    <path d="M12 20 L10.5 18.5 C5.5 14 2.5 11 2.5 7.5 C2.5 4.5 4.5 2.5 7.5 2.5 C9.5 2.5 11 3.5 12 5 C13 3.5 14.5 2.5 16.5 2.5 C19.5 2.5 21.5 4.5 21.5 7.5 C21.5 11 18.5 14 13.5 18.5 Z" />
  </svg>
);

// Whimsical doodle paw print for logo and accents
export const PawIcon: React.FC<IconProps> = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Main central pad */}
    <path d="M12 11.5 C9.5 11.5 8 13 8 16 C8 19 10 20.5 12 20.5 C14 20.5 16 19 16 16 C16 13 14.5 11.5 12 11.5 Z" />
    {/* 4 small toe pads */}
    <ellipse cx="6" cy="11" rx="1.5" ry="2" />
    <ellipse cx="9.5" cy="6.5" rx="1.5" ry="2" />
    <ellipse cx="14.5" cy="6.5" rx="1.5" ry="2" />
    <ellipse cx="18" cy="11" rx="1.5" ry="2" />
  </svg>
);

// Cozy hand-drawn checkmark inside a round circle
export const CheckCircleIcon: React.FC<IconProps> = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="12" r="9.5" />
    <path d="M8 12 L11 15 L16.5 9" />
  </svg>
);

// Cozy teddy bear icon for decorative footer/happiness
export const TeddyIcon: React.FC<IconProps> = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Head body */}
    <circle cx="12" cy="13" r="6" />
    {/* Left ear */}
    <circle cx="7" cy="7.5" r="2.2" />
    <path d="M6 8 C6 6 8 6 8 8" />
    {/* Right ear */}
    <circle cx="17" cy="7.5" r="2.2" />
    <path d="M16 8 C16 6 18 6 18 8" />
    {/* Snout */}
    <ellipse cx="12" cy="15" rx="2" ry="1.5" />
    {/* Nose */}
    <ellipse cx="12" cy="14.2" rx="0.8" ry="0.6" fill="currentColor" />
    {/* Eyes */}
    <circle cx="10" cy="11.5" r="0.7" fill="currentColor" />
    <circle cx="14" cy="11.5" r="0.7" fill="currentColor" />
    {/* Smile */}
    <path d="M11 15.5 C11.5 16 12.5 16 13 15.5" />
  </svg>
);
