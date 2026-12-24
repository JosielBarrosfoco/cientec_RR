import { directors, photo } from '@/react-app/content/site';

export default function Team() {
  return (
    <section id="diretoria" className="bg-mist py-20 lg:py-28">
      <div className="shell">
        <h2 className="section-title">Nossa diretoria</h2>
        <p className="mt-6 max-w-[40rem] text-lg leading-relaxed text-slate">
          Conheça os líderes comprometidos em transformar nossa missão em realidade.
        </p>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {directors.map((director) => (
            <li key={director.name} className="grid grid-cols-[7rem_1fr] items-start gap-x-5 lg:block">
              <img
                src={photo(director.image)}
                alt={`Retrato de ${director.name}`}
                width={director.width}
                height={director.height}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full rounded-xl object-cover object-top"
              />
              <div className="lg:mt-4">
                <h3 className="text-lg font-semibold leading-snug text-primary-dark">{director.name}</h3>
                <p className="mt-1 text-[0.9375rem] font-medium leading-snug text-primary">{director.role}</p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate">{director.bio}</p>
                {director.linkedin && (
                  <a
                    href={director.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`LinkedIn de ${director.name}`}
                    className="link mt-1 inline-block py-2 text-[0.9375rem]"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
