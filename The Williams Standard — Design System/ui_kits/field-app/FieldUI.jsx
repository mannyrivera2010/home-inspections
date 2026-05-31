/* FieldUI.jsx — shared primitives for the inspector field app */

const STATUS = {
  pass:   { label: 'Satisfactory', color: 'var(--pass)',    bg: 'var(--pass-bg)',    bd: 'var(--pass-border)',    fg: '#1d5e3b' },
  mon:    { label: 'Monitor',      color: 'var(--caution)',  bg: 'var(--caution-bg)', bd: 'var(--caution-border)', fg: '#8a5e10' },
  def:    { label: 'Defect',       color: 'var(--defect)',   bg: 'var(--defect-bg)',  bd: 'var(--defect-border)',  fg: '#8e2a20' },
  hazard: { label: 'Safety hazard',color: 'var(--defect)',   bg: 'var(--defect-bg)',  bd: 'var(--defect-border)',  fg: '#8e2a20' },
};

function StatusChip({ status, small }) {
  const s = STATUS[status];
  if (!s) return null;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      fontSize: small ? 11.5 : 12.5, fontWeight: 600,
      padding: small ? '3px 9px 3px 7px' : '4px 11px 4px 8px',
      borderRadius: 'var(--radius-pill)', background: s.bg, color: s.fg, border: `1px solid ${s.bd}`,
    }}>
      <span style={{ width: 7, height: 7, borderRadius: '50%', background: s.color }} />
      {s.label}
    </span>
  );
}

function ProgressRing({ value, total, size = 52 }) {
  const r = (size - 7) / 2, c = 2 * Math.PI * r;
  const pct = total ? value / total : 0;
  return (
    <div style={{ position: 'relative', width: size, height: size, flex: 'none' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--line)" strokeWidth="5" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--brass-500)" strokeWidth="5"
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)}
          style={{ transition: 'stroke-dashoffset .4s var(--ease-standard)' }} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 12.5, fontWeight: 600, color: 'var(--ink-800)' }}>
        {value}/{total}
      </div>
    </div>
  );
}

function TopBar({ title, onBack, right, sub }) {
  return (
    <div style={{ padding: '54px 18px 14px', background: 'var(--surface)', borderBottom: '1px solid var(--line)', position: 'sticky', top: 0, zIndex: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: 30 }}>
        {onBack ? (
          <button onClick={onBack} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', color: 'var(--ink-700)', display: 'flex' }}>
            <Icon name="chevronRight" size={24} style={{ transform: 'rotate(180deg)' }} />
          </button>
        ) : (
          <img src="../../assets/logo-mark.svg" width="32" height="32" alt="" style={{ borderRadius: 7 }} />
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 20, color: 'var(--ink-900)', lineHeight: 1.15, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</div>
          {sub && <div style={{ fontSize: 12.5, color: 'var(--stone-500)', marginTop: 1 }}>{sub}</div>}
        </div>
        {right}
      </div>
    </div>
  );
}

function PrimaryBtn({ children, onClick, brass, style = {} }) {
  return (
    <button onClick={onClick} style={{
      width: '100%', fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 16,
      padding: '15px', borderRadius: 'var(--radius-md)', border: 'none', cursor: 'pointer',
      background: brass ? 'var(--brass-500)' : 'var(--ink-800)',
      color: brass ? 'var(--fg-on-brass)' : 'var(--fg-on-ink)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, whiteSpace: 'nowrap',
      transition: 'transform var(--dur-fast)', ...style,
    }}
    onMouseDown={(e)=>e.currentTarget.style.transform='scale(.98)'}
    onMouseUp={(e)=>e.currentTarget.style.transform='scale(1)'}
    onMouseLeave={(e)=>e.currentTarget.style.transform='scale(1)'}>
      {children}
    </button>
  );
}

function TabBar({ active, onChange }) {
  const tabs = [
    { id: 'today', label: 'Today', ic: 'home' },
    { id: 'schedule', label: 'Schedule', ic: 'calendar' },
    { id: 'reports', label: 'Reports', ic: 'fileText' },
    { id: 'profile', label: 'Profile', ic: 'shieldCheck' },
  ];
  return (
    <div style={{ display: 'flex', background: 'rgba(247,243,236,0.92)', backdropFilter: 'blur(10px)', borderTop: '1px solid var(--line)', padding: '8px 8px 26px' }}>
      {tabs.map((t) => (
        <button key={t.id} onClick={() => onChange(t.id)} style={{
          flex: 1, background: 'none', border: 'none', cursor: 'pointer',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
          color: active === t.id ? 'var(--brass-600)' : 'var(--stone-500)',
        }}>
          <Icon name={t.ic} size={23} stroke={active === t.id ? 2.2 : 1.8} />
          <span style={{ fontSize: 11, fontWeight: active === t.id ? 700 : 500 }}>{t.label}</span>
        </button>
      ))}
    </div>
  );
}

Object.assign(window, { STATUS, StatusChip, ProgressRing, TopBar, PrimaryBtn, TabBar });
