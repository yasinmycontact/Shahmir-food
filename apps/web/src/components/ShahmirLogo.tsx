export function ShahmirLogo({
  lang = 'bn',
  className = '',
}: {
  lang?: 'bn' | 'en';
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2 sm:gap-3 ${className}`}>
      <img
        src="/images/shahmir-emblem.png"
        alt={lang === 'bn' ? 'শাহমির ফুড লোগো' : 'Shahmir Food Logo'}
        className="h-9 w-auto shrink-0 object-contain sm:h-12"
      />
      <span className="h-7 w-px shrink-0 bg-[#D97706]/35 sm:h-8" aria-hidden="true" />
      <span className="flex flex-col leading-none">
        <span
          className={`text-base font-extrabold tracking-tight text-[#14532D] sm:text-2xl ${
            lang === 'bn' ? 'font-display-bn' : 'font-display-en'
          }`}
        >
          {lang === 'bn' ? (
            <>
              শাহমির <span className="text-[#EA580C]">ফুড</span>
            </>
          ) : (
            <>
              Shahmir <span className="text-[#EA580C]">Food</span>
            </>
          )}
        </span>
        <span className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#52606D]">
          {lang === 'bn' ? 'খাঁটি • প্রাকৃতিক • সতেজ' : 'PURE • NATURAL • FRESH'}
        </span>
      </span>
    </span>
  );
}
