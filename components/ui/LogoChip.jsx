import Image from "next/image";
import { cn } from "@/lib/cn";

/*
  A logo inside a white glass box (software logos).
  `width` is the logo's own width when it is 32px high (from its SVG viewBox).
  Styles are in styles/hero.css.

  Usage:
    <LogoChip src="/images/software/tebra.svg" name="Tebra (Kareo)" width={120} />
*/
export default function LogoChip({ src, name, width, className }) {
  return (
    <span className={cn("logo-card glass", className)}>
      <Image src={src} alt={name} width={width} height={32} className="logo-card-image" />
    </span>
  );
}
