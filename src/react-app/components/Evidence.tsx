import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { X } from 'lucide-react';
import { categories, photo, records } from '@/react-app/content/site';
import type { Category, PortfolioRecord } from '@/react-app/content/site';

const INITIAL_COUNT = 6;

export default function Evidence() {
  const [category, setCategory] = useState<Category>('Todos');
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<PortfolioRecord | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const isVisible = (record: PortfolioRecord, index: number) =>
    category === 'Todos' ? showAll || index < INITIAL_COUNT : record.category === category;
  const visibleCount = records.filter(isVisible).length;

  const openPhoto = (event: MouseEvent<HTMLAnchorElement>, record: PortfolioRecord) => {
    // Ctrl/Cmd + clique continua abrindo a foto em outra aba.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    setSelected(record);
    dialogRef.current?.showModal();
  };

  return (
    <section id="resultados" className="bg-white py-20 lg:py-28">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-20">
          <div>
            <h2 className="section-title">Resultados e evidências</h2>
            <p className="mt-6 max-w-[40rem] text-lg leading-relaxed text-slate">
              Nosso trabalho acontece nas salas de formação, nos encontros de inovação e no campo. Conheça registros de
              ações realizadas em 2025 e 2026, apresentados no portfólio institucional.
            </p>
          </div>
          <p className="font-display text-xl font-semibold leading-snug text-primary-dark lg:text-2xl lg:leading-snug">
            Mais de 300 pessoas beneficiadas e mais de 600 horas de aprendizado prático.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filtrar registros por área">
          {categories.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={category === option}
              onClick={() => setCategory(option)}
              className={`btn min-h-11 border px-4 py-2 text-[0.9375rem] ${
                category === option
                  ? 'border-primary bg-primary text-white'
                  : 'border-field bg-white text-primary-dark hover:bg-mist'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{`${visibleCount} de ${records.length} registros exibidos`}</p>

        <ul className="mt-8 columns-2 gap-4 sm:gap-6 lg:columns-3">
          {records.map((record, index) => (
            <li
              key={record.image}
              hidden={!isVisible(record, index)}
              className="gallery-item mb-6 break-inside-avoid sm:mb-9"
            >
              <a
                href={photo(record.image)}
                onClick={(event) => openPhoto(event, record)}
                className="group block"
              >
                <img
                  src={photo(record.image)}
                  alt={record.alt}
                  width={record.width}
                  height={record.height}
                  loading="lazy"
                  decoding="async"
                  style={{ aspectRatio: `${record.width} / ${record.height}` }}
                  className="w-full rounded-xl object-cover object-top"
                />
                <h3 className="mt-3 font-semibold leading-snug text-primary-dark underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-primary sm:text-lg sm:leading-snug">
                  {record.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate sm:text-base">{record.description}</p>
              </a>
            </li>
          ))}
        </ul>

        {category === 'Todos' && !showAll && (
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="btn mt-8 border border-primary text-primary hover:bg-mist"
          >
            Ver todos os {records.length} registros
          </button>
        )}

        <div className="mt-16 grid gap-4 rounded-2xl bg-mist p-6 sm:p-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
          <h3 className="font-display text-2xl font-semibold leading-snug text-primary-dark">Olhando para o futuro</h3>
          <p className="max-w-[44rem] text-lg leading-relaxed text-slate">
            Entre as frentes estratégicas previstas estão a inserção digital, a internacionalização de empresas
            roraimenses e a formação em logística e integração fronteiriça, em paralelo à ampliação das ações de
            Assistência Técnica e Extensão Rural (ATER).
          </p>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={selected?.title ?? 'Fotografia'}
        onClose={() => setSelected(null)}
        onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
        className="m-auto max-h-[92dvh] w-fit max-w-[92vw] overflow-auto rounded-2xl bg-white p-0"
      >
        {selected && (
          <figure className="relative">
            <img
              src={photo(selected.image)}
              alt={selected.alt}
              width={selected.width}
              height={selected.height}
              className="max-h-[70dvh] w-auto max-w-full object-contain"
            />
            <figcaption className="max-w-[40rem] p-5 pr-16">
              <p className="font-semibold text-primary-dark">{selected.title}</p>
              <p className="text-slate">{selected.description}</p>
            </figcaption>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Fechar fotografia"
              className="absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </figure>
        )}
      </dialog>
    </section>
  );
}
