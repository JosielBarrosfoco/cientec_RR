import type { LucideIcon } from 'lucide-react';

/** Hexágono do logotipo do CIENTEC-RR, em pé, dentro de uma caixa de 100 x 115,47. */
export const HEX_PATH = 'M50 1.5 98.5 29.5V86L50 114 1.5 86V29.5Z';

type HexIconProps = { icon: LucideIcon; className?: string };

export default function HexIcon({ icon: Icon, className = '' }: HexIconProps) {
  return (
    <span className={`relative inline-flex aspect-[100/115.47] w-12 shrink-0 items-center justify-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 115.47" className="absolute inset-0 h-full w-full">
        <path d={HEX_PATH} className="hex-shape" strokeWidth="3" />
      </svg>
      <Icon className="relative" size={22} strokeWidth={1.9} />
    </span>
  );
}
