const BRAND = (() => {
  const COLORS = { primary: "#004ac6", accent: "#d97706", surface: "#faf8ff" };

  function getLogoSVG(size) {
    const s = size || 32;
    return `<svg width="${s}" height="${s}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="6" fill="${COLORS.primary}" opacity="0.12"/>
      <path d="M8 22L6 20L12 12L10 10L16 4L22 10L20 12L26 20L24 22L16 14L8 22Z" fill="${COLORS.primary}" opacity="0.9"/>
      <path d="M10 24L8 22L24 22L22 24H10Z" fill="${COLORS.accent}" opacity="0.8"/>
      <circle cx="16" cy="4" r="2" fill="${COLORS.primary}"/>
      <circle cx="6" cy="20" r="1.5" fill="${COLORS.accent}"/>
      <circle cx="26" cy="20" r="1.5" fill="${COLORS.accent}"/>
      <circle cx="16" cy="14" r="1.5" fill="${COLORS.accent}"/>
      <line x1="16" y1="6" x2="16" y2="12" stroke="${COLORS.primary}" stroke-width="0.8" opacity="0.5"/>
      <line x1="8" y1="20" x2="14" y2="14.5" stroke="${COLORS.primary}" stroke-width="0.8" opacity="0.5"/>
      <line x1="24" y1="20" x2="18" y2="14.5" stroke="${COLORS.primary}" stroke-width="0.8" opacity="0.5"/>
    </svg>`;
  }

  function getLogoWithText() {
    return `<span class="flex items-center gap-2">
      ${getLogoSVG(28)}
      <span class="font-display-lg text-display-lg font-bold text-primary">ApiForge</span>
    </span>`;
  }

  function getFaviconSVG() {
    return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" fill="${COLORS.primary}"/>
      <path d="M6 16.5L4.5 15L9 9L7.5 7.5L12 3L16.5 7.5L15 9L19.5 15L18 16.5L12 10.5L6 16.5Z" fill="${COLORS.surface}" opacity="0.95"/>
      <path d="M7.5 18L6 16.5L18 16.5L16.5 18H7.5Z" fill="#fbbf24" opacity="0.9"/>
      <circle cx="12" cy="3" r="1.5" fill="${COLORS.surface}"/>
    </svg>`;
  }

  function getFaviconHref() {
    return "data:image/svg+xml," + encodeURIComponent(getFaviconSVG());
  }

  return { getLogoSVG, getLogoWithText, getFaviconSVG, getFaviconHref };
})();
