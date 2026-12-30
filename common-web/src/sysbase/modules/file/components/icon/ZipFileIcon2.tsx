import type { SVGProps } from "react";

export function ZipFileIcon({
  width = "1em",
  height = "1em",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1024 1024"
      width={width}
      height={height}
      fill="none"
      role="img"
      aria-label="压缩包"
      {...props}
    >
      {/* Three rounded, colored book spines. */}
      <rect x="112" y="108" width="800" height="260" rx="52" fill="#36ADE1" />
      <rect x="112" y="108" width="800" height="244" rx="52" fill="#61CDF5" />
      <path
        d="M164 128H860"
        stroke="#A7E8FF"
        strokeWidth="12"
        strokeLinecap="round"
        opacity=".65"
      />
      <path
        d="M160 164V304M864 164V304"
        stroke="#2BA7D9"
        strokeWidth="8"
        strokeLinecap="round"
        opacity=".45"
      />

      <rect x="112" y="382" width="800" height="260" rx="40" fill="#D94D58" />
      <rect x="112" y="382" width="800" height="244" rx="40" fill="#F67478" />
      <path
        d="M160 402H864"
        stroke="#FFAFAC"
        strokeWidth="12"
        strokeLinecap="round"
        opacity=".65"
      />
      <path
        d="M160 438V578M864 438V578"
        stroke="#D95360"
        strokeWidth="8"
        strokeLinecap="round"
        opacity=".45"
      />

      <rect x="112" y="656" width="800" height="260" rx="52" fill="#4C9E45" />
      <rect x="112" y="656" width="800" height="244" rx="52" fill="#8ACD62" />
      <path
        d="M164 676H860"
        stroke="#C1EAA1"
        strokeWidth="12"
        strokeLinecap="round"
        opacity=".65"
      />
      <path
        d="M160 712V852M864 712V852"
        stroke="#5DA44A"
        strokeWidth="8"
        strokeLinecap="round"
        opacity=".45"
      />

      {/* Warm leather strap with a subtle edge and stitching. */}
      <path d="M426 108H610V916H426Z" fill="#422917" opacity=".12" />
      <path d="M426 108H598V916H426Z" fill="#E69A36" />
      <path d="M438 108H586V904H438Z" fill="#F8B64F" />
      <path
        d="M446 124V892M578 124V892"
        stroke="#FFE0A0"
        strokeWidth="4"
        strokeDasharray="8 12"
        strokeLinecap="round"
      />
      <path
        d="M478 586H546V722C546 740 532 756 512 766C492 756 478 740 478 722V586Z"
        fill="#D98C2D"
      />
      <g fill="#9E6024">
        <circle cx="512" cy="656" r="6" />
        <circle cx="512" cy="690" r="6" />
        <circle cx="512" cy="724" r="6" />
      </g>

      {/* A rounded metal buckle, with an open center. */}
      <rect
        x="378"
        y="420"
        width="276"
        height="208"
        rx="34"
        fill="#714322"
        opacity=".16"
      />
      <path
        fillRule="evenodd"
        d="M406 406H618C636 406 650 420 650 438V574C650 592 636 606 618 606H406C388 606 374 592 374 574V438C374 420 388 406 406 406ZM414 442V570H610V442H414Z"
        fill="#FFF0C7"
      />
      <path
        d="M408 416H616"
        stroke="#FFF9E9"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M414 576H610"
        stroke="#EBCB87"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M512 444V534"
        stroke="#D59B42"
        strokeWidth="20"
        strokeLinecap="round"
      />
      <path
        d="M508 444V530"
        stroke="#FFF0C7"
        strokeWidth="12"
        strokeLinecap="round"
      />
    </svg>
  );
}
