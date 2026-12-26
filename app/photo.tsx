import { photos, type PhotoKey } from "./content";

type Props = {
  name: PhotoKey;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

// Foto responsiva a partir das versões geradas em public/fotos.
// width/height reservam o espaço e evitam salto de layout enquanto a imagem carrega.
export default function Photo({ name, alt, sizes, priority, className }: Props) {
  const { file, widths, ratio } = photos[name];
  const largest = widths[widths.length - 1];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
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
  );
}
