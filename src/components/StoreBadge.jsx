function PlayIcon() {
  return (
    <svg viewBox="0 0 48 56" aria-hidden="true">
      <path d="M2 3v50a3 3 0 0 0 1 2l26-27L3 1a3 3 0 0 0-1 2Z" fill="#2196F3" />
      <path d="M3 1l26 27 8-9L7 1Q5-.3 3 1Z" fill="#4CAF50" />
      <path d="M37 19l9 6q3 3 0 6l-9 6-8-9Z" fill="#FFC107" />
      <path d="M3 55l26-27 8 9L7 55q-2 1.3-4 0Z" fill="#F44336" />
    </svg>
  );
}

function AppStoreIcon() {
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true">
      <defs>
        <linearGradient id="app-store" x2="0" y2="1">
          <stop stopColor="#00BFFC" />
          <stop offset="1" stopColor="#0073F6" />
        </linearGradient>
      </defs>
      <rect width="56" height="56" rx="12" fill="url(#app-store)" />
      <path d="M31 12L18 35M25 12l6 10M34 27l9 16M9 35h23M39 35h8M15 41l-2 3" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

const stores = {
  play: { name: 'Play Store', href: 'https://play.google.com/store', Icon: PlayIcon },
  apple: { name: 'App Store', href: 'https://www.apple.com/app-store/', Icon: AppStoreIcon },
};

export default function StoreBadge({ store }) {
  const { name, href, Icon } = stores[store];
  return (
    <a className="badge" href={href} target="_blank" rel="noreferrer">
      <Icon />
      <span><small>Download on the</small>{name}</span>
    </a>
  );
}
