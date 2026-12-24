import HexIcon from '@/react-app/components/HexIcon';
import { photo } from '@/react-app/content/site';
import { BookOpen, Lightbulb, Sprout, FileText, Globe, Calendar, TrendingUp, Briefcase, MonitorSmartphone } from 'lucide-react';

const services = [
  { icon: BookOpen, title: 'Educação e Pesquisa', description: 'Capacitações, formação e produção de conhecimento aplicado às demandas regionais.' },
  { icon: TrendingUp, title: 'Empreendedorismo', description: 'Formação empreendedora e estímulo a negócios sustentáveis em Roraima.' },
  { icon: Lightbulb, title: 'Inovação', description: 'Conexão entre conhecimento científico, tecnologia e soluções para a sociedade.' },
  { icon: Briefcase, title: 'Assessoria Técnica', description: 'Apoio técnico e orientação para melhorar processos, projetos e gestão.' },
  { icon: Sprout, title: 'Assistência Técnica Rural', description: 'Assistência Técnica e Extensão Rural (ATER), com acompanhamento no campo e apoio aos produtores.' },
  { icon: FileText, title: 'Estudos Técnicos', description: 'Estudos e análises para subsidiar o planejamento e o desenvolvimento territorial.' },
  { icon: Calendar, title: 'Eventos', description: 'Congressos, seminários e encontros para disseminar conhecimentos e conectar pessoas.' },
  { icon: Globe, title: 'Internacionalização', description: 'Iniciativas de comércio exterior, integração fronteiriça e conexões com novos mercados.' },
  { icon: MonitorSmartphone, title: 'Inserção Digital', description: <>Formação em ferramentas digitais, <span className="whitespace-nowrap">e-commerce</span> e marketing digital para empreendedores.</> },
];

export default function Services() {
  return (
    <section id="areas" className="bg-mist py-20 lg:py-28">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="section-title">Áreas de atuação</h2>
          <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-slate">
            Atuação em Roraima, integrando tecnologia, conhecimento, empreendedorismo e desenvolvimento rural.
          </p>
          <img
            src={photo('ater-encontro-produtores')}
            alt="Quatro homens conversam sob uma tenda montada ao lado da plantação"
            width={512}
            height={382}
            loading="lazy"
            decoding="async"
            className="mt-10 hidden w-full rounded-xl lg:block"
          />
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {services.map(({ icon, title, description }) => (
            <li key={title} className="grid grid-cols-[3rem_1fr] gap-x-4 gap-y-1 py-4 sm:grid-cols-[3rem_15rem_1fr] sm:items-center sm:gap-x-6">
              <HexIcon icon={icon} className="row-span-2 text-primary-dark sm:row-span-1 [&_.hex-shape]:fill-white [&_.hex-shape]:stroke-primary-light" />
              <h3 className="text-lg font-semibold leading-snug text-primary-dark">{title}</h3>
              <p className="col-start-2 leading-relaxed text-slate sm:col-start-3">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
