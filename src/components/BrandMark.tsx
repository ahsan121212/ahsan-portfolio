import Image from "next/image";
import mark from "@/app/icon.png";

export default function BrandMark({ onClick }: { onClick?: () => void }) {
  return (
    <a href="#" onClick={onClick} aria-label="Muhammad Ahsan — Home" className="portfolio-brand">
      <span className="brand-symbol" aria-hidden="true">
        <Image src={mark} alt="" width={40} height={40} priority unoptimized className="brand-image" />
      </span>
      <span className="brand-name">Muhammad <span>Ahsan</span></span>
    </a>
  );
}
