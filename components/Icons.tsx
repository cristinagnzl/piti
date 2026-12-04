type P = { size?: number; filled?: boolean; color?: string };

export const Chevron = ({ color = "currentColor" }: { color?: string }) => (
  <svg width="9" height="15" viewBox="0 0 9 15" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1.5 1.5 7.5 7.5 1.5 13.5" />
  </svg>
);

export const Back = () => (
  <svg width="11" height="18" viewBox="0 0 9 15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7.5 1.5 1.5 7.5 7.5 13.5" />
  </svg>
);

export const Sliders = ({ size = 20 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 7h9M19 7h1M4 17h3M13 17h7" />
    <circle cx="16" cy="7" r="2.6" />
    <circle cx="10" cy="17" r="2.6" />
  </svg>
);

export const Box = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="5" y="8" width="14" height="13" rx="3" />
    <path d="M8.5 8V5.5a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5V8M9 13h6" />
  </svg>
);

export const Fingerprint = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--olive)" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <path d="M12 11v3.5a7 7 0 0 1-1.2 3.9" />
    <path d="M8.5 12.5c0-2 1.6-3.5 3.5-3.5s3.5 1.5 3.5 3.5v1.2a10 10 0 0 1-.9 4.1" />
    <path d="M5.6 15.5c-.4-1-.6-2-.6-3a7 7 0 0 1 14 0v1" />
    <path d="M7 5.8A8.9 8.9 0 0 1 12 4.5c1.8 0 3.5.5 5 1.4" />
  </svg>
);

export const Check = ({ size = 16 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5 10 17.5 19 7" />
  </svg>
);

export const TabHome = ({ filled }: P) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z" />
  </svg>
);
export const TabPlan = ({ filled }: P) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 4h11l3 3v13H5z" />
    <path d="M9 11h6M9 15h4" stroke={filled ? "var(--tab-cut, #f5f5f0)" : "currentColor"} />
  </svg>
);
export const TabProgreso = ({ filled }: P) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 19.5 10.2 6.8a1 1 0 0 1 1.7 0l2.6 4.4 1.3-2a1 1 0 0 1 1.7 0l3.5 6.3V19.5z" />
  </svg>
);
export const TabHistorial = ({ filled }: P) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3.5" y="5" width="17" height="15" rx="3" />
    <path d="M3.5 9.5h17M8 3v4M16 3v4" stroke={filled ? "var(--tab-cut, #f5f5f0)" : "currentColor"} />
  </svg>
);
