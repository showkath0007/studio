import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      {...props}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="headGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#9EE09E', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#2E8B57', stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="circleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#FFD700', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#FFA500', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      
      <circle cx="45" cy="50" r="40" fill="url(#circleGradient)" />
      
      <path 
        d="M65,95 C45,95 30,85 30,60 C30,35 40,20 55,10 C50,25 52,40 62,50 C70,40 85,30 90,20 C95,35 90,55 75,70 C90,75 95,85 90,95 Z" 
        transform="translate(-15, 0) scale(0.9)"
        fill="url(#headGradient)" 
      />
      
      <g fill="#FFFFFF" fillOpacity="0.9">
        <path d="M78,28 C85,35 82,45 75,48 C80,42 82,35 78,28Z" />
        <path d="M72,48 C78,55 75,65 68,68 C73,62 75,55 72,48Z" />
        <path d="M85,50 C92,57 89,67 82,70 C87,64 89,57 85,50Z" />
        <path d="M65,68 C71,75 68,85 61,88 C66,82 68,75 65,68Z" />
        <path d="M80,72 C87,79 84,89 77,92 C82,86 84,79 80,72Z" />
      </g>
      
      <g fill="#FFFFFF">
        <polygon points="58,32 60,28 62,32 60,36" />
        <polygon points="65,25 67,21 69,25 67,29" />
      </g>
    </svg>
  ),
};
