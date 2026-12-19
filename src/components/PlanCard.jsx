import { Check, Info } from 'lucide-react';
import { siteConfig } from '../config/site';
import { plansConfig } from '../data/plans';
import WhatsAppButton from './WhatsAppButton';

export default function PlanCard({ plan }) {
  return (
    <div
      className={`fenix-card-3d group relative flex h-full flex-col overflow-hidden rounded-2xl ${
        plan.highlighted
          ? '!border-[#ff8a1f]/75 !shadow-[0_28px_65px_-16px_rgba(0,0,0,0.9),0_0_32px_-8px_rgba(255,90,31,0.45)]'
          : ''
      }`}
    >
      {plan.image && (
        <div className="relative h-40 w-full overflow-hidden bg-[#04091e]">
          <img
            src={plan.image}
            alt={`Plan ${plan.name}`}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1a4d] via-[#0b1a4d]/30 to-transparent" />
          <span
            className={`absolute right-3 top-3 rounded-full border px-3 py-0.5 text-xs font-bold backdrop-blur-md ${
              plan.highlighted
                ? 'border-[#dbeafe]/70 bg-[#facc15] text-[#0b1a4d]'
                : 'border-[#60a5fa]/35 bg-[#050c26]/85 text-[#2ee8b7]'
            }`}
          >
            {plan.badge}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 pt-4">
        <h3 className="text-xl font-extrabold text-[#ffffff]">Plan {plan.name}</h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#bfdbfe]">{plan.subtitle}</p>

        <div className="mt-5 rounded-xl border border-[#60a5fa]/15 bg-[#04091e]/90 px-4 py-3">
          {plansConfig.showPrices ? (
            <>
              <p className="text-2xl font-extrabold text-[#2ee8b7]">{plan.priceLabel}</p>
              <p className="text-xs text-[#93c5fd]">{plan.priceNote}</p>
            </>
          ) : (
            <>
              <p className="text-sm font-bold text-[#ffffff]">Presupuesto a medida del plan</p>
              <p className="text-xs text-[#93c5fd]">{plan.priceNote} por WhatsApp</p>
            </>
          )}
        </div>

        <ul className="mt-5 flex-1 space-y-2.5 text-sm text-[#eff6ff]">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2ee8b7]" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {plan.note && (
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-[#2ee8b7]/25 bg-[#2ee8b7]/10 p-3 text-xs leading-relaxed text-[#dbeafe]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2ee8b7]" />
            <span>{plan.note}</span>
          </p>
        )}

        <div className="mt-5 border-t border-[#60a5fa]/15 pt-4">
          <p className="mb-4 text-xs font-medium text-[#93c5fd]">
            <span className="font-semibold text-[#ffffff]">Objetivo:</span> {plan.objective}
          </p>

          <WhatsAppButton
            message={siteConfig.whatsappMessages.plan(plan.name)}
            source="plan_card"
            detail={plan.name}
            variant={plan.highlighted ? 'primary' : 'outline'}
            className="w-full"
          >
            {plan.id === 'a-medida' ? 'Contanos tu proyecto' : `Consultar Plan ${plan.name}`}
          </WhatsAppButton>
        </div>
      </div>
    </div>
  );
}
