import React from 'react';

/** Subtle Vedic botanical & lotus corner flourish for chapter-opening pages */
export const CornerFlourish = React.memo(function CornerFlourish({
  position,
  variant = 'vine',
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  variant?: 'vine' | 'lotus';
}) {
  const transforms: Record<'tl' | 'tr' | 'bl' | 'br', string> = {
    tl: '',
    tr: 'scale(-1, 1)',
    bl: 'scale(1, -1)',
    br: 'scale(-1, -1)',
  };

  const posClass: Record<'tl' | 'tr' | 'bl' | 'br', string> = {
    tl: 'top-[12px] left-[12px]',
    tr: 'top-[12px] right-[12px]',
    bl: 'bottom-[12px] left-[12px]',
    br: 'bottom-[12px] right-[12px]',
  };

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      style={{
        transform: transforms[position],
        color: 'var(--pb-ornament)',
      }}
      className={`pointer-events-none absolute z-[2] w-12 h-12 sm:w-14 sm:h-14 ${posClass[position]}`}
    >
      {variant === 'lotus' ? (
        <>
          <path
            d="M3 52C3 35 6 22 14 14C22 6 35 3 52 3"
            stroke="currentColor"
            strokeWidth="0.95"
            strokeLinecap="round"
          />
          <path
            d="M9 11C13 15 17 15 20 12C17 9 13 8 9 11Z"
            stroke="currentColor"
            strokeWidth="0.85"
          />
          <path
            d="M11 9C15 13 15 17 12 20C9 17 8 13 11 9Z"
            stroke="currentColor"
            strokeWidth="0.85"
          />
          <path
            d="M21 7C25 10 30 9 33 6C29 4 24 4 21 7Z"
            stroke="currentColor"
            strokeWidth="0.8"
          />
          <path
            d="M7 21C10 25 9 30 6 33C4 29 4 24 7 21Z"
            stroke="currentColor"
            strokeWidth="0.8"
          />
          <path
            d="M18 18C23 22 28 21 31 18C27 15 22 15 18 18Z"
            stroke="currentColor"
            strokeWidth="0.8"
          />
          <circle cx="39" cy="7.5" r="1.1" fill="currentColor" />
          <circle cx="7.5" cy="39" r="1.1" fill="currentColor" />
        </>
      ) : (
        <>
          <path
            d="M3 54C3 36 6 21 15 13C23 5 38 3 54 3"
            stroke="currentColor"
            strokeWidth="0.95"
            strokeLinecap="round"
          />
          <path
            d="M9 28C15 24 17 17 13 13C9 17 7 23 9 28Z"
            stroke="currentColor"
            strokeWidth="0.85"
          />
          <path
            d="M28 9C24 15 17 17 13 13C17 9 23 7 28 9Z"
            stroke="currentColor"
            strokeWidth="0.85"
          />
          <path
            d="M16 20C22 19 25 14 23 9"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
          <path
            d="M20 16C19 22 14 25 9 23"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
          <path
            d="M36 7C39 11 45 11 49 8"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeLinecap="round"
          />
          <path
            d="M7 36C11 39 11 45 8 49"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeLinecap="round"
          />
          <circle cx="13.5" cy="13.5" r="1.25" fill="currentColor" />
          <circle cx="32" cy="7" r="0.95" fill="currentColor" />
          <circle cx="7" cy="32" r="0.95" fill="currentColor" />
        </>
      )}
    </svg>
  );
});

/** Subtle top/bottom border lotus finial seated gently on the chapter-opening margin rule */
export const VedicBorderFinial = React.memo(function VedicBorderFinial({
  position,
}: {
  position: 'top' | 'bottom';
}) {
  return (
    <div
      aria-hidden="true"
      style={{ color: 'var(--pb-ornament)' }}
      className={`pointer-events-none absolute left-1/2 -translate-x-1/2 z-[2] ${
        position === 'top' ? 'top-[4px]' : 'bottom-[4px] rotate-180'
      }`}
    >
      <svg viewBox="0 0 80 14" fill="none" className="w-[74px] h-[13px]">
        <path
          d="M4 7H28M52 7H76"
          stroke="currentColor"
          strokeWidth="0.7"
          opacity="0.55"
        />
        <path
          d="M40 2C41.8 5 42.4 7.5 40 10.5C37.6 7.5 38.2 5 40 2Z"
          stroke="currentColor"
          strokeWidth="0.85"
        />
        <path
          d="M40 10.5C42.5 7.5 46 6.5 49 7.2C47 9.5 43.5 10.5 40 10.5Z"
          stroke="currentColor"
          strokeWidth="0.75"
        />
        <path
          d="M40 10.5C37.5 7.5 34 6.5 31 7.2C33 9.5 36.5 10.5 40 10.5Z"
          stroke="currentColor"
          strokeWidth="0.75"
        />
        <circle cx="40" cy="12" r="0.8" fill="currentColor" />
      </svg>
    </div>
  );
});

/** Delicate filigree corner-dot frame etched inside an illuminated drop-cap tile */
export const IlluminatedInitialBackdropSVG = React.memo(function IlluminatedInitialBackdropSVG() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
      style={{ color: 'var(--pb-ornament)' }}
    >
      <rect x="2.5" y="2.5" width="35" height="35" stroke="currentColor" strokeWidth="0.6" />
      <path d="M2.5 7.5H7.5V2.5" stroke="currentColor" strokeWidth="0.7" />
      <path d="M37.5 7.5H32.5V2.5" stroke="currentColor" strokeWidth="0.7" />
      <path d="M2.5 32.5H7.5V37.5" stroke="currentColor" strokeWidth="0.7" />
      <path d="M37.5 32.5H32.5V37.5" stroke="currentColor" strokeWidth="0.7" />
      <circle cx="20" cy="4.5" r="0.8" fill="currentColor" />
      <circle cx="20" cy="35.5" r="0.8" fill="currentColor" />
    </svg>
  );
});

/** Sacred Om scalloped medallion flanked by arched botanical garlands */
export const OmGarlandHeaderCrest = React.memo(function OmGarlandHeaderCrest() {
  return (
    <div
      className="relative flex items-center justify-center mx-auto w-full max-w-[260px] h-[34px]"
      style={{ color: 'var(--pb-ornament)' }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 260 38" fill="none" className="w-full h-full">
        <path
          d="M104 18C84 19 56 24 24 34"
          stroke="currentColor"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        <path
          d="M156 18C176 19 204 24 236 34"
          stroke="currentColor"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        <path d="M92 18C88 13 82 13 80 17C84 20 88 20 92 18Z" stroke="currentColor" strokeWidth="0.8" />
        <path d="M72 22C67 17 61 18 60 22C64 25 68 25 72 22Z" stroke="currentColor" strokeWidth="0.8" />
        <path d="M52 27C47 22 41 23 40 27C44 30 48 30 52 27Z" stroke="currentColor" strokeWidth="0.75" />
        <path d="M84 23C81 27 76 28 73 25C77 22 81 22 84 23Z" stroke="currentColor" strokeWidth="0.7" />
        <path d="M168 18C172 13 178 13 180 17C176 20 172 20 168 18Z" stroke="currentColor" strokeWidth="0.8" />
        <path d="M188 22C193 17 199 18 200 22C196 25 192 25 188 22Z" stroke="currentColor" strokeWidth="0.8" />
        <path d="M208 27C213 22 219 23 220 27C216 30 212 30 208 27Z" stroke="currentColor" strokeWidth="0.75" />
        <path d="M176 23C179 27 184 28 187 25C183 22 179 22 176 23Z" stroke="currentColor" strokeWidth="0.7" />
        <circle cx="130" cy="18" r="14.5" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="130" cy="18" r="12" stroke="currentColor" strokeWidth="0.55" strokeDasharray="2.5 2" opacity="0.65" />
      </svg>
      <span
        className="pb-font-deva-display absolute inset-0 flex items-center justify-center font-bold text-[15px]"
        style={{ color: 'var(--pb-ink-title)' }}
      >
        ॐ
      </span>
    </div>
  );
});

/** Circular Om Seal flanked by fine horizontal rules */
export const OmCircleSeal = React.memo(function OmCircleSeal() {
  return (
    <div
      className="flex items-center justify-center gap-3 w-44 mx-auto h-[28px]"
      style={{ color: 'var(--pb-ornament)' }}
      aria-hidden="true"
    >
      <span className="h-[0.75px] flex-1 bg-current opacity-50" />
      <div className="relative w-[26px] h-[26px] rounded-full border border-current flex items-center justify-center shrink-0">
        <span
          className="pb-font-deva-display text-[13px] font-bold leading-none"
          style={{ color: 'var(--pb-ink-title)' }}
        >
          ॐ
        </span>
      </div>
      <span className="h-[0.75px] flex-1 bg-current opacity-50" />
    </div>
  );
});

/** Wide Lotus & Swirling Botanical Scroll Divider */
export const LotusScrollDivider = React.memo(function LotusScrollDivider({
  wide = false,
}: {
  wide?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center mx-auto ${wide ? 'w-[210px]' : 'w-[162px]'} h-[16px]`}
      style={{ color: 'var(--pb-ornament)' }}
    >
      <svg viewBox="0 0 220 22" fill="none" className="w-full h-full">
        <path
          d="M110 2C112.5 6.5 113.5 10.5 110 15C106.5 10.5 107.5 6.5 110 2Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M110 15C113.5 10.2 119 8 123 9.5C120 13.5 115.5 15 110 15Z"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <path
          d="M110 15C106.5 10.2 101 8 97 9.5C100 13.5 104.5 15 110 15Z"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <path
          d="M93 14C78 13 64 11 52 14C42 16.5 34 11 24 14C17 16 10 14 5 13"
          stroke="currentColor"
          strokeWidth="0.85"
          strokeLinecap="round"
        />
        <path
          d="M127 14C142 13 156 11 168 14C178 16.5 186 11 196 14C203 16 210 14 215 13"
          stroke="currentColor"
          strokeWidth="0.85"
          strokeLinecap="round"
        />
        <circle cx="110" cy="18.5" r="1" fill="currentColor" />
      </svg>
    </div>
  );
});

/** Subtle Diamond Rule between Sanskrit verse & translations */
export const SmallDiamondRule = React.memo(function SmallDiamondRule() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center gap-2 w-24 mx-auto h-[10px]"
      style={{ color: 'var(--pb-ornament)' }}
    >
      <span className="h-[0.7px] flex-1 bg-current opacity-40" />
      <svg viewBox="0 0 10 10" fill="none" className="w-[7px] h-[7px] shrink-0">
        <path d="M5 1L8.5 5L5 9L1.5 5L5 1Z" stroke="currentColor" strokeWidth="0.95" />
      </svg>
      <span className="h-[0.7px] flex-1 bg-current opacity-40" />
    </div>
  );
});
