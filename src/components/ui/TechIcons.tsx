interface TechIconProps {
  name: string
  size?: number
}

export function TechIcon({ name, size = 13 }: TechIconProps) {
  const key = name.toLowerCase()

  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    className: 'tech-icon',
    'aria-hidden': true as const,
  }

  if (key.includes('flutter')) {
    return (
      <svg {...common} fill="currentColor">
        <path d="M14.3 2 4 12.3l3.1 3.1L20.5 2h-6.2Zm0 9.6L8.7 17.2l3.1 3.1 2.5-2.5 5.9 5.9H20.5l-6.2-6.2 6.2-5.9h-6.2Z" />
      </svg>
    )
  }

  if (key.includes('dart')) {
    return (
      <svg {...common} fill="currentColor">
        <path d="M5.2 5.2 3 9.2l9.8 9.8h5.5l1.2-1.2-1.8-6.4L11.5 5.2H5.2Zm12.4 0H12.9l5.9 5.9 2.2 7.2L22 17V9.6L17.6 5.2Z" />
        <path d="M7.8 7.8v6.5l5.4 5.4h3.5l-2.6-9.3-6.3-2.6Z" opacity="0.55" />
      </svg>
    )
  }

  if (key.includes('rust')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="7.2" />
        <path d="M12 2.2v2.4M12 19.4v2.4M2.2 12h2.4M19.4 12h2.4M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19" />
        <path d="M9.2 15V9h3.4a2 2 0 0 1 0 4H9.2m3 0 2.3 2" />
      </svg>
    )
  }

  if (key.includes('kotlin')) {
    return (
      <svg {...common} fill="currentColor">
        <path d="M3 3h18l-9.2 9L21 21H3V3Z" />
      </svg>
    )
  }

  if (key.includes('firebase')) {
    return (
      <svg {...common} fill="currentColor">
        <path d="M5.4 17.6 8.3 3.5c.1-.6.9-.7 1.2-.2l2.9 5.3-7 9Zm13.2 0L16.3 7.8c-.1-.5-.8-.7-1.1-.3L5.4 17.6l6.3 3.5c.2.1.5.1.7 0l6.2-3.5Z" />
      </svg>
    )
  }

  if (key.includes('supabase')) {
    return (
      <svg {...common} fill="currentColor">
        <path d="M13.3 2.5a.9.9 0 0 1 1.6.5v7.5h5.2a1 1 0 0 1 .8 1.6l-8.9 10a.9.9 0 0 1-1.6-.6v-7.5H5.2a1 1 0 0 1-.8-1.6l8.9-9.9Z" />
      </svg>
    )
  }

  if (key.includes('python')) {
    return (
      <svg {...common} fill="currentColor">
        <path d="M11.9 3C8.5 3 8.7 4.5 8.7 4.5V7h3.3v1H7S4.5 7.7 4.5 11.2 6.7 14.6 6.7 14.6h1.5v-1.7s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V5.3S16.6 3 11.9 3Zm-1.8 1.3a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z" />
        <path d="M12.1 21c3.4 0 3.2-1.5 3.2-1.5V17H12v-1h5s2.5.3 2.5-3.2-2.2-3.4-2.2-3.4h-1.5v1.7s.1 2.2-2.2 2.2H9.8s-2.1 0-2.1 2v3.4S7.4 21 12.1 21Zm1.8-1.3a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z" opacity="0.65" />
      </svg>
    )
  }

  if (key.includes('docker')) {
    return (
      <svg {...common} fill="currentColor">
        <path d="M5 10h2.4v2.3H5V10Zm2.9 0h2.4v2.3H7.9V10Zm2.9 0h2.4v2.3h-2.4V10Zm-2.9-2.8h2.4v2.3H7.9V7.2Zm2.9 0h2.4v2.3h-2.4V7.2Zm2.9 2.8h2.4v2.3h-2.4V10Zm5.8 1.2c-.6-.4-1.6-.4-2.3-.2-.1-.8-.6-1.5-1.3-2l-.3-.2-.2.3c-.4.7-.5 1.8-.1 2.6-.3.2-.8.4-1.5.4H3.2l-.1.4c-.2 1.8.2 3.7 1.4 5.1 1.1 1.3 2.9 1.9 4.9 1.9 4.4 0 7.7-2 9.2-5.7.9 0 1.9-.1 2.4-1.2l.1-.3-.3-.2-1.3-.9Z" />
      </svg>
    )
  }

  if (key.includes('git') || key.includes('fastlane')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="6" r="2.2" />
        <circle cx="6" cy="18" r="2.2" />
        <circle cx="18" cy="10" r="2.2" />
        <path d="M6 8.2v7.6M8.2 6h3.6a3 3 0 0 1 3 3v.8" />
      </svg>
    )
  }

  if (key.includes('graphql')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round">
        <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" />
        <polygon points="12,3 20,16.5 4,16.5" opacity="0.65" />
      </svg>
    )
  }

  if (key.includes('sqlite') || key.includes('drift') || key.includes('sharedprefs')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.85}>
        <ellipse cx="12" cy="6" rx="7" ry="2.8" />
        <path d="M5 6v6c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V6" />
        <path d="M5 12v6c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-6" />
      </svg>
    )
  }

  if (key.includes('app store')) {
    return (
      <svg {...common} fill="currentColor">
        <path d="M16.5 12.6c0-2.1 1.7-3.1 1.8-3.2-1-1.5-2.5-1.7-3.1-1.7-1.3-.1-2.5.8-3.2.8s-1.7-.8-2.8-.7c-1.4 0-2.8.8-3.5 2.1-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7 1.3 0 1.6.7 2.8.7 1.2 0 1.9-1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.4-.9-2.4-3.8ZM14.4 6.2c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.6.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2Z" />
      </svg>
    )
  }

  if (key.includes('play store')) {
    return (
      <svg {...common} fill="currentColor">
        <path d="M4.5 3.6c-.3.2-.5.6-.5 1.1v14.6c0 .5.2.9.5 1.1l8.1-8.4-8.1-8.4Zm9.3 9.6-1.2-1.2 1.2-1.2 4.9 2.8c.7.4.7 1.4 0 1.8l-4.9-2.2ZM5.8 20.6l7.8-4.5-1.7-1.7-6.1 6.2Zm6.1-11.2 1.7-1.7-7.8-4.5 6.1 6.2Z" />
      </svg>
    )
  }

  if (key.includes('android tv')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round">
        <rect x="2.5" y="5" width="19" height="12.5" rx="2" />
        <path d="M8 20.5h8" />
      </svg>
    )
  }

  if (key.includes('f-droid')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="8" width="16" height="11" rx="3" />
        <path d="M8 5 6.5 3M16 5l1.5-2" />
        <circle cx="9" cy="13.5" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="15" cy="13.5" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (key.includes('gps') || key.includes('maps')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z" />
        <circle cx="12" cy="11" r="2.2" />
      </svg>
    )
  }

  if (key.includes('iot') || key.includes('mqtt')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round">
        <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
        <path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.5 5.5a9.2 9.2 0 0 0 0 13M18.5 5.5a9.2 9.2 0 0 1 0 13" />
      </svg>
    )
  }

  if (key.includes('thermal') || key.includes('pos')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 9V4h10v5M6 17H4v-5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5h-2" />
        <rect x="7" y="14" width="10" height="6" rx="1" />
      </svg>
    )
  }

  if (key.includes('material')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinejoin="round">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M7.5 16V8.5L12 13l4.5-4.5V16" />
      </svg>
    )
  }

  if (key.includes('foldable')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinejoin="round">
        <path d="M4 5.5 12 4v16l-8-1.5V5.5Z" />
        <path d="M20 5.5 12 4v16l8-1.5V5.5Z" />
      </svg>
    )
  }

  if (key.includes('canvas')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round">
        <path d="m14.5 5.5 4 4L8 20H4v-4L14.5 5.5Z" />
        <path d="m12.5 7.5 4 4" />
      </svg>
    )
  }

  if (key.includes('animation')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round">
        <path d="M3.5 16.5C7 16.5 8 7.5 12 7.5s5 9 8.5 9" />
        <circle cx="12" cy="7.5" r="1.6" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (key.includes('responsive')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="13" height="9.5" rx="1.5" />
        <rect x="14" y="10" width="7" height="9.5" rx="1.5" />
        <path d="M6.5 18.5h4.5" />
      </svg>
    )
  }

  if (key.includes('riverpod')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 15c3-5 5 5 8 0s5-5 8 0" />
        <circle cx="12" cy="7" r="2" />
      </svg>
    )
  }

  if (key.includes('bloc') || key.includes('cubit')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinejoin="round">
        <path d="m12 3.5 7.5 4.3v8.4L12 20.5l-7.5-4.3V7.8L12 3.5Z" />
        <path d="M12 12v8.5M12 12l7.5-4.2M12 12 4.5 7.8" opacity="0.7" />
      </svg>
    )
  }

  if (key.includes('getx')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round">
        <path d="m13 3-8 10h6.5L10.5 21l8.5-10h-6.5L13 3Z" />
      </svg>
    )
  }

  if (key.includes('clean arch')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.85}>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="4.8" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (key.includes('offline')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 10.5a10 10 0 0 1 14 0M8.2 13.8a5.5 5.5 0 0 1 7.6 0M12 17.5h.01" />
        <path d="m3.5 3.5 17 17" opacity="0.8" />
      </svg>
    )
  }

  if (key.includes('rest')) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round">
        <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" />
      </svg>
    )
  }

  return null
}
