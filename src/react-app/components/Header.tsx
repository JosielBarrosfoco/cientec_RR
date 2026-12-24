import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { navigation } from '@/react-app/content/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-primary"
      >
        Pular para o conteúdo
      </a>
      <nav aria-label="Principal" className="shell">
        <div className="flex h-[4.5rem] items-center justify-between gap-6">
          <a href="/" className="shrink-0">
            <img
              src="/images/logo-cientec.png"
              alt="CIENTEC — Centro de Inovação, Empreendedorismo e Tecnologia de Roraima"
              width={500}
              height={206}
              className="h-12 w-auto lg:h-14"
            />
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-2 text-[0.9375rem] font-medium text-ink transition-colors hover:text-accent"
              >
                {item.name}
              </a>
            ))}
            <a href="#contato" className="btn min-h-11 bg-primary px-5 py-2 text-[0.9375rem] text-white hover:bg-primary-dark">
              Fale conosco
            </a>
          </div>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="menu-celular"
            className="-mr-2 inline-flex h-12 w-12 items-center justify-center rounded-lg text-ink lg:hidden"
          >
            {open ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="menu-celular"
          className="menu-panel absolute inset-x-0 top-full border-b border-line bg-white shadow-[0_16px_24px_-12px_rgb(12_43_64/0.2)] lg:hidden"
        >
          <div className="shell flex flex-col py-4">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="py-3 text-lg font-medium text-ink">
                {item.name}
              </a>
            ))}
            <a href="#contato" onClick={() => setOpen(false)} className="btn mt-3 bg-primary text-white">
              Fale conosco
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
