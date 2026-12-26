export function ShahmirLogo({
  lang = 'bn',
  className = '',
}: {
  lang?: 'bn' | 'en';
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/images/shahmir-logo-main.jpg"
        alt={lang === 'bn' ? 'শাহমির ফুড লোগো' : 'Shahmir Food Logo'}
        className="h-11 w-11 rounded-lg object-contain mix-blend-multiply sm:h-12 sm:w-12"
      />
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight text-[#14532D] sm:text-xl">
          {lang === 'bn' ? 'শাহমির ফুড' : 'Shahmir Food'}
        </span>
        <span className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#B45309]">
          {lang === 'bn' ? 'খাঁটি ও প্রাকৃতিক' : 'Pure & Natural'}
        </span>
      </span>
    </span>
  );
}
