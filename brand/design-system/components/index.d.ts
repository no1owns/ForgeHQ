import * as React from 'react';

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** primary is the flipped block (one per view); secondary is an outlined alternative. */
  variant?: 'primary' | 'secondary';
  size?: 'md' | 'sm';
  /** Adds a trailing arrow that nudges on hover. */
  arrow?: boolean;
  /** Renders an anchor instead of a button. */
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}
export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> { href: string; arrow?: boolean; }
export interface EyebrowProps { /** Zero-padded string such as "03". Leads with "03 · " instead of an em dash. */ number?: string; /** Ember dot before the text. Counts as the view's one ember moment. */ dot?: boolean; as?: React.ElementType; className?: string; children: React.ReactNode; }
export interface HeadlineProps { as?: 'h1' | 'h2' | 'h3' | 'p'; /** Maps to display-xl, display-l, display-m, display-s. */ size?: 'xl' | 'l' | 'm' | 's'; className?: string; /** Wrap the single accent phrase in <em>. */ children: React.ReactNode; }
export interface PanelProps { tone?: 'raised' | 'surface' | 'inverse'; /** Zero-padded string such as "01". */ number?: string; title?: string; as?: React.ElementType; className?: string; children?: React.ReactNode; }
export interface SiteHeaderProps {
  /** URL of a horizontal lockup file: forge-lockup-horizontal-ink.svg on Stone, -stone.svg on Ink. Required. */
  logoSrc: string;
  /** URL of the mark alone in the same ink, shown instead of the lockup under 720px wide. */
  markSrc?: string;
  logoAlt?: string;
  homeHref?: string;
  links?: { label: string; href: string; current?: boolean }[];
  cta?: { label: string; href: string };
  className?: string;
}
export interface PlateProps {
  /** Image URL. Shown in true colour; never pass a filtered or recoloured file. */
  src: string;
  /** Describes the work itself. */
  alt: string;
  /** Zero-padded string such as "01". */
  number: string;
  /** Kind of work: Identity, Packaging, Product, Launch. */
  kind: string;
  year?: string;
  /** Project or client name, shown under the caption. */
  title?: string;
  /** 4:5 for identity, poster and packaging; 4:3 for product and launch. */
  ratio?: '4:5' | '4:3' | '1:1';
  size?: 'md' | 'sm';
  href?: string;
  className?: string;
}
export interface HeroProps {
  /** URL of the mark alone in the opposite ink to the slab: forge-mark-stone.svg in Stone (ink slab), forge-mark-ink.svg in Ink (stone slab). Required. */
  markSrc: string;
  eyebrow?: string;
  as?: 'h1' | 'h2';
  size?: 'xl' | 'l' | 'm';
  className?: string;
  /** The headline; wrap the single accent phrase in <em>. */
  children: React.ReactNode;
}
declare const ForgeHQ: {
  Button: React.FC<ButtonProps>; Link: React.FC<LinkProps>; Eyebrow: React.FC<EyebrowProps>;
  Headline: React.FC<HeadlineProps>; Panel: React.FC<PanelProps>; SiteHeader: React.FC<SiteHeaderProps>;
  Plate: React.FC<PlateProps>; Hero: React.FC<HeroProps>;
};
export default ForgeHQ;
