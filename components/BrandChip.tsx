import Image from "next/image";
import Link from "next/link";

interface BrandChipProps {
  label: string;
  href: string;
  logo?: string;
  monogram?: string;
  invertOnDark?: boolean;
  external?: boolean;
}

export function BrandChip({
  label,
  href,
  logo,
  monogram,
  invertOnDark,
  external,
}: BrandChipProps) {
  const icon = logo ? (
    <Image
      src={logo}
      alt=""
      width={18}
      height={18}
      aria-hidden="true"
      className={`brand-chip-icon${invertOnDark ? " personal-invert" : ""}`}
    />
  ) : monogram ? (
    <span className="brand-chip-monogram" aria-hidden="true">
      {monogram}
    </span>
  ) : null;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="brand-chip"
      >
        {icon}
        <span className="brand-chip-text">{label}</span>
      </a>
    );
  }

  return (
    <Link href={href} className="brand-chip">
      {icon}
      <span className="brand-chip-text">{label}</span>
    </Link>
  );
}
