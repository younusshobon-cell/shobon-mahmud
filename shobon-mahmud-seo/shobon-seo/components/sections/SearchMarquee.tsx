import { industries } from "@/lib/content/industries";

/** Scrolling strip of real buyer searches, taken from the industry pages. Decorative: the list repeats for a seamless loop. */
export function SearchMarquee() {
  const queries = industries.flatMap((industry) => industry.journey.flatMap((j) => j.examples).filter((q) => !q.includes("[")).slice(0, 2));
  if (!queries.length) return null;
  return (
    <section className="hv2-marquee" aria-labelledby="hv2-marquee-label">
      <p id="hv2-marquee-label" className="hv2-marquee-label">Searches and questions I help you win</p>
      <div className="hv2-marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="hv2-marquee-row" aria-hidden={copy === 1 ? true : undefined}>
            {queries.map((q) => <li key={q}>{q}</li>)}
          </ul>
        ))}
      </div>
    </section>
  );
}
