import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      {...props}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
    >
      <rect y="20" width="100" height="10" rx="5"></rect>
      <rect y="45" width="100" height="10" rx="5"></rect>
      <rect y="70" width="100" height="10" rx="5"></rect>
    </svg>
  ),
};
