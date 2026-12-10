interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  variant?: 'navy' | 'white';
}

export default function Logo({ className = '', showWordmark = true, variant = 'navy' }: LogoProps) {
  const text = variant === 'white' ? 'text-white' : 'text-navy-800';

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/Minchi_Logo.png"
        alt=""
        width="32"
        height="32"
        className="h-8 w-8 shrink-0 object-contain"
        aria-hidden="true"
      />
      {showWordmark && (
        <span className={`inline-flex items-center gap-2.5 ${text}`}>
          <span className="font-display text-xl font-bold tracking-tightest">
            Minchi HQ
          </span>
          <span className="hidden sm:inline-block h-6 w-px bg-current opacity-20" aria-hidden="true" />
          <span className="hidden sm:inline-flex flex-col leading-tight">
            <span className="text-[12px] italic tracking-wide opacity-60">
              A Keenfor Company
            </span>
          </span>
        </span>
      )}
    </span>
  );
}
