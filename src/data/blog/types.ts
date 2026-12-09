interface BlogPostMeta {
  slug: string
  title: string
  excerpt: string
  date: string
  /** Set only when the article is actually revised. Do not backdate. */
  updated?: string
  category: string
  /** Extra internal links rendered under the article. */
  relatedLinks?: { href: string; label: string; group: "area" | "guide" }[]
  coverImage: string
  coverImageAlt: string
}

export interface BlogPostSummary extends BlogPostMeta {
  /** Derived from content word count — never hardcoded. */
  readTimeMinutes: number
}

export interface BlogPost extends BlogPostMeta {
  seoTitle?: string
  content: string[]
  relatedService?: {
    href: string
    label: string
  }
  /** Other service hubs that should list this guide, besides relatedService. */
  extraServiceHrefs?: string[]
  relatedArea?: {
    href: string
    label: string
  }
  faqs?: { q: string; a: string }[]
  /** Visible callout inserted after the intro and again after the conclusion. */
  callout?: {
    href: string
    linkText: string
    phone: string
    suffix: string
  }
  /** Renders the quote form under the article. */
  showQuoteForm?: boolean
  quoteHeading?: string
}
