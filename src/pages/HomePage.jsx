import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Layers, ShieldCheck, Clock, MessageCircle } from 'lucide-react';
import { projects } from '../data/projects';
import { plans, plansConfig } from '../data/plans';
import { siteConfig } from '../config/site';
import HeroSection from '../sections/HeroSection';
import RubrosMarquee from '../components/RubrosMarquee';
import EduHighlightSection from '../sections/EduHighlightSection';
import SectionHeading from '../components/SectionHeading';
import ProjectsCarousel from '../components/ProjectsCarousel';
import PlansCarousel from '../components/PlansCarousel';
import ProjectModal from '../components/ProjectModal';
import WhatsAppButton from '../components/WhatsAppButton';
import { Reveal } from '../components/MotionReveal';

export default function HomePage({ onTriggerSurprise, festiveMode }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const featuredProjects = projects.filter((p) => p.featuredHome);

  useEffect(() => {
    document.title = 'Fénix Digital | Páginas Web para Negocios que Necesitan Vender';
  }, []);

  return (
    <main className="bg-[#03050e]">
      {/* 1. Hero con Fénix gigante de fondo, piso 3D y celular interactivo */}
      <HeroSection onTriggerSurprise={onTriggerSurprise} festiveMode={festiveMode} />

      {/* 1B. Cinta animada de rubros con puntos fuego/cian */}
      <RubrosMarquee />

      {/* 2. Franja de confianza y garantía en tarjetas 3D */}
      <section className="bg-crimson-mesh relative py-10">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="fenix-card-3d flex items-center gap-4 rounded-2xl p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#ff8a1f]/45 bg-[#ff5a1f]/15 shadow-[0_0_22px_rgba(255,90,31,0.35)]">
              <Clock className="h-6 w-6 text-[#ff8a1f]" />
            </span>
            <div>
              <p className="text-sm font-extrabold text-white">Entrega ágil (5 a 10 días)</p>
              <p className="text-xs text-slate-300">Fechas claras desde el primer día.</p>
            </div>
          </div>
          <div className="fenix-card-3d flex items-center gap-4 rounded-2xl p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#00d4ff]/45 bg-[#00d4ff]/15 shadow-[0_0_22px_rgba(0,212,255,0.35)]">
              <ShieldCheck className="h-6 w-6 text-[#00d4ff]" />
            </span>
            <div>
              <p className="text-sm font-extrabold text-white">Pago en 2 etapas</p>
              <p className="text-xs text-slate-300">50% al aprobar diseño · 50% al publicar.</p>
            </div>
          </div>
          <div className="fenix-card-3d flex items-center gap-4 rounded-2xl p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#facc15]/45 bg-[#facc15]/15 shadow-[0_0_22px_rgba(250,204,21,0.35)]">
              <MessageCircle className="h-6 w-6 text-[#facc15]" />
            </span>
            <div>
              <p className="text-sm font-extrabold text-white">Trato directo con Gabriel</p>
              <p className="text-xs text-slate-300">Sin intermediarios en tu proyecto.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="fenix-divider" aria-hidden="true" />

      {/* 3. Carrusel vitrina de Proyectos 100% funcionales */}
      <section className="relative overflow-hidden bg-[#03050e] py-18">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-[#ff5a1f]/18 blur-[110px]" />
          <div className="absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-[#00d4ff]/18 blur-[110px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow="Proyectos en vivo"
              title="Trabajos reales que podés probar ahora mismo"
              subtitle="Deslizá o usá las flechas para recorrerlos. Tocá la imagen para probar la web interactiva sin salir de acá."
            />
            <Link
              to="/proyectos"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#00d4ff]/45 bg-[#00d4ff]/12 px-4 py-2.5 text-sm font-bold text-[#00d4ff] shadow-[0_0_20px_-6px_rgba(0,212,255,0.5)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-[#00d4ff]/20"
            >
              <span>Ver portafolio completo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="mt-8">
            <ProjectsCarousel projects={featuredProjects} onSelect={setSelectedProject} />
          </Reveal>
        </div>
      </section>

      <div className="fenix-divider" aria-hidden="true" />

      {/* 4. Carrusel deslizable de los 4 Planes con precios de referencia */}
      <section className="bg-crimson-mesh relative py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow="Planes con precios claros"
              title="4 niveles según lo que necesita tu negocio hoy"
              subtitle={plansConfig.guarantee}
            />
            <Link
              to="/planes"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#ff5a1f] via-[#f59e0b] to-[#facc15] px-5 py-2.5 text-sm font-extrabold text-[#040816] shadow-[0_8px_24px_-4px_rgba(255,90,31,0.55),0_3px_0_#b45309] transition-all hover:-translate-y-0.5 hover:brightness-110"
            >
              <Sparkles className="h-4 w-4" />
              <span>Ver planes y recomendador</span>
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="mt-8">
            <PlansCarousel plans={plans} />
          </Reveal>
        </div>
      </section>

      <div className="fenix-divider" aria-hidden="true" />

      {/* 5. Apartado educativo destacado */}
      <Reveal>
        <EduHighlightSection />
      </Reveal>

      <div className="fenix-divider" aria-hidden="true" />

      {/* 6. Cierre cinematográfico con el Fénix gigante encendido de fondo */}
      <Reveal>
        <section className="relative overflow-hidden bg-[#03050e] py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-[380px] w-[380px] sm:h-[460px] sm:w-[460px]">
              <img
                src={siteConfig.logoUrl}
                alt=""
                className="fenix-bg-emblem h-full w-full object-contain opacity-30 mix-blend-screen"
              />
            </div>
          </div>

          <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
            <div>
              <h2 className="text-2xl font-extrabold text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)] sm:text-3xl">
                ¿Listo para hacer renacer tu negocio en digital?
              </h2>
              <p className="mt-1.5 text-sm text-slate-300 sm:text-base">
                Hablamos directo por WhatsApp y armamos una propuesta inicial sin compromiso.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                message={siteConfig.whatsappMessages.ctaFinal}
                source="home_bottom_cta"
              >
                Hablar por WhatsApp
              </WhatsAppButton>
              <Link
                to="/contacto"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#00d4ff]/40 bg-[#0a122e]/85 px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(0,0,0,0.9)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#ff8a1f]/70"
              >
                <Layers className="h-4 w-4 text-[#00d4ff]" />
                <span>Sobre mí y FAQs</span>
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </main>
  );
}
