/* MarketingSections.jsx — TrustStrip, Process, SystemsGrid, Pricing, CTA, Testimonial */

function TrustStrip() {
  const stats = [
    { n: '400-point', l: 'systematic checklist' },
    { n: '24 hours', l: 'report turnaround' },
    { n: '11 systems', l: 'inspected end-to-end' },
    { n: 'Licensed', l: 'every report reviewed' },
  ];
  return (
    <div style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', background: 'var(--surface)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }} className="trust-grid">
        {stats.map((s, i) => (
          <div key={s.n} style={{ padding: '28px 24px', borderLeft: i ? '1px solid var(--line)' : 'none' }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 600, color: 'var(--ink-900)' }}>{s.n}</div>
            <div style={{ fontSize: 13.5, color: 'var(--stone-600)', marginTop: 4 }}>{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionHead({ eyebrow, title, sub, center }) {
  return (
    <div style={{ textAlign: center ? 'center' : 'left', maxWidth: center ? 640 : 560, margin: center ? '0 auto' : 0 }}>
      <div className="tws-eyebrow">{eyebrow}</div>
      <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 'clamp(28px,3.4vw,40px)', lineHeight: 1.12, letterSpacing: '-0.01em', color: 'var(--ink-900)', margin: '12px 0 0' }}>{title}</h2>
      {sub && <p style={{ fontSize: 17, lineHeight: 1.55, color: 'var(--stone-600)', margin: '14px 0 0' }}>{sub}</p>}
    </div>
  );
}

function Process() {
  const steps = [
    { ic: 'calendar', t: 'Schedule', d: 'Book online in two minutes. We confirm a window that fits your closing timeline.' },
    { ic: 'search', t: 'Inspect', d: 'A licensed inspector walks all 11 systems on-site, capturing photos of every finding.' },
    { ic: 'fileText', t: 'Report', d: 'A clear, navigable report lands in your inbox within 24 hours — graded and photographed.' },
    { ic: 'shieldCheck', t: 'Review', d: 'Walk the findings with your inspector by phone. Ask anything before you decide.' },
  ];
  return (
    <section style={{ maxWidth: 1200, margin: '0 auto', padding: '88px 32px' }}>
      <SectionHead eyebrow="How it works" title="Four steps to certainty" sub="From booking to a signed-off report, the process is the same rigorous standard every time." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24, marginTop: 48 }} className="proc-grid">
        {steps.map((s, i) => (
          <div key={s.t} style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', padding: '24px 22px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ width: 44, height: 44, borderRadius: 10, background: 'var(--ink-800)', color: 'var(--brass-300)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={s.ic} size={22} stroke={1.8} />
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--stone-400)' }}>0{i + 1}</span>
            </div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 600, color: 'var(--ink-900)', margin: '18px 0 8px' }}>{s.t}</h3>
            <p style={{ fontSize: 14.5, lineHeight: 1.55, color: 'var(--stone-600)', margin: 0 }}>{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SystemsGrid() {
  const sys = [
    { ic: 'home', t: 'Roof & attic', d: 'Shingles, flashing, ventilation, insulation, signs of leaks.' },
    { ic: 'ruler', t: 'Structure', d: 'Foundation, framing, grading, and load-bearing elements.' },
    { ic: 'zap', t: 'Electrical', d: 'Panel, wiring, grounding, outlets, and safety devices.' },
    { ic: 'droplet', t: 'Plumbing', d: 'Supply, drainage, water heater, fixtures, and pressure.' },
    { ic: 'wind', t: 'HVAC', d: 'Heating, cooling, ductwork, and operating temperatures.' },
    { ic: 'shieldCheck', t: 'Exterior', d: 'Siding, drainage, walkways, decks, and entry points.' },
  ];
  return (
    <section style={{ background: 'var(--ink-800)', color: 'var(--fg-on-ink)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '88px 32px' }}>
        <div style={{ maxWidth: 560 }}>
          <div className="tws-eyebrow" style={{ color: 'var(--brass-300)' }}>What we inspect</div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 'clamp(28px,3.4vw,40px)', lineHeight: 1.12, letterSpacing: '-0.01em', color: '#fff', margin: '12px 0 0' }}>Every major system, to the same standard</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 1, marginTop: 48, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }} className="sys-grid">
          {sys.map((s) => (
            <div key={s.t} style={{ background: 'var(--ink-800)', padding: '28px 26px' }}>
              <span style={{ color: 'var(--brass-400)' }}><Icon name={s.ic} size={26} stroke={1.7} /></span>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 600, color: '#fff', margin: '16px 0 6px' }}>{s.t}</h3>
              <p style={{ fontSize: 14, lineHeight: 1.55, color: 'rgba(244,241,234,0.66)', margin: 0 }}>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section style={{ maxWidth: 1000, margin: '0 auto', padding: '96px 32px', textAlign: 'center' }}>
      <img src="../../assets/seal.svg" width="56" height="56" alt="" style={{ margin: '0 auto 28px', display: 'block' }} />
      <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400, fontSize: 'clamp(22px,2.8vw,32px)', lineHeight: 1.4, color: 'var(--ink-900)', margin: 0 }}>
        &ldquo;They found an active leak the listing photos hid completely. The report paid for itself ten times over &mdash; and I knew exactly what to negotiate.&rdquo;
      </p>
      <div style={{ marginTop: 28, fontSize: 14.5, color: 'var(--stone-600)' }}>
        <b style={{ color: 'var(--ink-800)' }}>Dana R.</b> &nbsp;·&nbsp; Homebuyer, Cedar Hollow
      </div>
    </section>
  );
}

function Pricing({ onBook }) {
  const tiers = [
    { name: 'Condo & townhome', price: '$349', for: 'Up to 1,500 sq ft', feats: ['400-point inspection', '11 systems', 'Report in 24 hours', 'Phone review'], featured: false },
    { name: 'Single-family home', price: '$489', for: '1,500–3,500 sq ft', feats: ['Everything in Condo', 'Thermal moisture scan', 'Radon add-on available', 'Re-inspection discount'], featured: true },
    { name: 'Commercial', price: 'Custom', for: 'Multi-unit & commercial', feats: ['Scoped to property', 'Multi-inspector teams', 'Compliance documentation', 'Dedicated coordinator'], featured: false },
  ];
  return (
    <section style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 32px 96px' }}>
      <SectionHead center eyebrow="Pricing" title="Transparent, flat-rate inspections" sub="No surprises. Every inspection includes the full report, photographs, and a phone review." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24, marginTop: 48, alignItems: 'start' }} className="price-grid">
        {tiers.map((t) => (
          <div key={t.name} style={{
            background: t.featured ? 'var(--ink-800)' : 'var(--surface)',
            color: t.featured ? 'var(--fg-on-ink)' : 'inherit',
            border: t.featured ? '1px solid var(--ink-800)' : '1px solid var(--line)',
            borderRadius: 'var(--radius-lg)', boxShadow: t.featured ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
            padding: '30px 28px', position: 'relative',
          }}>
            {t.featured && <span style={{ position: 'absolute', top: -12, left: 28, background: 'var(--brass-500)', color: 'var(--fg-on-brass)', fontSize: 11, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', padding: '4px 10px', borderRadius: 'var(--radius-pill)' }}>Most booked</span>}
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 600, margin: 0, color: t.featured ? '#fff' : 'var(--ink-900)' }}>{t.name}</h3>
            <div style={{ fontSize: 13, color: t.featured ? 'rgba(244,241,234,0.6)' : 'var(--stone-500)', marginTop: 4 }}>{t.for}</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, margin: '20px 0 4px' }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: 40, fontWeight: 600, color: t.featured ? '#fff' : 'var(--ink-900)' }}>{t.price}</span>
              {t.price !== 'Custom' && <span style={{ fontSize: 14, color: t.featured ? 'rgba(244,241,234,0.6)' : 'var(--stone-500)' }}>flat</span>}
            </div>
            <div style={{ height: 1, background: t.featured ? 'rgba(255,255,255,0.12)' : 'var(--line)', margin: '20px 0' }} />
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {t.feats.map((f) => (
                <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14.5, color: t.featured ? 'rgba(244,241,234,0.85)' : 'var(--stone-600)' }}>
                  <span style={{ color: 'var(--brass-400)' }}><Icon name="check" size={17} stroke={2.4} /></span>{f}
                </li>
              ))}
            </ul>
            <button onClick={onBook} className={t.featured ? 'tws-btn-brass' : 'tws-btn-secondary'} style={{ width: '100%' }}>
              {t.price === 'Custom' ? 'Request a quote' : 'Schedule'}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTABand({ onBook }) {
  return (
    <section style={{ background: 'var(--paper-2)', borderTop: '1px solid var(--line)' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '72px 32px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 'clamp(28px,3.4vw,38px)', color: 'var(--ink-900)', margin: 0 }}>Buy with certainty.</h2>
        <p style={{ fontSize: 17, color: 'var(--stone-600)', margin: '14px auto 28px', maxWidth: 460 }}>Schedule your inspection today and have a certified report in 24 hours.</p>
        <button onClick={onBook} className="tws-btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 26px', fontSize: 16 }}>
          Schedule an inspection <Icon name="arrowRight" size={18} />
        </button>
      </div>
    </section>
  );
}

Object.assign(window, { TrustStrip, Process, SystemsGrid, Testimonial, Pricing, CTABand, SectionHead });
