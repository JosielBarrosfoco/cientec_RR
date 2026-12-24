import { Globe, MonitorSmartphone, Sprout, Truck } from 'lucide-react';
import HexIcon from '@/react-app/components/HexIcon';
import { boaVista, bonfim, municipalBorders, pacaraima, stateOutline } from '@/react-app/content/roraimaMap';

const fronts = [
  { icon: MonitorSmartphone, text: 'Inserção digital' },
  { icon: Globe, text: 'Internacionalização de empresas roraimenses' },
  { icon: Truck, text: 'Formação em logística e integração fronteiriça' },
  { icon: Sprout, text: 'Ampliação das ações de Assistência Técnica e Extensão Rural (ATER)' },
];

const routes = [
  `M${boaVista.x} ${boaVista.y}C322 150 326 104 ${pacaraima.x} ${pacaraima.y}S276 24 268 -2`,
  `M${boaVista.x} ${boaVista.y}C358 196 380 166 ${bonfim.x} ${bonfim.y}S452 138 484 134`,
  `M${boaVista.x} ${boaVista.y}C318 262 352 330 338 400S366 500 352 586`,
];

export default function Future() {
  return (
    <section id="futuro" className="overflow-clip bg-complement">
      <div className="shell grid items-center gap-12 py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-20">
        <div>
          <h2 className="section-title text-ink">Olhando para o futuro</h2>
          <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-ink">
            Roraima faz fronteira com a Venezuela e a Guiana. Estas são as frentes estratégicas previstas:
          </p>
          <ul className="mt-8 space-y-5">
            {fronts.map((front) => (
              <li key={front.text} className="flex items-center gap-4">
                <HexIcon icon={front.icon} className="text-white [&_.hex-shape]:fill-primary-dark" />
                <span className="max-w-[24rem] text-lg font-semibold leading-snug text-ink">{front.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <figure className="map-stage mx-auto w-full max-w-[34rem]">
          <svg
            viewBox="-6 -40 580 660"
            className="h-auto w-full"
            role="img"
            aria-label="Mapa de Roraima com a sede em Boa Vista e rotas em direção à Venezuela, à Guiana e ao Amazonas"
          >
            <defs>
              <clipPath id="roraima">
                <path d={stateOutline} />
              </clipPath>
            </defs>
            <g fill="none" stroke="#0C2B40" strokeWidth="5" strokeLinecap="round">
              {routes.map((route) => (
                <path key={route} className="draw-scroll" pathLength={1} d={route} />
              ))}
            </g>
            <path d={stateOutline} fill="#004B82" />
            <path d={municipalBorders} fill="none" stroke="#4DB3FF" strokeOpacity="0.5" strokeWidth="1.25" strokeLinejoin="round" />
            <g fill="none" stroke="#FFC744" strokeWidth="5" strokeLinecap="round" clipPath="url(#roraima)">
              {routes.map((route) => (
                <path key={route} className="draw-scroll" pathLength={1} d={route} />
              ))}
            </g>
            <path
              d="M0 -20 17.3 -10V10L0 20-17.3 10V-10Z"
              transform={`translate(${boaVista.x} ${boaVista.y})`}
              fill="#FFFFFF"
              stroke="#FFC744"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <g className="font-sans" fontSize="22" fontWeight="600">
              <text x={boaVista.x - 32} y={boaVista.y + 8} textAnchor="end" fill="#FFFFFF">Boa Vista</text>
              <g fill="#0C2B40">
                <text x="268" y="-16" textAnchor="middle">Venezuela</text>
                <text x="494" y="141">Guiana</text>
                <text x="352" y="612" textAnchor="middle">Amazonas</text>
              </g>
            </g>
          </svg>
        </figure>
      </div>
    </section>
  );
}
