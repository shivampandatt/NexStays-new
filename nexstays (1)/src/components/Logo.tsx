import { cn } from '../lib/utils';

export default function Logo({ className }: { className?: string }) {
  return (
    <svg 
      className={cn("w-12 h-12", className)} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="n-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4A8DE5" />
          <stop offset="100%" stopColor="#0B3C84" />
        </linearGradient>
        <filter id="cyan-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="subtle-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Cyber Particles on the left */}
      <rect x="25" y="55" width="4" height="4" fill="#00AEEF" filter="url(#subtle-glow)" />
      <rect x="15" y="65" width="5" height="5" fill="#00AEEF" filter="url(#subtle-glow)" />
      <rect x="28" y="75" width="6" height="6" fill="#00AEEF" filter="url(#subtle-glow)" />
      <rect x="12" y="58" width="4" height="4" fill="transparent" stroke="#00AEEF" strokeWidth="1" filter="url(#subtle-glow)" />
      <rect x="20" y="78" width="4" height="4" fill="transparent" stroke="#00AEEF" strokeWidth="1" filter="url(#subtle-glow)" />
      <rect x="8" y="72" width="4" height="4" fill="#00AEEF" filter="url(#subtle-glow)" />
      <rect x="30" y="68" width="3" height="3" fill="#00AEEF" filter="url(#subtle-glow)" />

      {/* Main Blue N Body (Left Stem + Diagonal) */}
      <path 
        d="M 32 20 L 52 20 L 80 65 L 80 85 L 52 40 L 52 85 L 32 85 Z" 
        fill="url(#n-gradient)" 
      />

      {/* Glowing Cyan Door Frame (Right side) */}
      <path 
        d="M 52 22 L 85 18 L 85 88 L 52 84" 
        fill="none" 
        stroke="#00AEEF" 
        strokeWidth="3.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        filter="url(#cyan-glow)" 
      />
      {/* Bright Core of the Door Frame */}
      <path 
        d="M 52 22 L 85 18 L 85 88 L 52 84" 
        fill="none" 
        stroke="#E0FFFF" 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  );
}
