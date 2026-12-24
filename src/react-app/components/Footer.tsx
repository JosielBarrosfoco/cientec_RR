import { contact, navigation } from '@/react-app/content/site';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="shell py-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1.2fr]">
          <div>
            <img
              src="/images/logo-cientec.png"
              alt="CIENTEC — Centro de Inovação, Empreendedorismo e Tecnologia de Roraima"
              width={500}
              height={206}
              loading="lazy"
              className="h-16 w-auto"
            />
            <p className="mt-5 max-w-[28rem] leading-relaxed text-slate">
              Liderança e inovação para um futuro sustentável: educação, inovação, empreendedorismo e assistência técnica
              rural a serviço do desenvolvimento de Roraima.
            </p>
            <a href={contact.instagramHref} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block py-2">
              Instagram do CIENTEC-RR
            </a>
          </div>

          <nav aria-label="Rodapé">
            <h2 className="font-semibold text-primary-dark">Navegação</h2>
            <ul className="mt-2">
              {[...navigation, { name: 'Parceiros', href: '#parceiros' }, { name: 'Contato', href: '#contato' }].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="inline-block py-1.5 text-slate underline-offset-4 hover:text-primary hover:underline">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-semibold text-primary-dark">Contato</h2>
            <address className="mt-3 not-italic leading-relaxed text-slate">
              Av. Brigadeiro Eduardo Gomes, 74
              <br />
              Bairro dos Estados, Boa Vista/RR
              <br />
              CEP 69305-455
              <br />
              <a href={contact.phoneHref} className="inline-block py-1 underline-offset-4 hover:text-primary hover:underline">{contact.phoneLabel}</a>
              <br />
              <a href={`mailto:${contact.email}`} className="inline-block py-1 underline-offset-4 hover:text-primary hover:underline">{contact.email}</a>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pr-16 pt-6 text-[0.9375rem] text-slate md:flex-row md:justify-between">
          <p>
            © CIENTEC-RR. CNPJ 58.420.002/0001-10. Todos os direitos reservados.
          </p>
          <a href="https://plagesystem.com.br/" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
            Desenvolvido por <span className="font-semibold text-ink">PLAGE SYSTEM</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
