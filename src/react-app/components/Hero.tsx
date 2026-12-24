import { photo } from '@/react-app/content/site';

export default function Hero() {
  return (
    <section className="on-blue overflow-hidden bg-primary-dark text-white">
      <div className="shell grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:py-20">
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
        </div>

        <div className="grid grid-cols-[1.25fr_1fr] gap-3 sm:gap-4">
          <div className="flex flex-col gap-3 sm:gap-4">
            <img
              src={photo('ater-visita-tecnica')}
              alt="Dois técnicos conversam com um produtor rural diante de uma lavoura em Roraima"
              width={512}
              height={285}
              fetchPriority="high"
              className="settle aspect-[4/3] w-full rounded-xl object-cover"
            />
            <img
              src={photo('capacitacao-atividade-pratica')}
              alt="Estudantes trabalham juntos em um notebook durante uma capacitação"
              width={469}
              height={324}
              className="settle settle-3 aspect-[4/3] w-full rounded-xl object-cover"
            />
          </div>
          <img
            src={photo('ater-producao-rural')}
            alt="Duas pessoas em um bananal, ao lado de um grande cacho de bananas verdes"
            width={494}
            height={640}
            className="settle settle-2 h-full w-full rounded-xl object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
