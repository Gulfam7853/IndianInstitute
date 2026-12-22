export function InstagramMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export function YouTubeMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M21.8 8.001a2.75 2.75 0 0 0-1.94-1.94C18.15 5.6 12 5.6 12 5.6s-6.15 0-7.86.46A2.75 2.75 0 0 0 2.2 8.001 28.6 28.6 0 0 0 1.75 12a28.6 28.6 0 0 0 .45 3.999 2.75 2.75 0 0 0 1.94 1.94C5.85 18.4 12 18.4 12 18.4s6.15 0 7.86-.46a2.75 2.75 0 0 0 1.94-1.94A28.6 28.6 0 0 0 22.25 12a28.6 28.6 0 0 0-.45-3.999ZM10 14.85v-5.7L15.1 12 10 14.85Z" />
    </svg>
  )
}
