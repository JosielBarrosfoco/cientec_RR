import type { FormEvent } from 'react';
import { contact } from '@/react-app/content/site';

const mapQuery = encodeURIComponent(contact.mapQuery);

export default function Contact() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const body = [
      `Nome: ${String(formData.get('name') || '')}`,
      `E-mail: ${String(formData.get('email') || '')}`,
      `Telefone: ${String(formData.get('phone') || '')}`,
      '',
      String(formData.get('message') || ''),
    ].join('\n');
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Contato pelo site do CIENTEC-RR')}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contato" className="bg-white py-20 lg:py-28">
      <div className="shell">
        <h2 className="section-title">Contato</h2>
        <p className="mt-6 max-w-[40rem] text-lg leading-relaxed text-slate">
          Estamos aqui para ouvir você. Entre em contato e vamos conversar sobre como podemos trabalhar juntos.
        </p>

        <div className="mt-12 grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <dl className="grid content-start gap-8 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <dt className="font-semibold text-primary-dark">WhatsApp e telefone</dt>
              <dd className="mt-1 leading-relaxed">
                <a href={contact.phoneHref} className="link inline-block py-1 text-lg">{contact.phoneLabel}</a>
                <br />
                <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="link inline-block py-1">
                  Abrir conversa no WhatsApp
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-primary-dark">E-mail</dt>
              <dd className="mt-1">
                <a href={`mailto:${contact.email}`} className="link inline-block py-1 text-lg">{contact.email}</a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-primary-dark">Endereço</dt>
              <dd className="mt-1 leading-relaxed text-slate">
                Av. Brigadeiro Eduardo Gomes, 74
                <br />
                Bairro dos Estados, Boa Vista/RR
                <br />
                CEP 69305-455
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-primary-dark">Horário de atendimento</dt>
              <dd className="mt-1 leading-relaxed text-slate">
                Segunda a sexta: 8h às 18h
                <br />
                Sábado: 8h às 12h
              </dd>
            </div>
          </dl>

          <form className="grid gap-5 rounded-2xl bg-mist p-6 sm:grid-cols-2 sm:p-10" onSubmit={handleSubmit}>
            <h3 className="font-display text-2xl font-semibold text-primary-dark sm:col-span-2">Envie uma mensagem</h3>
            <div className="sm:col-span-2">
              <label htmlFor="name" className="mb-2 block font-medium">Nome completo</label>
              <input type="text" id="name" name="name" autoComplete="name" required className="input" />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block font-medium">E-mail</label>
              <input type="email" id="email" name="email" autoComplete="email" required className="input" />
            </div>
            <div>
              <label htmlFor="phone" className="mb-2 block font-medium">
                Telefone <span className="font-normal text-slate">(opcional)</span>
              </label>
              <input type="tel" id="phone" name="phone" autoComplete="tel" className="input" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="mb-2 block font-medium">Mensagem</label>
              <textarea id="message" name="message" required rows={5} className="input resize-y" />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" className="btn w-full bg-primary text-white hover:bg-primary-dark sm:w-auto">
                Continuar no e-mail
              </button>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate">
                Seu aplicativo de e-mail será aberto para você revisar a mensagem antes do envio.
              </p>
            </div>
          </form>
        </div>

        <div className="mt-16 h-80 overflow-hidden rounded-2xl bg-mist lg:h-96">
          <iframe
            src={`https://www.google.com/maps?q=${mapQuery}&hl=pt-BR&output=embed`}
            className="h-full w-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mapa com a localização do CIENTEC-RR em Boa Vista"
          />
        </div>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
          target="_blank"
          rel="noopener noreferrer"
          className="link mt-2 inline-block py-2"
        >
          Abrir no Google Maps
        </a>
      </div>
    </section>
  );
}
