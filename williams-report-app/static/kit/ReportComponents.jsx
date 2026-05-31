/* ReportComponents.jsx — client-facing web inspection report */

const SEV = {
  hazard:  { label: 'Safety hazard', short: 'Safety', color: 'var(--defect)',  bg: 'var(--defect-bg)',  bd: 'var(--defect-border)',  fg: '#8e2a20', ic: 'alertTriangle' },
  defect:  { label: 'Defect',        short: 'Defect', color: '#C0532B',          bg: '#FBEEE3',           bd: '#EAD0B8',               fg: '#8a4216', ic: 'alertTriangle' },
  monitor: { label: 'Monitor',       short: 'Monitor',color: 'var(--caution)',   bg: 'var(--caution-bg)', bd: 'var(--caution-border)', fg: '#8a5e10', ic: 'clock' },
  info:    { label: 'Informational', short: 'Info',   color: 'var(--info)',      bg: 'var(--info-bg)',    bd: 'var(--info-border)',    fg: '#235167', ic: 'info' },
  pass:    { label: 'Satisfactory',  short: 'Pass',   color: 'var(--pass)',      bg: 'var(--pass-bg)',    bd: 'var(--pass-border)',    fg: '#1d5e3b', ic: 'checkCircle' },
};
const SEV_ORDER = ['hazard', 'defect', 'monitor', 'info'];

function SevBadge({ sev, small }) {
  const s = SEV[sev]; if (!s) return null;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: small ? 11.5 : 13, fontWeight: 600,
      padding: small ? '3px 9px 3px 8px' : '5px 12px 5px 9px', borderRadius: 'var(--radius-pill)', background: s.bg, color: s.fg, border: `1px solid ${s.bd}`, whiteSpace: 'nowrap' }}>
      <span style={{ color: s.color, display: 'flex' }}><Icon name={s.ic} size={small ? 13 : 15} stroke={2.2} /></span>{s.label}
    </span>
  );
}

function Sidebar({ report, counts, onJump, active }) {
  return (
    <aside style={{ width: 288, flex: 'none', background: 'var(--ink-800)', color: 'var(--fg-on-ink)', height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '22px 22px 18px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <img src="/static/assets/logo-mark.svg" width="38" height="38" alt="" style={{ borderRadius: 8 }} />
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 16, color: '#fff', lineHeight: 1.1 }}>The Williams Standard</div>
            <div style={{ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--brass-300)', marginTop: 3 }}>Inspection report</div>
          </div>
        </div>
        <div style={{ marginTop: 18, fontFamily: 'var(--font-serif)', fontSize: 18, color: '#fff', lineHeight: 1.25 }}>{report.address}</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'rgba(244,241,234,0.55)', marginTop: 6 }}>{report.reportNo} · {report.date}</div>
      </div>
      <nav style={{ padding: '14px 12px', flex: 1 }}>
        <div style={{ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: 'rgba(244,241,234,0.45)', padding: '6px 10px 8px', fontWeight: 600 }}>Systems</div>
        {report.systems.map((sys) => {
          const worst = SEV_ORDER.find(k => sys.findings.some(f => f.severity === k));
          const on = active === sys.id;
          return (
            <button key={sys.id} onClick={() => onJump(sys.id)} style={{ width: '100%', textAlign: 'left', background: on ? 'rgba(255,255,255,0.08)' : 'transparent', border: 'none', cursor: 'pointer', borderRadius: 8, padding: '10px 10px', display: 'flex', alignItems: 'center', gap: 10, color: on ? '#fff' : 'rgba(244,241,234,0.78)', marginBottom: 2 }}>
              <Icon name={sys.ic} size={18} stroke={1.8} style={{ color: on ? 'var(--brass-300)' : 'rgba(244,241,234,0.5)' }} />
              <span style={{ flex: 1, fontSize: 14, fontWeight: on ? 600 : 500 }}>{sys.name}</span>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: worst ? SEV[worst].color : 'var(--pass)' }} />
            </button>
          );
        })}
      </nav>
      <div style={{ padding: '14px 22px 22px', borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: 12.5, color: 'rgba(244,241,234,0.6)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Icon name="user" size={15} /> {report.inspector}</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, marginTop: 5, marginLeft: 23 }}>Lic. {report.license}</div>
      </div>
    </aside>
  );
}

function TopBar({ onPrint, repairCount, onRepairs }) {
  const btn = (icon, label, primary) => (
    <button onClick={icon === 'flag' ? onRepairs : onPrint} style={{
      display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 13.5, fontWeight: 600, cursor: 'pointer',
      padding: '9px 14px', borderRadius: 'var(--radius-md)',
      background: primary ? 'var(--ink-800)' : 'var(--surface)', color: primary ? 'var(--fg-on-ink)' : 'var(--ink-800)',
      border: primary ? '1px solid var(--ink-800)' : '1px solid var(--line-2)',
    }}>
      <Icon name={icon} size={16} stroke={2} /> {label}
      {icon === 'flag' && repairCount > 0 && <span style={{ background: 'var(--brass-500)', color: 'var(--fg-on-brass)', fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, borderRadius: 999, padding: '1px 7px', marginLeft: 2 }}>{repairCount}</span>}
    </button>
  );
  return (
    <div style={{ height: 64, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', background: 'rgba(247,243,236,0.85)', backdropFilter: 'blur(10px)', borderBottom: '1px solid var(--line)' }}>
      <div style={{ fontSize: 13.5, color: 'var(--stone-600)' }}>Prepared for <b style={{ color: 'var(--ink-800)' }}>Dana Reyes</b></div>
      <div style={{ display: 'flex', gap: 10 }}>
        {btn('flag', 'Repair list')}
        {btn('share', 'Share')}
        {btn('download', 'Download PDF', true)}
      </div>
    </div>
  );
}

function CoverBand({ report, counts }) {
  return (
    <section style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr' }} className="cover-grid">
        <div style={{ padding: '30px 32px' }}>
          <div className="tws-eyebrow">Certified inspection report</div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 34, lineHeight: 1.1, color: 'var(--ink-900)', margin: '12px 0 6px' }}>{report.address}</h1>
          <div style={{ fontSize: 14.5, color: 'var(--stone-600)' }}>{report.city} · {report.type} · {report.sqft} sq ft · Built {report.year}</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: '18px 48px', marginTop: 26 }}>
            <Meta k="Report no." v={report.reportNo} />
            <Meta k="Inspected" v={report.date} />
            <Meta k="Inspector" v={report.inspector} />
            <Meta k="Weather" v={report.weather} />
          </div>
        </div>
        <div style={{ background: 'var(--ink-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-400)', minHeight: 200, borderLeft: '1px solid var(--line)' }}>
          <div style={{ textAlign: 'center' }}>
            <Icon name="home" size={40} stroke={1.5} style={{ margin: '0 auto' }} />
            <div style={{ fontSize: 12, marginTop: 8, color: 'var(--stone-500)' }}>Property photograph</div>
          </div>
        </div>
      </div>
    </section>
  );
}
function Meta({ k, v }) {
  return (
    <div>
      <div style={{ fontSize: 10.5, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--stone-500)', fontWeight: 600, whiteSpace: 'nowrap' }}>{k}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--ink-900)', marginTop: 3, whiteSpace: 'nowrap' }}>{v}</div>
    </div>
  );
}

function SummaryGrid({ counts, onFilter, filter }) {
  return (
    <section>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 14 }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 24, color: 'var(--ink-900)', margin: 0 }}>Summary of findings</h2>
        <span style={{ fontSize: 13, color: 'var(--stone-500)' }}>{filter ? 'Filtered · tap a tile to clear' : 'Tap a tile to filter'}</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }} className="sum-grid">
        {SEV_ORDER.map((k) => {
          const s = SEV[k], on = filter === k;
          return (
            <button key={k} onClick={() => onFilter(on ? null : k)} style={{ textAlign: 'left', cursor: 'pointer',
              background: on ? s.bg : 'var(--surface)', border: on ? `1.5px solid ${s.color}` : '1px solid var(--line)',
              borderRadius: 'var(--radius-md)', padding: '16px 18px', boxShadow: on ? 'none' : 'var(--shadow-xs)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: s.color }}>
                <Icon name={s.ic} size={18} stroke={2} />
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--stone-600)' }}>{s.label}</span>
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 34, fontWeight: 600, color: 'var(--ink-900)', marginTop: 6 }}>{counts[k] || 0}</div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function FindingCard({ finding, code, flagged, onFlag, onPhoto }) {
  const s = SEV[finding.severity];
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderLeft: `3px solid ${s.color}`, borderRadius: 'var(--radius-md)', padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--stone-500)' }}>{code}</span>
          <SevBadge sev={finding.severity} small />
        </div>
        <button onClick={onFlag} title="Flag for repair list" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 600, cursor: 'pointer', padding: '5px 11px', borderRadius: 'var(--radius-pill)', whiteSpace: 'nowrap',
          background: flagged ? 'var(--brass-100)' : 'transparent', color: flagged ? 'var(--brass-700)' : 'var(--stone-500)', border: `1px solid ${flagged ? 'var(--brass-300)' : 'var(--line-2)'}` }}>
          <Icon name="flag" size={13} stroke={2} /> {flagged ? 'On list' : 'Flag'}
        </button>
      </div>
      <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 600, color: 'var(--ink-900)', margin: '0 0 4px' }}>{finding.title}</h4>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'var(--stone-500)', marginBottom: 10 }}>
        <Icon name="mapPin" size={13} /> {finding.location}
      </div>
      <p style={{ fontSize: 14.5, lineHeight: 1.55, color: 'var(--fg2)', margin: 0 }}>{finding.narrative}</p>
      {finding.photos > 0 && (
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          {Array.from({ length: finding.photos }).map((_, i) => (
            <button key={i} onClick={onPhoto} style={{ width: 96, height: 70, borderRadius: 'var(--radius-sm)', background: 'var(--ink-100)', border: '1px solid var(--line)', color: 'var(--ink-400)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flex: 'none' }}>
              <Icon name="image" size={20} stroke={1.6} />
            </button>
          ))}
        </div>
      )}
      {finding.recommendation && (
        <div style={{ marginTop: 14, padding: '11px 14px', background: 'var(--paper-2)', borderRadius: 'var(--radius-sm)', fontSize: 13.5, color: 'var(--ink-800)', display: 'flex', gap: 9 }}>
          <span style={{ color: 'var(--brass-600)', flex: 'none', marginTop: 1 }}><Icon name="arrowRight" size={15} stroke={2.2} /></span>
          <span><b>Recommendation.</b> {finding.recommendation}</span>
        </div>
      )}
    </div>
  );
}

function SystemSection({ system, flagged, onFlag, onPhoto }) {
  const worst = SEV_ORDER.find(k => system.findings.some(f => f.severity === k));
  return (
    <section id={`sec-${system.id}`} style={{ scrollMarginTop: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 14, borderBottom: '1px solid var(--line)', marginBottom: 18 }}>
        <span style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--ink-800)', color: 'var(--brass-300)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
          <Icon name={system.ic} size={21} stroke={1.8} />
        </span>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 23, fontWeight: 600, color: 'var(--ink-900)', margin: 0 }}>{system.name}</h3>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--stone-500)', marginTop: 2 }}>{system.code} · {system.findings.length} {system.findings.length === 1 ? 'finding' : 'findings'}</div>
        </div>
        {!worst ? <SevBadge sev="pass" /> : <SevBadge sev={worst} />}
      </div>
      {system.findings.length === 0
        ? <div style={{ fontSize: 14.5, color: 'var(--stone-500)', padding: '4px 2px 8px', display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ color: 'var(--pass)' }}><Icon name="checkCircle" size={17} /></span> No deficiencies observed. System performing as intended.</div>
        : <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {system.findings.map((f) => (
              <FindingCard key={f.id} finding={f} code={`${system.code}.${f.id}`} flagged={flagged.includes(f.uid)} onFlag={() => onFlag(f.uid)} onPhoto={onPhoto} />
            ))}
          </div>}
    </section>
  );
}

function Lightbox({ open, onClose }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(11,31,45,0.8)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'var(--ink-100)', borderRadius: 'var(--radius-lg)', width: 'min(720px, 90vw)', height: 'min(480px, 70vh)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-400)', position: 'relative' }}>
        <div style={{ textAlign: 'center' }}><Icon name="image" size={48} stroke={1.4} style={{ margin: '0 auto' }} /><div style={{ marginTop: 10, fontSize: 13, color: 'var(--stone-500)' }}>Finding photograph</div></div>
        <button onClick={onClose} style={{ position: 'absolute', top: 14, right: 14, width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.9)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-800)' }}><Icon name="x" size={20} /></button>
      </div>
    </div>
  );
}

function RepairBar({ count, onClear, onSubmit, saved }) {
  if (count === 0) return null;
  return (
    <div style={{ position: 'absolute', bottom: 22, left: '50%', transform: 'translateX(-50%)', zIndex: 40, background: 'var(--ink-800)', color: 'var(--fg-on-ink)', borderRadius: 'var(--radius-pill)', boxShadow: 'var(--shadow-lg)', padding: '10px 12px 10px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
      <span style={{ fontSize: 14, fontWeight: 500 }}><b style={{ fontFamily: 'var(--font-mono)' }}>{count}</b> {count === 1 ? 'item' : 'items'} flagged for repair</span>
      <button onClick={onSubmit} style={{ background: 'var(--brass-500)', color: 'var(--fg-on-brass)', border: 'none', borderRadius: 'var(--radius-pill)', padding: '8px 16px', fontSize: 13.5, fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 7 }}>
        {saved ? 'Repair request saved' : 'Build repair request'} <Icon name={saved ? 'checkCircle' : 'arrowRight'} size={16} stroke={2.4} />
      </button>
      <button onClick={onClear} style={{ background: 'none', border: 'none', color: 'rgba(244,241,234,0.6)', cursor: 'pointer', display: 'flex', padding: 4 }}><Icon name="x" size={18} /></button>
    </div>
  );
}

Object.assign(window, { SEV, SEV_ORDER, SevBadge, Sidebar, TopBar, CoverBand, SummaryGrid, FindingCard, SystemSection, Lightbox, RepairBar });
