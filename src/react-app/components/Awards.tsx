import { ArrowUpRight } from 'lucide-react';
import { HEX_PATH } from '@/react-app/components/HexIcon';
import { news } from '@/react-app/content/site';

/** Os oito projetos da etapa piloto de 2026, por estado, segundo o MDIC. */
const selected = [
  { uf: 'AM', x: 0, y: 0 },
  { uf: 'BA', x: 108, y: 0 },
  { uf: 'DF', x: 216, y: 0 },
  { uf: 'GO', x: 54, y: 93.5 },
  { uf: 'PA', x: 0, y: 187 },
  { uf: 'RO', x: 108, y: 187 },
  { uf: 'SE', x: 216, y: 187 },
  { uf: 'RR', x: 162, y: 93.5 },
];

export default function Awards() {
  return (
    <section id="premiacoes" className="on-blue bg-primary-dark py-20 text-white lg:py-24">
      <div className="shell">
        <h2 className="section-title text-white">Premiações e notícias</h2>

        <div className="mt-10 grid items-center gap-10 lg:mt-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <svg
            viewBox="-4 -4 324 311"
            className="mx-auto h-auto w-full max-w-[24rem] lg:mx-0"
            role="img"
            aria-label="Os oito projetos selecionados: Amazonas, Bahia, Distrito Federal, Goiás, Pará, Rondônia, Sergipe e, em destaque, Roraima"
          >
            {selected.map(({ uf, x, y }) => {
              const isRoraima = uf === 'RR';
              return (
                <g key={uf} transform={`translate(${x} ${y})`}>
                  <g className={isRoraima ? 'award-hex' : undefined}>
                    <path
                      d={HEX_PATH}
                      fill={isRoraima ? '#FFC744' : 'none'}
                      stroke={isRoraima ? '#FFC744' : '#4DB3FF'}
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                    <text
                      x="50"
                      y={isRoraima ? 70 : 66}
                      textAnchor="middle"
                      className="font-display"
                      fontSize={isRoraima ? 36 : 24}
                      fontWeight="600"
                      fill={isRoraima ? '#0C2B40' : '#D5E8F7'}
                    >
                      {uf}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>

          <div>
            <h3 className="font-display text-2xl font-semibold leading-snug lg:text-[2rem] lg:leading-[1.25]">
              Comercial 360 é premiado no E-commerce.BR 2026
            </h3>
            <p className="mt-5 max-w-[40rem] text-lg leading-relaxed text-sky">
              O projeto Comercial 360 – Inteligência Digital, do CIENTEC-RR, é um dos oito selecionados para a etapa
              piloto do programa da ABDI e do MDIC, e o único de Roraima. A premiação foi em 8 de dezembro de 2026, em
              Brasília.
            </p>
            <p className="mt-4 max-w-[40rem] text-lg leading-relaxed text-sky">
              A meta desta etapa é atender gratuitamente{' '}
              <strong className="font-semibold text-complement">80 pequenos negócios</strong>, com inteligência
              artificial e orientação para vender mais pela internet. Os atendimentos estão previstos para 2027.
            </p>
          </div>
        </div>

        <h3 className="mt-14 font-display text-xl font-semibold lg:mt-16">Leia nas notícias</h3>
        <ul className="mt-6 grid gap-x-8 gap-y-12 md:grid-cols-3">
          {news.map((item) => (
            <li key={item.href}>
              <a href={item.href} target="_blank" rel="noopener noreferrer" className="group block">
                <span className="block overflow-hidden rounded-xl">
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    loading="lazy"
                    decoding="async"
                    className="news-photo aspect-[3/2] w-full object-cover object-[50%_35%]"
                  />
                </span>
                <span className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 text-[0.9375rem] text-sky">
                  <span className="font-semibold text-complement">{item.source}</span>
                  <time dateTime={item.date}>{item.dateLabel}</time>
                </span>
                <span className="mt-2 block text-lg font-semibold leading-snug underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-white">
                  {item.title}
                  <ArrowUpRight size={18} className="ml-1 inline-block align-text-bottom text-complement" aria-hidden="true" />
                  <span className="sr-only"> (abre em nova aba)</span>
                </span>
              </a>
              <p className="mt-2 text-sm text-sky">
                {item.credit}
                {item.license && (
                  <>
                    {', '}
                    <a href={item.license.href} target="_blank" rel="noopener noreferrer license" className="underline underline-offset-2">
                      {item.license.label}
                    </a>
                  </>
                )}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
