import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z" />
      <path d="M12 16a6 6 0 0 0-6-6h.01" />
      <path d="M15 9.5A2.5 2.5 0 0 0 12.5 7H12v2.5A2.5 2.5 0 0 0 14.5 12H15" />
    </svg>
  ),
};
