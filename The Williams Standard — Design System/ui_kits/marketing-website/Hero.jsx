/* Hero.jsx — split hero. Left: headline + CTAs. Right: an inspection "report cover" card
   that showcases the product without needing a photograph. */
function ReportCover() {
  const rows = [
    { sys: 'Roof & attic', status: 'pass', label: 'Satisfactory' },
    { sys: 'Electrical', status: 'mon', label: 'Monitor' },
    { sys: 'Plumbing', status: 'def', label: '1 defect' },
    { sys: 'HVAC', status: 'pass', label: 'Satisfactory' },
    { sys: 'Structure', status: 'pass', label: 'Satisfactory' },
  ];
  const color = { pass: 'var(--pass)', mon: 'var(--caution)', def: 'var(--defect)' };
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', overflow: 'hidden', width: '100%', maxWidth: 420 }}>
      <div style={{ background: 'var(--ink-800)', color: 'var(--fg-on-ink)', padding: '22px 26px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <img src="../../assets/logo-mark.svg" width="44" height="44" alt="" style={{ borderRadius: 8 }} />
        <div>
          <div className="tws-eyebrow" style={{ color: 'var(--brass-300)' }}>Inspection report</div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 600, marginTop: 2 }}>412 Cedar Hollow Rd</div>
        </div>
      </div>
      <div style={{ padding: '18px 26px', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--line)' }}>
        <Meta k="Report no." v="TWS-2261" />
        <Meta k="Points" v="412" />
        <Meta k="Date" v="03 May 26" />
      </div>
      <div style={{ padding: '8px 26px 18px' }}>
        {rows.map((r) => (
          <div key={r.sys} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 0', borderBottom: '1px solid var(--line)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15, color: 'var(--ink-800)', fontWeight: 500 }}>
              <span style={{ width: 9, height: 9, borderRadius: '50%', background: color[r.status] }} />
              {r.sys}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: r.status === 'def' ? 'var(--defect)' : 'var(--stone-600)' }}>{r.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
function Meta({ k, v }) {
  return (
    <div>
      <div style={{ fontSize: 10.5, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--stone-500)', fontWeight: 600 }}>{k}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, color: 'var(--ink-900)', marginTop: 3 }}>{v}</div>
    </div>
  );
}

function Hero({ onBook }) {
  return (
    <section id="top" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* faint seal watermark */}
      <img src="../../assets/seal.svg" alt="" aria-hidden="true" style={{ position: 'absolute', right: -120, top: -80, width: 460, opacity: 0.05, pointerEvents: 'none' }} />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '76px 32px 96px', display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 64, alignItems: 'center' }} className="hero-grid">
        <div>
          <div className="tws-eyebrow" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="award" size={15} /> Licensed &amp; certified inspectors
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 'clamp(40px, 5vw, 60px)', lineHeight: 1.06, letterSpacing: '-0.01em', color: 'var(--ink-900)', margin: '18px 0 0' }}>
            Know exactly what you&rsquo;re buying.
          </h1>
          <p style={{ fontSize: 19, lineHeight: 1.55, color: 'var(--stone-600)', margin: '22px 0 0', maxWidth: 480 }}>
            A meticulous, 400-point inspection of every major system &mdash; documented, photographed, and certified to The Williams Standard.
          </p>
          <div style={{ display: 'flex', gap: 14, marginTop: 32, flexWrap: 'wrap' }}>
            <button onClick={onBook} className="tws-btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              Schedule an inspection <Icon name="arrowRight" size={18} />
            </button>
            <button className="tws-btn-secondary">View a sample report</button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 30, color: 'var(--stone-600)', fontSize: 14 }}>
            <span style={{ display: 'flex', gap: 2, color: 'var(--brass-500)' }}>
              {[0,1,2,3,4].map(i => <Icon key={i} name="star" size={16} style={{ fill: 'currentColor' }} />)}
            </span>
            <span><b style={{ color: 'var(--ink-800)' }}>4.9</b> from 1,200+ inspections</span>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <ReportCover />
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;
