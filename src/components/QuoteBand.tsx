import { site } from "@/data/site";
import { Icon } from "./Icon";
import { QuoteForm, type QuoteIssue } from "./QuoteForm";

const SERVICE_ISSUES: Record<string, QuoteIssue> = {
  emergency: "leak-repair",
  "leak-detection": "leak-repair",
  "water-line": "leak-repair",
  "water-heaters": "water-heater",
  "tankless-water-heaters": "water-heater",
  "drain-cleaning": "drain-sewer",
  "sewer-line": "drain-sewer",
  "water-softeners": "water-softener",
  remodels: "remodel",
  "kitchen-remodels": "remodel",
  "bathroom-remodels": "remodel",
  "bathtubs-showers": "remodel",
  "toilets-faucets": "remodel",
  "new-construction": "new-construction",
  "radiant-heat": "radiant-heat",
  "heated-driveways": "radiant-heat",
};

export function quoteIssueForService(slug: string): QuoteIssue | undefined {
  return SERVICE_ISSUES[slug];
}

function QuoteCall() {
  return (
    <a className="quote-call" href={site.phoneHref}>
      <Icon name="phone" />
      <span>
        <small>Call now</small>
        <strong>{site.phone}</strong>
      </span>
    </a>
  );
}

type QuoteFields = {
  id: string;
  formId: string;
  heading?: string;
  defaultIssue?: QuoteIssue;
  lazy?: boolean;
};

export function QuoteCard({
  id,
  formId,
  heading = "Get a free quote",
  defaultIssue,
  lazy = false,
}: QuoteFields) {
  return (
    <div className="quote-card-stack" id={id} aria-label="Free quote">
      <QuoteCall />
      <QuoteForm
        id={`${id}-form`}
        formId={formId}
        heading={heading}
        defaultIssue={defaultIssue}
        lazy={lazy}
      />
    </div>
  );
}

export function QuoteBand({
  id,
  formId,
  title,
  lede,
  heading = "Send the details",
  defaultIssue,
  lazy = false,
}: QuoteFields & { title: string; lede: string }) {
  const titleId = `${id}-title`;
  return (
    <section className="quote-band" id={id} aria-labelledby={titleId}>
      <div className="wrap quote-band-grid">
        <div className="quote-band-copy">
          <p className="eyebrow">Free estimate</p>
          <h2 id={titleId}>{title}</h2>
          <p>{lede}</p>
        </div>
        <div className="quote-band-form">
          <QuoteCall />
          <QuoteForm
            id={`${id}-form`}
            formId={formId}
            heading={heading}
            defaultIssue={defaultIssue}
            lazy={lazy}
          />
        </div>
      </div>
    </section>
  );
}
