import { BookOpen, Briefcase, Handshake, Sprout } from 'lucide-react';
import HexIcon, { HEX_PATH } from '@/react-app/components/HexIcon';

const ways = [
  { icon: Handshake, title: 'Parcerias Institucionais', description: 'Conecte sua organização a iniciativas de inovação, educação e desenvolvimento regional.', cta: 'Conversar sobre parceria', href: '#contato' },
  { icon: Briefcase, title: 'Assessoria e Projetos', description: 'Conheça as possibilidades de assessoria técnica, estudos e desenvolvimento de projetos.', cta: 'Conhecer as áreas', href: '#areas' },
  { icon: BookOpen, title: 'Capacitações e Eventos', description: 'Acompanhe as experiências em formação empreendedora, tecnologia e troca de conhecimentos.', cta: 'Ver registros', href: '#resultados' },
  { icon: Sprout, title: 'Assistência Técnica Rural', description: 'Entre em contato sobre ações de Assistência Técnica e Extensão Rural (ATER).', cta: 'Falar com a equipe', href: '#contato' },
];

export default function Participate() {
  return (
    <section id="participar" className="on-blue relative overflow-hidden bg-primary-dark py-20 text-white lg:py-28">
      <svg viewBox="0 0 310 270" className="pointer-events-none absolute -bottom-20 -left-16 hidden w-[34rem] lg:block" aria-hidden="true">
        <g fill="none" stroke="#4DB3FF" strokeOpacity="0.45" strokeWidth="1.5">
          <path d={HEX_PATH} transform="translate(52 0)" />
          <path d={HEX_PATH} transform="translate(0 90)" />
          <path d={HEX_PATH} transform="translate(104 90)" />
          <path d={HEX_PATH} transform="translate(208 90)" />
        </g>
      </svg>
      <div className="shell relative grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <div>
          <h2 className="section-title text-white">Como participar</h2>
          <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-sky">
            Saiba como se conectar às frentes de atuação do CIENTEC-RR.
          </p>
        </div>

        <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {ways.map((way) => (
            <li key={way.title}>
              <HexIcon icon={way.icon} className="mb-4 text-ink [&_.hex-shape]:fill-complement" />
              <h3 className="font-display text-xl font-semibold leading-snug">{way.title}</h3>
              <p className="mt-2 leading-relaxed text-sky">{way.description}</p>
              <a
                href={way.href}
                className="mt-1 inline-block py-2 font-semibold text-complement underline decoration-complement/50 underline-offset-4 transition-colors hover:decoration-complement"
              >
                {way.cta}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
