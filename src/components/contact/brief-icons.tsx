import type { ReactNode } from "react";

type IconProps = { className?: string };

function Icon({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className ?? "size-4 shrink-0"}
    >
      {children}
    </svg>
  );
}

export function TickIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="m4.5 10.5 3.5 3.5 7.5-8" />
    </Icon>
  );
}

export function PlusIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M10 4.5v11M4.5 10h11" />
    </Icon>
  );
}

export function ArrowIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M4 10h12m-5-5 5 5-5 5" />
    </Icon>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <rect x="2.75" y="4.25" width="14.5" height="11.5" rx="2" />
      <path d="m3.5 5.5 6.5 5 6.5-5" />
    </Icon>
  );
}

export function ChatIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M10 16.75a6.75 6.75 0 1 0-5.9-3.47L3.25 16.75l3.6-.86A6.72 6.72 0 0 0 10 16.75Z" />
    </Icon>
  );
}

export function CopyIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <rect x="7" y="7" width="9.75" height="9.75" rx="1.75" />
      <path d="M13 7V4.75A1.5 1.5 0 0 0 11.5 3.25h-6.75a1.5 1.5 0 0 0-1.5 1.5v6.75A1.5 1.5 0 0 0 4.75 13H7" />
    </Icon>
  );
}

export function AlertIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <circle cx="10" cy="10" r="7.25" />
      <path d="M10 6.25v4.5m0 2.9v.1" />
    </Icon>
  );
}
