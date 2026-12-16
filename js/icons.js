function svgWrap(paths, sizeClass = 'icon-sm') {
  return `<svg class="${sizeClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

export const ICONS = {
  arrowRight: (cls = 'w-4 h-4') =>
    svgWrap('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', cls),
  arrowLeft: (cls = 'w-4 h-4') =>
    svgWrap('<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>', cls),
  arrowUp: (cls = 'w-3-5 h-3-5') =>
    svgWrap('<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>', cls),
  arrowUpRight: (cls = 'w-4 h-4') =>
    svgWrap('<path d="M7 7h10v10"/><path d="M7 17 17 7"/>', cls),
  check: (cls = 'w-4 h-4') =>
    svgWrap('<path d="M20 6 9 17l-5-5"/>', cls),
  chevronDown: (cls = 'w-4 h-4') =>
    svgWrap('<path d="m6 9 6 6 6-6"/>', cls),
  menu: (cls = 'w-5 h-5') =>
    svgWrap('<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>', cls),
  x: (cls = 'w-5 h-5') =>
    svgWrap('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', cls),
  code2: (cls = 'w-4 h-4') =>
    svgWrap('<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>', cls),
  cpu: (cls = 'w-4 h-4') =>
    svgWrap('<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>', cls),
  layers: (cls = 'w-4 h-4') =>
    svgWrap('<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>', cls),
  shoppingBag: (cls = 'w-4 h-4') =>
    svgWrap('<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>', cls),
  search: (cls = 'w-4 h-4') =>
    svgWrap('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>', cls),
  quote: (cls = 'w-5 h-5') =>
    svgWrap('<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>', cls),
  pause: (cls = 'w-3-5 h-3-5') =>
    svgWrap('<rect width="4" height="16" x="6" y="4"/><rect width="4" height="16" x="14" y="4"/>', cls),
  play: (cls = 'w-3-5 h-3-5') =>
    svgWrap('<polygon points="6 3 20 12 6 21 6 3"/>', cls),
  mail: (cls = 'w-4 h-4') =>
    svgWrap('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>', cls),
  phone: (cls = 'w-4 h-4') =>
    svgWrap('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>', cls),
  mapPin: (cls = 'w-4 h-4') =>
    svgWrap('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>', cls),
  shieldCheck: (cls = 'w-5 h-5') =>
    svgWrap('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>', cls),
  globe: (cls = 'w-5 h-5') =>
    svgWrap('<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>', cls),
  server: (cls = 'w-4 h-4') =>
    svgWrap('<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>', cls),
  database: (cls = 'w-4 h-4') =>
    svgWrap('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>', cls),
  sliders: (cls = 'w-4 h-4') =>
    svgWrap('<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>', cls),
  fileText: (cls = 'w-7 h-7') =>
    svgWrap('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>', cls),
  alertTriangle: (cls = 'w-4 h-4') =>
    svgWrap('<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>', cls),
  alertCircle: (cls = 'w-4 h-4') =>
    svgWrap('<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>', cls),
  checkCircle: (cls = 'w-6 h-6') =>
    svgWrap('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>', cls),
};
