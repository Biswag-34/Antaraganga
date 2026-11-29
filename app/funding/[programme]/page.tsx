import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { PageStructuredData } from '@/components/seo';
import { programmes, getProgramme, money, enquiryUrl } from '@/content/programmes';
import { Button, Icon, Media, SectionTitle } from '@/components/primitives';
import { Accountability, ProgrammeScope } from '@/components/interactive';
import { DonateButton } from '@/components/donate-button';
import { UrgentFundingBadge } from '@/components/funding-card';
export const dynamicParams = false;
export function generateStaticParams() {
  return programmes.map((p) => ({ programme: p.id }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ programme: string }>;
}): Promise<Metadata> {
  const p = getProgramme((await params).programme);
  if (!p) notFound();
  return pageMetadata(`/funding/${p.id}`);
}
export default async function ProgrammePage({
  params,
}: {
  params: Promise<{ programme: string }>;
}) {
  const p = getProgramme((await params).programme);
  if (!p) notFound();
  return (
    <>
      <PageStructuredData path={`/funding/${p.id}`} />
      <section className="programme-hero navy">
        <Media id={p.id === 'dialysis' ? '02-mission-rural-family' : p.asset} priority />
        <div className="container">
          <nav aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/funding">Funding proposals</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{p.title}</span>
          </nav>
          <p className="proposal-status">
            <span>Proposed funding project</span>
            {p.urgent && <UrgentFundingBadge />}
          </p>
          <h1>{p.heading}</h1>
          <p>
            {`Support the proposed ${p.title.toLowerCase()} programme with any amount you choose. `}
            {!p.budgetConfirmed && 'The scope and costs are planning estimates. '}
            Contact the hospital to confirm service availability.
          </p>
          <div className="actions">
            <DonateButton id={p.id} title={p.title} />
            <Button tone="text" href={enquiryUrl(p.title)}>
              Partner with this programme
            </Button>
            <Button tone="text" href={`/media/support/${p.source_document}`} download>
              {p.proposalLabel ?? 'Download proposal'}
            </Button>
          </div>
        </div>
      </section>
      <nav className="section-nav" aria-label="Programme sections">
        <a href="#need">The need</a>
        <a href="#service">Proposed service</a>
        <a href="#scope">Funding scope</a>
        <a href="#accountability">Accountability</a>
        <a className="section-download" href={`/media/support/${p.source_document}`} download>
          <Icon name="file-text" />
          {p.proposalLabel ?? 'Download proposal'}
        </a>
      </nav>
      <aside className="programme-donate-bar" aria-label="Support this programme">
        <div className="container">
          <p>
            <strong>{p.title}</strong>
            <span>Give any amount you choose</span>
          </p>
          <DonateButton id={p.id} title={p.title} />
        </div>
      </aside>
      <section className="programme-need container section-pad" id="need">
        <div>
          <SectionTitle description={p.need}>
            {p.id === 'dialysis' ? (
              <>
                Repeated care should not mean
                <br />
                repeated barriers.
              </>
            ) : (
              p.heading
            )}
          </SectionTitle>
          <div className="need-journey">
            <Icon name="location" />
            <span>Care closer to home</span>
            <span className="need-line" />
            <Icon name="heart" />
            <span>Support for rural families</span>
          </div>
        </div>
        <Media id="07-care-journey-cutout" />
      </section>
      <section className="ice" id="service">
        <div className="container section-pad">
          <SectionTitle
            description={
              p.id === 'dialysis'
                ? 'A three-station dialysis service with essential infrastructure and support systems.'
                : `Proposed equipment, infrastructure and support for ${p.title.toLowerCase()}.`
            }
          >
            What this programme includes.
          </SectionTitle>
          <ProgrammeScope scope={p.scope} image={p.asset} />
        </div>
      </section>
      <section className="container section-pad funding-scope" id="scope">
        <div>
          <SectionTitle>A defined capital scope.</SectionTitle>
          <p>This programme sets out a proposed scope for equipment and infrastructure.</p>
          <div className="budget-box">
            <span>{p.budgetConfirmed ? 'Funding goal' : 'Estimated funding goal'}</span>
            <strong>{p.budget ? money(p.budget) : 'To be confirmed'}</strong>
            {!p.budgetConfirmed && <small>Planning estimate · current funding status unconfirmed</small>}
          </div>
        </div>
        <div>
          {p.id === 'dialysis' ? (
            <div className="budget-lines">
              {[
                ['Machines (three haemodialysis machines)', '₹6.00 lakh'],
                ['Beds / recliners (three)', '₹1.50 lakh'],
                ['RO water system', '₹2.00 lakh'],
                ['Monitoring, emergency support, furniture, electrical & backup', '₹3.00 lakh'],
              ].map((b, i) => (
                <div key={b[0]}>
                  <Icon name={['treatment', 'bed-double', 'layers', 'shield-check'][i]} />
                  <span>{b[0]}</span>
                  <strong>{b[1]}</strong>
                </div>
              ))}
            </div>
          ) : (
            <div className="scope-summary">
              <h3>Source-based proposal</h3>
              <p>
                Read the original document for the complete scope, source allocations, readiness
                requirements and financial disclosures.
              </p>
              {p.disclosure && <p className="disclosure">{p.disclosure}</p>}
            </div>
          )}
          <p className="small-print">
            {!p.budgetConfirmed && 'Planning estimate. '}
            Staffing, consumables, maintenance and recurring costs require an operating plan. Some
            programme allocations overlap; do not add programme totals together.
          </p>
          <Button tone="text" href={`/media/support/${p.source_document}`} download>
            {p.proposalLabel ?? 'Download itemised proposal'} (DOCX)
          </Button>
        </div>
      </section>
      <div id="accountability">
        <Accountability />
      </div>
      <section className="container section-pad programme-end">
        <SectionTitle description="Choose any amount you’d like to give. Our team will call you to discuss the programme and how to contribute.">
          Discuss support for {p.id === 'dialysis' ? 'kidney care' : p.title.toLowerCase()}.
        </SectionTitle>
        <div className="actions">
          <DonateButton id={p.id} title={p.title} />
          <Button tone="outline" href="/funding#proposals">
            View related care programmes
          </Button>
        </div>
      </section>
    </>
  );
}
