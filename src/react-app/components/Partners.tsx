import { partners } from '@/react-app/content/site';

export default function Partners() {
  return (
    <section id="parceiros" className="bg-white py-16 lg:py-20">
      <div className="shell">
        <h2 className="max-w-[40rem] font-display text-2xl font-semibold leading-snug tracking-tight text-primary-dark lg:text-[2rem] lg:leading-[1.25]">
          Parceiros e instituições que reconhecem o nosso trabalho
        </h2>
        <ul className="mt-10 flex flex-col items-start gap-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-16 lg:mt-12 lg:justify-between">
          {partners.map((partner) => (
            <li key={partner.name}>
              <img
                src={partner.image}
                alt={partner.name}
                width={partner.width}
                height={partner.height}
                loading="lazy"
                decoding="async"
                className="h-auto max-w-full"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
