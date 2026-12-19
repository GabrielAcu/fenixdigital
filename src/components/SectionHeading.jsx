export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-[#ff8a1f]/45 bg-gradient-to-r from-[#ff5a1f]/18 to-[#00d4ff]/15 px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-[#ff9f43] shadow-[0_0_20px_-4px_rgba(255,90,31,0.5)]">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white drop-shadow-[0_6px_22px_rgba(0,0,0,0.85)] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-blue-100/80 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
