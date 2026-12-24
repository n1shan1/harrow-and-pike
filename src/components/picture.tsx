import { getImageProps } from "next/image";

/** The roof from the front. Its sky is transparent, so the roof's own edge meets the page. */
export function HeroRoof() {
  const alt = "A slate roof in low sunlight, with copper along its edges and a brick chimney";
  const { props: { srcSet: wide } } = getImageProps({ alt, src: "/images/hero-wide.webp", width: 2400, height: 1350, sizes: "100vw", quality: 80 });
  const { props: { srcSet: tall, ...rest } } = getImageProps({ alt, src: "/images/hero-tall.webp", width: 1100, height: 1100, sizes: "100vw", quality: 70 });
  return (
    <picture>
      <source media="(min-width: 700px)" srcSet={wide} sizes="100vw" width={2400} height={1350} />
      <img {...rest} alt={alt} srcSet={tall} loading="eager" fetchPriority="high" />
    </picture>
  );
}
