export function ShahmirLogo({
  lang = 'bn',
  className = '',
}: {
  lang?: 'bn' | 'en';
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-sm"
      >
        <defs>
          <linearGradient id="sfBgInline" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#16A34A" />
            <stop offset="55%" stopColor="#15803D" />
            <stop offset="100%" stopColor="#14532D" />
          </linearGradient>
          <linearGradient id="sfGoldInline" x1="16" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>

        {/* Rounded squircle emblem */}
        <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#sfBgInline)" />

        {/* Subtle warm ring */}
        <circle cx="32" cy="32" r="20" stroke="#FDE047" strokeOpacity="0.22" strokeWidth="2" />

        {/* Clean colorful geometric S monogram */}
        <path
          d="M41.5 22.5C40 19.2 36.4 17 32 17C26.5 17 22 20.1 22 24.5C22 29.1 26.2 30.8 32 32C37.8 33.2 42 34.9 42 39.5C42 43.9 37.5 47 32 47C27.2 47 23.2 44.5 21.8 40.8"
          stroke="url(#sfGoldInline)"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M41.5 22.5C40 19.2 36.4 17 32 17C26.5 17 22 20.1 22 24.5"
          stroke="#FFFFFF"
          strokeOpacity="0.7"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Bright accent dot */}
        <circle cx="44" cy="18.5" r="3.2" fill="#FEF08A" />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight text-[#14532D]">
          {lang === 'bn' ? 'শাহমির ফুড' : 'Shahmir Food'}
        </span>
        <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#D97706]">
          {lang === 'bn' ? 'খাঁটি স্বাদের প্রতিশ্রুতি' : 'Pure & Natural'}
        </span>
      </span>
    </span>
  );
}
