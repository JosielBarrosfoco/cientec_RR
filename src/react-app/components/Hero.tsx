import { Award } from 'lucide-react';
import { photo } from '@/react-app/content/site';

/**
 * Três fotos na mesma disposição dos três hexágonos do logotipo.
 * A moldura tem 560 x 578; cada hexágono, 273 x 315, com 14 de intervalo.
 */
const photos = [
  {
    name: 'ater-visita-tecnica',
    alt: 'Dois técnicos conversam com um produtor rural diante de uma lavoura em Roraima',
    width: 512,
    height: 281,
    className: 'left-[25.6%] top-0 object-[50%_50%]',
  },
  {
    name: 'capacitacao-atividade-pratica',
    alt: 'Estudantes trabalham juntos em um notebook durante uma capacitação',
    width: 469,
    height: 324,
    className: 'settle-2 bottom-0 left-0 object-[58%_50%]',
  },
  {
    name: 'ater-producao-rural',
    alt: 'Duas pessoas em um bananal, ao lado de um grande cacho de bananas verdes',
    width: 494,
    height: 640,
    className: 'settle-3 bottom-0 right-0 object-[60%_18%]',
  },
];

const nodes = [
  [280, 321],
  [137, 239],
  [423, 239],
  [280, 486],
];

export default function Hero() {
  return (
    <section className="on-blue overflow-hidden bg-primary-dark text-white">
      <div className="shell grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:py-16">
        <div>
          <h1 className="font-display text-[clamp(1.6rem,8vw,2.75rem)] font-semibold leading-[1.1] tracking-tight lg:text-[clamp(2.75rem,4.1vw,3.6rem)]">
            Inovação, empreendedorismo e tecnologia em Roraima
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-sky lg:text-xl lg:leading-relaxed">
            Desde 2024, o CIENTEC-RR conecta inovação, educação, empreendedorismo e assistência técnica rural para
            ampliar oportunidades e fortalecer o desenvolvimento sustentável de Roraima.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#participar" className="btn bg-complement text-ink hover:bg-complement-light">
              Como participar
            </a>
            <a href="#areas" className="btn border border-white/60 text-white hover:bg-white/10">
              Conhecer as áreas de atuação
            </a>
          </div>
          <a
            href="#premiacoes"
            className="mt-6 inline-flex items-center gap-3 py-2 font-medium underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
          >
            <Award size={24} className="shrink-0 text-complement" aria-hidden="true" />
            <span>
              Projeto Comercial 360 premiado no <span className="whitespace-nowrap">E-commerce.BR</span> 2026
            </span>
          </a>
        </div>

        <div className="relative mx-auto aspect-[560/578] w-full max-w-[35rem]">
          <svg viewBox="0 0 560 578" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            {/* Células vazias da colmeia. No computador, a da esquerda cruzaria o título. */}
            <g fill="none" stroke="#4DB3FF" strokeOpacity="0.55" strokeWidth="2">
              <path className="lg:hidden" d="M-7 1.5 129.5 80V237L-7 315.5-143.5 237V80Z" />
              <path d="M567 1.5 703.5 80V237L567 315.5 430.5 237V80Z" />
            </g>
          </svg>
          {photos.map((item, index) => (
            <img
              key={item.name}
              src={photo(item.name)}
              alt={item.alt}
              width={item.width}
              height={item.height}
              fetchPriority={index === 0 ? 'high' : undefined}
              className={`hex settle absolute w-[48.75%] object-cover ${item.className}`}
            />
          ))}
          {/* A "molécula" do logotipo percorre o encontro das três fotos */}
          <svg viewBox="0 0 560 578" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <g fill="none" stroke="#FFC744" strokeWidth="5" strokeLinecap="round">
              {nodes.slice(1).map(([x, y]) => (
                <path key={`${x}-${y}`} className="draw-load" pathLength={1} d={`M280 321 ${x} ${y}`} />
              ))}
            </g>
            {nodes.map(([x, y], index) => (
              <circle key={`${x}-${y}`} className={index === 0 ? undefined : 'node-load'} cx={x} cy={y} r={index === 0 ? 17 : 12} fill="#FFC744" />
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
