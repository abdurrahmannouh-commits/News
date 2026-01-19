import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 4h16v16H4z" fill="currentColor" opacity="0.1" />
      <path d="M8 8v8" />
      <path d="M8 12h4" />
      <path d="M16 8l-4 8" />
      <path d="M12 8h4" />
    </svg>
  );
}
