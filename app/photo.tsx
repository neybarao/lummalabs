import type { CSSProperties } from "react";
import { photos, type PhotoKey } from "./content";
import { photoBlur } from "./fotos-blur";

type Props = {
  name: PhotoKey;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

// Foto responsiva a partir das versões geradas em public/fotos.
// Enquanto o arquivo não chega, aparece a miniatura desfocada; a foto entra por cima e ganha foco (ver .blur-up).
// width/height reservam o espaço e evitam salto de layout enquanto a imagem carrega.
export default function Photo({ name, alt, sizes, priority, className }: Props) {
  const { file, widths, ratio } = photos[name];
  const largest = widths[widths.length - 1];
  return (
    <span className="blur-up" style={{ "--blur": `url(${photoBlur[file]})` } as CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={className}
        suppressHydrationWarning
        src={`/fotos/${file}-${largest}.webp`}
        srcSet={widths.map((w) => `/fotos/${file}-${w}.webp ${w}w`).join(", ")}
        sizes={sizes}
        width={largest}
        height={Math.round(largest / ratio)}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={priority ? "sync" : "async"}
      />
    </span>
  );
}
