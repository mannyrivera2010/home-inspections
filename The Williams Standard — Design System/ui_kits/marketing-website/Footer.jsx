/* Footer.jsx */
function Footer() {
  const cols = [
    { h: 'Inspections', items: ['Residential', 'Commercial', 'Pre-listing', 'New construction', 'Radon & thermal'] },
    { h: 'Company', items: ['How it works', 'Our standard', 'Inspectors', 'Coverage area', 'Careers'] },
    { h: 'Resources', items: ['Sample report', 'What to expect', 'FAQ', 'Reviews', 'Contact'] },
  ];
  return (
    <footer style={{ background: 'var(--ink-900)', color: 'rgba(244,241,234,0.7)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '64px 32px 40px', display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 40 }} className="foot-grid">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src="../../assets/logo-mark.svg" width="40" height="40" alt="" style={{ borderRadius: 8 }} />
            <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 18, color: '#fff' }}>The Williams Standard</span>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.6, margin: '18px 0 0', maxWidth: 280 }}>
            Certified residential &amp; commercial property inspection. Licensed, insured, and reviewed &mdash; every report.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 18, fontSize: 14 }}>
            <span style={{ color: 'var(--brass-400)' }}><Icon name="phone" size={16} /></span> (415) 555-0188
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <div style={{ fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--brass-300)', fontWeight: 600, marginBottom: 16 }}>{c.h}</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 11 }}>
              {c.items.map((i) => (
                <li key={i}><a href="#" style={{ color: 'rgba(244,241,234,0.7)', textDecoration: 'none', fontSize: 14 }}
                  onMouseEnter={(e)=>e.currentTarget.style.color='#fff'} onMouseLeave={(e)=>e.currentTarget.style.color='rgba(244,241,234,0.7)'}>{i}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '20px 32px', display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: 'rgba(244,241,234,0.5)', flexWrap: 'wrap', gap: 12 }}>
          <span>&copy; 2026 The Williams Standard. Lic. #HI-44912.</span>
          <span style={{ display: 'flex', gap: 22 }}><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy</a><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms</a></span>
        </div>
      </div>
    </footer>
  );
}
window.Footer = Footer;
