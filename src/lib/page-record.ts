/** Canonical content record consumed by the static page and SEO layout. */
export interface PageRecord {
  route: string;
  title: string;
  description: string;
  h1: string;
  canonical: string;
  image: string;
  ogImage?: string;
  type: string;
  published?: string;
  modified?: string;
  author?: string;
  breadcrumbs?: { name: string; url: string }[];
  body: string;
}
