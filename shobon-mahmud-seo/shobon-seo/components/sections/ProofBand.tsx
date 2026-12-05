import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { publishedCaseStudies } from "@/lib/content/case-studies";
import { trustMetrics } from "@/lib/site";
import { Container } from "@/components/ui/Container";

/** Strongest published results first. Values come straight from the case studies. */
const ORDER = [
  "americas-medicare-associates-seo-growth",
  "retirement-tax-partners-seo-growth",
  "arhq-domain-migration-organic-growth",
  "elite-septic-service-local-seo",
  "wolfpixel-seo-growth",
];

/** "America’s Medicare Associates (AMA)" → "AMA"; names without an acronym stay as they are. */
export const shortClient = (client: string) => client.match(/\(([^)]+)\)\s*$/)?.[1] ?? client;

/** "Access to" → "access to", but "SEO projects" keeps its acronym. */
const lowerFirst = (text: string) => /^[A-Z][a-z]/.test(text) ? text[0].toLowerCase() + text.slice(1) : text;

export const proofStudies = ORDER.flatMap((slug) => publishedCaseStudies.filter((s) => s.slug === slug && s.results?.length));

/**
 * Proof band under the home hero: one reported result per published client
 * story, each linking to the full case study, plus the working promises.
 */
export function ProofBand() {
  if (!proofStudies.length) return null;
  return (
    <section className="proof-band" aria-labelledby="proof-heading">
      <Container>
        <div className="proof-head">
          <h2 id="proof-heading">Results from published client work</h2>
          <Link href="/case-studies" className="proof-all">Read all {proofStudies.length} client stories<ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
        <ul className="proof-grid">
          {proofStudies.map((study) => {
            const result = study.results[0];
            return (
              <li key={study.slug}>
                <Link href={`/case-studies/${study.slug}`} className="proof-card">
                  <span className="proof-value">{result.value.replace(/^Around\s+/i, "~")}</span>
                  <span className="proof-label">{result.label}</span>
                  <span className="proof-client">{shortClient(study.client)}<ArrowUpRight size={14} aria-hidden="true" /></span>
                </Link>
              </li>
            );
          })}
        </ul>
        <ul className="proof-promises" aria-label="How we work together">
          {trustMetrics.map((m) => (
            <li key={m.label}><strong>{m.value}</strong> {lowerFirst(m.label)}</li>
          ))}
        </ul>
        <p className="proof-note">Figures are reported results from each engagement. Every case study shows the scope, timeline and source.</p>
      </Container>
    </section>
  );
}
