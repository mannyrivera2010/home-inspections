/* PortalComponents.jsx — client/agent portal dashboard */

const SEVDOT = { hazard: 'var(--defect)', defect: '#C0532B', monitor: 'var(--caution)', info: 'var(--info)' };

function PortalNav({ active, onNav, user }) {
  const items = [
    { id: 'overview', label: 'Overview' },
    { id: 'inspections', label: 'Inspections' },
    { id: 'reports', label: 'Reports' },
    { id: 'invoices', label: 'Invoices' },
    { id: 'documents', label: 'Documents' },
  ];
  return (
    <header style={{ height: 66, flex: 'none', background: 'var(--surface)', borderBottom: '1px solid var(--line)', display: 'flex', alignItems: 'center', padding: '0 26px', gap: 28 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
        <img src="../../assets/seal.svg" width="34" height="34" alt="" />
        <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 17, color: 'var(--ink-900)' }}>The Williams Standard</span>
      </div>
      <nav style={{ display: 'flex', gap: 4, flex: 1 }} className="portal-nav">
        {items.map((i) => {
          const on = active === i.id;
          return (
            <button key={i.id} onClick={() => onNav(i.id)} style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: '8px 14px', borderRadius: 'var(--radius-sm)',
              fontSize: 14.5, fontWeight: on ? 600 : 500, color: on ? 'var(--ink-900)' : 'var(--stone-600)',
              position: 'relative',
            }}>
              {i.label}
              {on && <span style={{ position: 'absolute', left: 14, right: 14, bottom: -13, height: 2, background: 'var(--brass-500)', borderRadius: 2 }} />}
            </button>
          );
        })}
      </nav>
      <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--stone-500)', display: 'flex', position: 'relative' }}>
        <Icon name="bell" size={20} />
        <span style={{ position: 'absolute', top: -2, right: -2, width: 7, height: 7, borderRadius: '50%', background: 'var(--defect)' }} />
      </button>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--ink-800)', color: 'var(--brass-300)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 14 }}>{user.initials}</div>
        <div className="portal-user">
          <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink-900)', lineHeight: 1.1 }}>{user.name}</div>
          <div style={{ fontSize: 11.5, color: 'var(--stone-500)' }}>{user.role}</div>
        </div>
      </div>
    </header>
  );
}

function SectionTitle({ children, action }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 14 }}>
      <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 20, color: 'var(--ink-900)', margin: 0 }}>{children}</h2>
      {action}
    </div>
  );
}

function StatCard({ icon, label, value, accent }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', padding: '18px 20px', boxShadow: 'var(--shadow-xs)', flex: 1 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: accent || 'var(--brass-600)' }}>
        <Icon name={icon} size={18} stroke={1.9} />
        <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--stone-600)' }}>{label}</span>
      </div>
      <div style={{ fontFamily: 'var(--font-serif)', fontSize: 30, fontWeight: 600, color: 'var(--ink-900)', marginTop: 8 }}>{value}</div>
    </div>
  );
}

function NextInspection({ ins }) {
  const [d, mon] = ins.dateParts;
  return (
    <div style={{ background: 'var(--ink-800)', color: 'var(--fg-on-ink)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
      <div style={{ padding: '22px 24px', display: 'flex', gap: 20, alignItems: 'center' }}>
        <div style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 'var(--radius-md)', width: 78, height: 78, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: 30, fontWeight: 600, color: '#fff', lineHeight: 1 }}>{d}</span>
          <span style={{ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--brass-300)', marginTop: 3 }}>{mon}</span>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="tws-eyebrow" style={{ color: 'var(--brass-300)' }}>Next inspection</div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 600, color: '#fff', margin: '5px 0 4px' }}>{ins.address}</div>
          <div style={{ fontSize: 13.5, color: 'rgba(244,241,234,0.7)', display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon name="clock" size={14} /> {ins.time}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon name="user" size={14} /> {ins.inspector}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon name="fileText" size={14} /> {ins.service}</span>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <button className="portal-darkbtn">Reschedule</button>
        <button className="portal-darkbtn" style={{ borderLeft: '1px solid rgba(255,255,255,0.1)' }}>Inspection details</button>
      </div>
    </div>
  );
}

function ReportRow({ r, onView, last }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '15px 4px', borderBottom: last ? 'none' : '1px solid var(--line)' }}>
      <div style={{ width: 40, height: 40, borderRadius: 9, background: 'var(--paper-2)', color: 'var(--ink-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name="fileText" size={19} stroke={1.8} /></div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 600, color: 'var(--ink-900)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.address}</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--stone-500)', marginTop: 2 }}>{r.reportNo} · {r.date}</div>
      </div>
      <div style={{ display: 'flex', gap: 10, marginRight: 6 }}>
        {['hazard', 'defect', 'monitor', 'info'].map(k => r.counts[k] ? (
          <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12.5, color: 'var(--stone-600)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: SEVDOT[k] }} />{r.counts[k]}
          </span>
        ) : null)}
      </div>
      <button onClick={onView} className="portal-link">View report <Icon name="arrowRight" size={15} stroke={2.2} /></button>
    </div>
  );
}

function InvoiceRow({ inv, onPay, last }) {
  const paid = inv.status === 'paid';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '15px 4px', borderBottom: last ? 'none' : '1px solid var(--line)' }}>
      <div style={{ width: 40, height: 40, borderRadius: 9, background: 'var(--paper-2)', color: 'var(--ink-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name="creditCard" size={18} stroke={1.8} /></div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--ink-900)' }}>{inv.address}</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--stone-500)', marginTop: 2 }}>{inv.no} · {inv.date}</div>
      </div>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 600, color: 'var(--ink-900)' }}>{inv.amount}</span>
      {paid
        ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 600, color: '#1d5e3b', background: 'var(--pass-bg)', border: '1px solid var(--pass-border)', borderRadius: 'var(--radius-pill)', padding: '4px 11px' }}><Icon name="check" size={13} stroke={2.6} /> Paid</span>
        : <button onClick={onPay} className="portal-paybtn">Pay now</button>}
    </div>
  );
}

function AgreementCard({ ag, onSign }) {
  const signed = ag.status === 'signed';
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', padding: '16px 18px', boxShadow: 'var(--shadow-xs)', display: 'flex', alignItems: 'center', gap: 13 }}>
      <div style={{ width: 38, height: 38, borderRadius: 9, background: signed ? 'var(--pass-bg)' : 'var(--caution-bg)', color: signed ? 'var(--pass)' : 'var(--caution)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
        <Icon name={signed ? 'checkCircle' : 'penLine'} size={18} stroke={1.9} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-900)' }}>{ag.name}</div>
        <div style={{ fontSize: 12, color: 'var(--stone-500)', marginTop: 1 }}>{ag.address}</div>
      </div>
      {signed
        ? <span style={{ fontSize: 12.5, fontWeight: 600, color: '#1d5e3b' }}>Signed</span>
        : <button onClick={onSign} className="portal-paybtn" style={{ background: 'var(--ink-800)' }}>Review &amp; sign</button>}
    </div>
  );
}

function ActivityItem({ a, last }) {
  const map = { booked: 'calendar', signed: 'penLine', report: 'fileText', paid: 'creditCard' };
  return (
    <div style={{ display: 'flex', gap: 12, paddingBottom: last ? 0 : 16, position: 'relative' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'var(--paper-2)', border: '1px solid var(--line)', color: 'var(--ink-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name={map[a.type]} size={14} stroke={1.9} /></div>
        {!last && <div style={{ width: 1.5, flex: 1, background: 'var(--line)', marginTop: 4 }} />}
      </div>
      <div style={{ paddingTop: 4 }}>
        <div style={{ fontSize: 13.5, color: 'var(--ink-800)', lineHeight: 1.4 }} dangerouslySetInnerHTML={{ __html: a.text }} />
        <div style={{ fontSize: 11.5, color: 'var(--stone-500)', marginTop: 2 }}>{a.time}</div>
      </div>
    </div>
  );
}

function Panel({ title, action, children, pad = true }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', padding: pad ? '18px 20px' : 0 }}>
      {title && <SectionTitle action={action}>{title}</SectionTitle>}
      {children}
    </div>
  );
}

Object.assign(window, { SEVDOT, PortalNav, SectionTitle, StatCard, NextInspection, ReportRow, InvoiceRow, AgreementCard, ActivityItem, Panel });
