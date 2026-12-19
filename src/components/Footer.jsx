import { Link } from 'react-router-dom';
import { Mail, Github, Linkedin, MessageCircle, MapPin, Instagram, Facebook } from 'lucide-react';
import { siteConfig } from '../config/site';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackWhatsAppClick } from '../utils/analytics';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-orange-500/20 bg-[#030612]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="fenix-logo-ring">
                <img
                  src={siteConfig.logoUrl}
                  alt="Logo de Fénix Digital"
                  className="h-11 w-11 rounded-full object-cover"
                />
              </span>
              <div>
                <p className="font-extrabold text-white">
                  Fénix <span className="text-[#00d4ff]">Digital</span>
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#ff8a1f]">
                  {siteConfig.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-blue-100/75">
              Hacemos renacer tu negocio en digital: páginas web que venden, catálogos con WhatsApp,
              sistemas a medida y automatización con IA. Trato directo con Gabriel.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-blue-200/80">
              <MapPin className="h-3.5 w-3.5 text-[#2ee8b7]" />
              {siteConfig.location}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Secciones</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100/75">
              <li>
                <Link to="/" className="transition-colors hover:text-[#2ee8b7]">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/proyectos" className="transition-colors hover:text-[#2ee8b7]">
                  Proyectos reales
                </Link>
              </li>
              <li>
                <Link to="/planes" className="transition-colors hover:text-[#2ee8b7]">
                  Planes y precios
                </Link>
              </li>
              <li>
                <Link to="/educativo" className="text-[#2ee8b7] transition-colors hover:text-white">
                  Proyectos educativos interactivos
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="transition-colors hover:text-[#2ee8b7]">
                  Sobre mí, FAQs y Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contacto directo
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-blue-100">
              <li>
                <a
                  href={buildWhatsAppUrl(siteConfig.whatsappMessages.ctaFinal)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('footer')}
                  className="inline-flex items-center gap-2 text-[#2ee8b7] transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp: {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 text-blue-100/85 transition-colors hover:text-[#facc15]"
                >
                  <Mail className="h-4 w-4 text-[#facc15]" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3 pt-2">
                <a
                  href={siteConfig.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram de Fénix Digital (@somosfenixdigital)"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-orange-500/30 bg-[#0a122e] text-blue-100 transition-all hover:-translate-y-0.5 hover:border-[#ff8a1f] hover:text-[#ff8a1f] hover:shadow-[0_0_16px_rgba(255,90,31,0.4)]"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.contact.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook de Fénix Digital"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/30 bg-[#0a122e] text-blue-100 transition-all hover:-translate-y-0.5 hover:border-[#00d4ff] hover:text-[#00d4ff] hover:shadow-[0_0_16px_rgba(0,212,255,0.4)]"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub de Gabriel Acuña"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-blue-400/25 bg-[#0a122e] text-blue-100 transition-all hover:-translate-y-0.5 hover:border-[#00d4ff] hover:text-[#00d4ff]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn de Gabriel Acuña"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-blue-400/25 bg-[#0a122e] text-blue-100 transition-all hover:-translate-y-0.5 hover:border-[#00d4ff] hover:text-[#00d4ff]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-blue-400/15 pt-6 text-xs text-blue-200/60 sm:flex-row">
          <p>© {year} {siteConfig.brandName} · Gabriel Acuña. Todos los derechos reservados.</p>
          <p>Hecho en Argentina · Webs rápidas, seguras y orientadas a clientes.</p>
        </div>
      </div>
    </footer>
  );
}
