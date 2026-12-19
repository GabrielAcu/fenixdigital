import { motion } from 'framer-motion';

const rubros = [
  'Construcciones y Oficios',
  'Catálogos por WhatsApp',
  'Equipamiento Audiovisual',
  'Docentes y Aulas Interactivas',
  'Servicios y Turnos Online',
  'Tiendas y Comercios',
  'Emprendimientos Locales',
];

export default function RubrosMarquee() {
  const items = [...rubros, ...rubros];

  return (
    <div className="relative overflow-hidden border-y border-orange-500/30 bg-[#050818]/95 py-4 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.9)]">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#03050e] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#03050e] to-transparent" />

      <motion.div
        className="flex w-max items-center gap-6"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      >
        {items.map((rubro, idx) => (
          <div key={`${rubro}-${idx}`} className="flex items-center gap-6 whitespace-nowrap">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-100 sm:text-sm">
              {rubro}
            </span>
            <span
              className={
                idx % 2 === 0
                  ? 'h-2 w-2 rounded-full bg-[#ff6a1a] shadow-[0_0_12px_#ff5a1f]'
                  : 'h-2 w-2 rounded-full bg-[#00d4ff] shadow-[0_0_12px_#00d4ff]'
              }
              aria-hidden="true"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
