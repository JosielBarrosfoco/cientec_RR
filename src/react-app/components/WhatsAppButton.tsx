import { MessageCircle } from 'lucide-react';
import { contact } from '@/react-app/content/site';

export default function WhatsAppButton() {
  return (
    <a
      href={contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className="btn fixed bottom-5 right-5 z-30 h-14 w-14 bg-[#0F7A5C] p-0 text-white shadow-[0_8px_20px_-6px_rgb(12_43_64/0.5)] hover:bg-[#0B6249]"
      aria-label="Fale conosco no WhatsApp"
      title="Fale conosco no WhatsApp"
    >
      <MessageCircle size={26} aria-hidden="true" />
    </a>
  );
}
