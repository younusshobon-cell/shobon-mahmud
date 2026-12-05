import { ArrowUpRight, Check, TrendingUp } from "lucide-react";
import Image from "@/components/content/EditableImage";
import pageCopy from "@/content/copy-components-sections-Hero.json";
import { photos } from "@/lib/images";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { proofStudies, shortClient } from "@/components/sections/ProofBand";

/**
 * Home hero, v2 layout: status pill, large headline with a highlighted line,
 * portrait card with floating role and framework chips. Same copy as the
 * original Hero; only the presentation changes.
 */
export function HomeHero() {
  const [lead, ...rest] = pageCopy.text_002.split(/(?<=\.)\s+/);
  const accent = rest.join(" ");
  const clients = proofStudies.map((study) => shortClient(study.client));
  return (
    <section className="hv2-hero" aria-labelledby="growth-hero-title">
      <Container>
        <div className="hv2-hero-grid">
          <div className="hv2-hero-copy">
            <p className="hv2-pill"><i aria-hidden="true" />{pageCopy.text_001}<span aria-hidden="true">·</span><span className="hv2-pill-muted">{pageCopy.location}</span></p>
            <h1 id="growth-hero-title">
              <span className="block">{lead}</span>
              {accent && <span className="block"><mark className="hv2-mark">{accent}</mark></span>}
            </h1>
            <p className="hv2-hero-intro">{pageCopy.text_003}</p>
            <div className="hv2-hero-actions">
              <ButtonLink href={pageCopy.text_004}>{pageCopy.text_005}<ArrowUpRight size={18} aria-hidden="true" /></ButtonLink>
              <WhatsAppLink />
            </div>
            <p className="hv2-hero-note">{pageCopy.text_008} <a className="underline underline-offset-4" href="/case-studies">Explore client work</a>.</p>
            {clients.length > 0 && (
              <a className="hv2-clients" href="/case-studies">
                <span className="hv2-clients-faces" aria-hidden="true">
                  {clients.map((name) => <i key={name}>{name.slice(0, 1)}</i>)}
                </span>
                <span><strong>Recent client work</strong>{clients.join(" · ")}</span>
              </a>
            )}
          </div>

          <div className="hv2-hero-art">
            <div className="hv2-portrait">
              <Image src={photos.studio.src} alt={photos.studio.alt} fill priority placeholder="blur" sizes="(min-width: 1024px) 440px, 88vw" className="object-cover object-[50%_28%]" />
            </div>
            <div className="hv2-float hv2-float--role">
              <strong>{pageCopy.portrait_name}</strong>
              <span>{pageCopy.portrait_role}</span>
            </div>
            <div className="hv2-float hv2-float--framework">
              <div className="hv2-framework-head">
                <span className="hv2-framework-icon" aria-hidden="true"><TrendingUp size={15} /></span>
                <div>
                  <p className="hv2-framework-label">{pageCopy.framework_label}</p>
                  <p className="hv2-framework-title">{pageCopy.framework_title}</p>
                </div>
              </div>
              <ol>
                {pageCopy.framework_steps.map((step, index) => (
                  <li key={step}><span>0{index + 1}</span>{step}{index === pageCopy.framework_steps.length - 1 && <Check size={14} aria-hidden="true" />}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
