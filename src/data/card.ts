export interface CardData {
  title: string;
  image: string;
  alt: string;
  /** May contain HTML, such as links. */
  blurb: string;
  /** Tailwind object-fit classes for the image. Defaults to "object-cover". */
  fit?: string;
  /** With an href, the image links there and the card grows on hover. */
  href?: string;
  id?: string;
}
