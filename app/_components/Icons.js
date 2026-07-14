function base(props) {
  return {
    width: 26,
    height: 26,
    viewBox: "0 0 26 26",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    ...props,
  };
}

export function TruckIcon(props) {
  return (
    <svg {...base(props)}>
      <rect x="2" y="6" width="12" height="10" />
      <path d="M14 9h5l4 4v3h-2" />
      <rect x="2" y="16" width="0.1" height="0.1" />
      <circle cx="7" cy="19.5" r="1.8" />
      <circle cx="18.5" cy="19.5" r="1.8" />
      <path d="M14 16h2.5M20.3 16h1.7" />
    </svg>
  );
}

export function TrainIcon(props) {
  return (
    <svg {...base(props)}>
      <rect x="5" y="3" width="16" height="14" rx="2" />
      <path d="M5 11h16" />
      <circle cx="9" cy="14" r="0.1" />
      <path d="M9 6v5M17 6v5" />
      <path d="M7 21l2.5-4M19 21l-2.5-4" />
      <circle cx="8.5" cy="14.5" r="1" />
      <circle cx="17.5" cy="14.5" r="1" />
    </svg>
  );
}

export function GlobeIcon(props) {
  return (
    <svg {...base(props)}>
      <circle cx="13" cy="13" r="9.5" />
      <path d="M3.5 13h19M13 3.5a15 15 0 0 1 0 19M13 3.5a15 15 0 0 0 0 19" />
    </svg>
  );
}

export function DocIcon(props) {
  return (
    <svg {...base(props)}>
      <path d="M7 2.5h9l4 4V23.5H7z" />
      <path d="M16 2.5V6.5h4" />
      <path d="M10 13h6M10 16.5h6M10 9.5h3" />
    </svg>
  );
}

export function WarehouseIcon(props) {
  return (
    <svg {...base(props)}>
      <path d="M2.5 11 13 4l10.5 7" />
      <path d="M4.5 9.5v13.5h17V9.5" />
      <rect x="10.5" y="15" width="5" height="8" />
      <path d="M4.5 15h4M17.5 15h4" />
    </svg>
  );
}

export function ShieldIcon(props) {
  return (
    <svg {...base(props)}>
      <path d="M13 2.5 22 6v6.5c0 6-4 10-9 11-5-1-9-5-9-11V6z" />
      <path d="M9 13l2.7 2.7L17.5 10" />
    </svg>
  );
}

export function ArrowIcon(props) {
  return (
    <svg {...base({ width: 18, height: 18, viewBox: "0 0 18 18", ...props })}>
      <path d="M3 9h12M10.5 4.5 15 9l-4.5 4.5" />
    </svg>
  );
}

export function PinIcon(props) {
  return (
    <svg {...base({ width: 20, height: 20, viewBox: "0 0 20 20", ...props })}>
      <path d="M10 18s6-5.5 6-10.5A6 6 0 0 0 4 7.5C4 12.5 10 18 10 18z" />
      <circle cx="10" cy="7.5" r="2" />
    </svg>
  );
}

export function PhoneIcon(props) {
  return (
    <svg {...base({ width: 20, height: 20, viewBox: "0 0 20 20", ...props })}>
      <path d="M4 3h3.2l1.3 3.8-2 1.6a10 10 0 0 0 5.1 5.1l1.6-2 3.8 1.3V16a2 2 0 0 1-2 2C9.5 18 2 10.5 2 5a2 2 0 0 1 2-2z" />
    </svg>
  );
}

export function MailIcon(props) {
  return (
    <svg {...base({ width: 20, height: 20, viewBox: "0 0 20 20", ...props })}>
      <rect x="2.5" y="4" width="15" height="12" rx="1.5" />
      <path d="M3 5.2 10 11l7-5.8" />
    </svg>
  );
}
