import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackWhatsAppClick } from '../utils/analytics';

const variants = {
  primary:
    'bg-gradient-to-r from-[#ff5a1f] via-[#f59e0b] to-[#facc15] hover:brightness-110 text-[#040816] font-extrabold shadow-[0_10px_28px_-6px_rgba(255,90,31,0.55),0_3px_0_#b45309] hover:-translate-y-0.5',
  gradient:
    'bg-gradient-to-r from-[#00d4ff] to-[#2ee8b7] hover:brightness-110 text-[#040816] font-extrabold shadow-[0_10px_28px_-6px_rgba(0,212,255,0.45)] hover:-translate-y-0.5',
  outline:
    'border border-cyan-400/35 bg-[#0a122e]/80 hover:border-[#ff8a1f]/75 hover:bg-[#131d47] text-white font-semibold shadow-[0_12px_28px_-12px_rgba(0,0,0,0.85)] backdrop-blur-md hover:-translate-y-0.5',
  edu:
    'bg-gradient-to-r from-[#ff5a1f] to-[#facc15] hover:brightness-110 text-[#040816] font-extrabold shadow-[0_10px_24px_-6px_rgba(255,90,31,0.45)] hover:-translate-y-0.5',
};

export default function WhatsAppButton({
  message,
  source = 'general',
  detail = '',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  showIcon = true,
}) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm gap-2',
    md: 'px-5 py-3 text-sm sm:text-base gap-2.5',
    lg: 'px-7 py-3.5 text-base gap-2.5',
  }[size];

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(source, detail)}
      className={`inline-flex items-center justify-center rounded-xl transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2ee8b7] ${variants[variant]} ${sizeClasses} ${className}`}
    >
      {showIcon && <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />}
      <span>{children}</span>
    </a>
  );
}
