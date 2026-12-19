import { workSteps } from '../data/services';
import SectionHeading from '../components/SectionHeading';

export default function ProcessSection() {
  return (
    <section id="proceso" className="bg-crimson-mesh scroll-mt-20 border-t border-orange-500/20 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Cómo trabajamos"
          title="Un proceso simple, claro y acompañado de principio a fin"
          subtitle="No hace falta saber de tecnología ni tener todo resuelto el primer día. Avanzamos paso a paso para que veas tu proyecto cobrar vida."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {workSteps.map((step) => (
            <div
              key={step.number}
              className="fenix-card-3d rounded-2xl p-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#ff8a1f]/45 bg-[#ff5a1f]/15 text-sm font-extrabold text-[#ff8a1f] shadow-[0_0_18px_rgba(255,90,31,0.35)]">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#ffffff]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
