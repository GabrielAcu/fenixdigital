import { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap } from 'lucide-react';
import { siteConfig } from '../config/site';
import WhatsAppButton from './WhatsAppButton';

const navLinks = [
  { label: 'Inicio', to: '/', end: true },
  { label: 'Proyectos', to: '/proyectos' },
  { label: 'Planes', to: '/planes' },
  { label: 'Contacto', to: '/contacto' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isEduPage = location.pathname === '/educativo';

  return (
    <header className="sticky top-0 z-50 border-b border-orange-500/25 bg-[#03050e]/85 shadow-[0_14px_40px_-10px_rgba(0,0,0,0.95)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span
            aria-hidden="true"
            className="h-8 w-1.5 rounded-full bg-gradient-to-b from-[#facc15] via-[#ff5a1f] to-[#00d4ff] shadow-[0_0_16px_rgba(255,90,31,0.85)] transition-transform duration-300 group-hover:scale-y-110"
          />
          <div className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-white">
              Fénix <span className="text-[#00d4ff] drop-shadow-[0_0_10px_rgba(0,212,255,0.55)]">Digital</span>
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#ff8a1f]">
              {siteConfig.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${isActive
                  ? 'bg-blue-500/20 text-white border border-blue-400/35'
                  : 'text-blue-100/80 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <NavLink
            to="/educativo"
            className={({ isActive }) =>
              `ml-1 inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${isActive
                ? 'border border-[#2ee8b7]/50 bg-[#2ee8b7]/15 text-[#2ee8b7]'
                : 'text-[#2ee8b7] hover:bg-[#2ee8b7]/10'
              }`
            }
          >
            <GraduationCap className="h-4 w-4" />
            Educativo
          </NavLink>
        </nav>

        <div className="hidden md:block">
          <WhatsAppButton
            message={
              isEduPage
                ? siteConfig.whatsappMessages.educational
                : siteConfig.whatsappMessages.hero
            }
            source="navbar"
            size="sm"
            showIcon={false}
          >
            Hablemos
          </WhatsAppButton>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          className="inline-flex items-center justify-center rounded-xl border border-blue-400/25 bg-[#0b1a4d] p-2 text-white hover:bg-[#122870] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="border-t border-blue-400/20 bg-[#060f30] px-4 py-5 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Navegación móvil">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2.5 text-base font-medium ${isActive
                    ? 'bg-blue-500/20 text-[#2ee8b7]'
                    : 'text-blue-100 hover:bg-white/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/educativo"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2ee8b7]/12 px-3.5 py-2.5 text-base font-semibold text-[#2ee8b7]"
            >
              <GraduationCap className="h-4 w-4" />
              Proyectos Educativos
            </NavLink>
            <div className="pt-3">
              <WhatsAppButton
                message={siteConfig.whatsappMessages.hero}
                source="navbar_mobile"
                className="w-full"
              >
                Quiero mi página web
              </WhatsAppButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
