import { photo } from '@/react-app/content/site';

const values = [
  'Inovação e excelência',
  'Sustentabilidade',
  'Ética e transparência',
  'Inclusão, empreendedorismo e desenvolvimento regional',
  'Colaboração',
];

export default function About() {
  return (
    <section id="sobre" className="bg-white py-20 lg:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div>
          <h2 className="section-title">Sobre o CIENTEC-RR</h2>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-slate">
            Fundado em 2024, o Centro de Inovação, Empreendedorismo e Tecnologia de Roraima <span className="whitespace-nowrap">(CIENTEC-RR)</span> conecta
            produtores rurais, empreendedores e comunidades a conhecimento científico, capacitações e soluções de gestão.
          </p>
          <img
            src={photo('evento-interacao-2026')}
            alt="Equipe sentada junto a uma mesa com amostras de minerais identificadas"
            width={768}
            height={576}
            loading="lazy"
            decoding="async"
            className="mt-10 aspect-[4/3] w-full rounded-xl object-cover"
          />
        </div>

        <div>
          <h3 className="font-semibold text-accent">Missão</h3>
          <p className="mt-2 font-display text-2xl font-semibold leading-snug text-primary-dark lg:text-[2rem] lg:leading-[1.25]">
            Tornar o conhecimento acessível e útil para todos, promovendo o desenvolvimento sustentável de Roraima.
          </p>

          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="font-semibold text-accent">Visão</h3>
              <p className="mt-2 leading-relaxed text-slate">
                Ser reconhecido até 2030 como um centro de excelência em inovação, educação e empreendedorismo em Roraima
                e no Brasil, com impacto internacional, fomentando novos negócios, modelos sustentáveis e a troca de
                conhecimento.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-accent">Valores</h3>
              <ul className="mt-2 space-y-2 leading-relaxed text-slate">
                {values.map((value) => (
                  <li key={value} className="flex gap-3">
                    <span className="hex mt-1.5 h-3.5 shrink-0 bg-complement" aria-hidden="true" />
                    {value}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
