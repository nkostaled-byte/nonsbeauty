export function ArrowUpRight({ className = 'btn-arrow' }) {
  return (
    <svg className={className} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3 11 11 3M4.5 3H11v6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRight({ className }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowLeft({ className }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M16 10H4m5-5-5 5 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronRight({ className = 'promo-btn-icon' }) {
  return (
    <svg className={className} viewBox="0 0 10 14" fill="none" aria-hidden="true">
      <path d="m2 2 5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WhatsappIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 2.6a7.2 7.2 0 0 0-6.2 10.9L3 17.4l4-1a7.2 7.2 0 1 0 3-13.8Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M7.3 6.9c.2-.4.5-.4.8-.4h.4c.2 0 .4 0 .5.4l.6 1.4c.1.2 0 .4-.1.6l-.4.5c.5.9 1.2 1.6 2.2 2.1l.5-.5c.2-.2.4-.2.6-.1l1.4.6c.3.2.4.3.4.5v.4c0 .3 0 .6-.4.8-.5.3-1.3.4-2.4.1-1.5-.4-3-1.4-4-2.8-.8-1-1.1-2-1.1-2.8 0-.4.2-.7.5-1Z" fill="currentColor" />
    </svg>
  );
}

export function InstagramIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="3.2" y="3.2" width="13.6" height="13.6" rx="4" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="10" cy="10" r="3.1" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="14.2" cy="5.8" r=".9" fill="currentColor" />
    </svg>
  );
}
