/* AgencyComponents.jsx — brokerage team portal with role-based access */

const ROLES = {
  broker: { id: 'broker', label: 'Managing Broker', tier: 'Admin', color: 'var(--brass-600)', bg: 'var(--brass-100)', bd: 'var(--brass-300)', scope: 'Entire brokerage' },
  lead:   { id: 'lead',   label: 'Team Lead',       tier: 'Broker', color: 'var(--info)',      bg: 'var(--info-bg)',   bd: 'var(--info-border)',  scope: 'Coastal team' },
  agent:  { id: 'agent',  label: 'Agent',           tier: 'Realtor',color: '#1d5e3b',          bg: 'var(--pass-bg)',   bd: 'var(--pass-border)',  scope: 'Your clients' },
};
// who you are when "viewing as" each role
const IDENTITY = {
  broker: { name: 'Jordan Vance', initials: 'JV', team: null },
  lead:   { name: 'Priya Shah',   initials: 'PS', team: 'Coastal' },
  agent:  { name: 'Marcus Lee',   initials: 'ML', team: 'Coastal' },
};
// capability gates per role
const CAN = {
  broker: { billing: true, manageTeam: 'all',  changeRole: true,  invite: true },
  lead:   { billing: false, manageTeam: 'team', changeRole: false, invite: true },
  agent:  { billing: false, manageTeam: false,  changeRole: false, invite: false },
};

function RolePill({ role, small }) {
  const r = ROLES[role];
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: small ? 11.5 : 12.5, fontWeight: 600, padding: small ? '3px 9px' : '4px 11px', borderRadius: 'var(--radius-pill)', background: r.bg, color: r.color, border: `1px solid ${r.bd}`, whiteSpace: 'nowrap' }}>
      <Icon name={role === 'broker' ? 'shieldCheck' : role === 'lead' ? 'users' : 'user'} size={small ? 12 : 13} stroke={2} />{r.label}
    </span>
  );
}

function RoleSwitcher({ role, onRole }) {
  const [open, setOpen] = React.useState(false);
  const r = ROLES[role];
  return (
    <div style={{ position: 'relative' }}>
      <button onClick={() => setOpen(o => !o)} style={{ display: 'flex', alignItems: 'center', gap: 9, background: 'var(--surface)', border: '1px solid var(--line-2)', borderRadius: 'var(--radius-md)', padding: '7px 11px', cursor: 'pointer' }}>
        <span style={{ fontSize: 11, color: 'var(--stone-500)', fontWeight: 600 }}>Viewing as</span>
        <RolePill role={role} small />
        <Icon name="chevronsUpDown" size={14} style={{ color: 'var(--stone-500)' }} />
      </button>
      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 30 }} />
          <div style={{ position: 'absolute', top: 'calc(100% + 6px)', right: 0, zIndex: 31, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)', width: 256, overflow: 'hidden', padding: 6 }}>
            <div style={{ fontSize: 10.5, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--stone-500)', fontWeight: 600, padding: '8px 10px 6px' }}>Switch role (demo)</div>
            {Object.values(ROLES).map(o => {
              const on = o.id === role;
              return (
                <button key={o.id} onClick={() => { onRole(o.id); setOpen(false); }} style={{ width: '100%', textAlign: 'left', cursor: 'pointer', border: 'none', background: on ? 'var(--paper-2)' : 'transparent', borderRadius: 'var(--radius-sm)', padding: '9px 10px', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 30, height: 30, borderRadius: 7, background: o.bg, color: o.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name={o.id === 'broker' ? 'shieldCheck' : o.id === 'lead' ? 'users' : 'user'} size={16} stroke={1.9} /></span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink-900)' }}>{o.label}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--stone-500)' }}>{IDENTITY[o.id].name} · sees {o.scope.toLowerCase()}</div>
                  </div>
                  {on && <Icon name="check" size={16} style={{ color: 'var(--brass-600)' }} stroke={2.4} />}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

function Sidebar({ nav, active, onNav, role }) {
  const id = IDENTITY[role];
  return (
    <aside style={{ width: 244, flex: 'none', background: 'var(--surface)', borderRight: '1px solid var(--line)', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '18px 18px 16px', borderBottom: '1px solid var(--line)', display: 'flex', alignItems: 'center', gap: 11 }}>
        <img src="../../assets/seal.svg" width="34" height="34" alt="" />
        <div><div style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 15, color: 'var(--ink-900)', lineHeight: 1.05 }}>Harbor &amp; Vance</div>
        <div style={{ fontSize: 11, color: 'var(--stone-500)' }}>Realty · Partner</div></div>
      </div>
      <nav style={{ padding: 12, flex: 1 }}>
        {nav.map(n => {
          const on = active === n.id;
          return (
            <button key={n.id} onClick={() => onNav(n.id)} style={{ width: '100%', textAlign: 'left', cursor: 'pointer', border: 'none', background: on ? 'var(--paper-2)' : 'transparent', borderRadius: 'var(--radius-sm)', padding: '10px 11px', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 11, color: on ? 'var(--ink-900)' : 'var(--stone-600)', position: 'relative' }}>
              {on && <span style={{ position: 'absolute', left: 0, top: 8, bottom: 8, width: 3, borderRadius: 3, background: 'var(--brass-500)' }} />}
              <Icon name={n.ic} size={18} stroke={on ? 2 : 1.8} style={{ color: on ? 'var(--brass-600)' : 'var(--stone-500)' }} />
              <span style={{ fontSize: 14, fontWeight: on ? 600 : 500 }}>{n.label}</span>
            </button>
          );
        })}
      </nav>
      <div style={{ padding: 14, borderTop: '1px solid var(--line)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--ink-800)', color: 'var(--brass-300)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 13 }}>{id.initials}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-900)', whiteSpace: 'nowrap' }}>{id.name}</div>
          <div style={{ fontSize: 11, color: 'var(--stone-500)' }}>{ROLES[role].label}</div>
        </div>
      </div>
    </aside>
  );
}

function ScopeChip({ role }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 12.5, color: 'var(--stone-600)', background: 'var(--paper-2)', border: '1px solid var(--line)', borderRadius: 'var(--radius-pill)', padding: '5px 13px' }}>
      <Icon name="building" size={14} style={{ color: 'var(--brass-600)' }} /> Showing: <b style={{ color: 'var(--ink-800)' }}>{ROLES[role].scope}</b>
    </span>
  );
}

function StatCard({ icon, label, value, accent }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', padding: '16px 18px', boxShadow: 'var(--shadow-xs)', flex: 1 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: accent || 'var(--brass-600)' }}>
        <Icon name={icon} size={17} stroke={1.9} /><span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--stone-600)' }}>{label}</span>
      </div>
      <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 600, color: 'var(--ink-900)', marginTop: 6 }}>{value}</div>
    </div>
  );
}

function MemberRow({ m, can, onChangeRole, onRemove, last }) {
  const invited = m.status === 'invited';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 4px', borderBottom: last ? 'none' : '1px solid var(--line)', opacity: invited ? 0.72 : 1 }}>
      <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--paper-2)', color: 'var(--ink-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 14, flex: 'none' }}>{m.initials}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--ink-900)' }}>{m.name} {invited && <span style={{ fontSize: 11, color: 'var(--stone-500)', fontWeight: 500 }}>· invited</span>}</div>
        <div style={{ fontSize: 12.5, color: 'var(--stone-500)' }}>{m.email}</div>
      </div>
      <span style={{ fontSize: 12.5, color: 'var(--stone-600)', width: 88 }}>{m.team} team</span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--stone-600)', width: 64, textAlign: 'right' }}>{m.inspections} insp.</span>
      <div style={{ width: 150, display: 'flex', justifyContent: 'flex-end' }}>
        {can.changeRole && !invited
          ? <select value={m.role} onChange={(e) => onChangeRole(m.id, e.target.value)} style={{ fontFamily: 'var(--font-sans)', fontSize: 12.5, fontWeight: 600, color: ROLES[m.role].color, background: ROLES[m.role].bg, border: `1px solid ${ROLES[m.role].bd}`, borderRadius: 'var(--radius-pill)', padding: '5px 10px', cursor: 'pointer' }}>
              {Object.values(ROLES).map(o => <option key={o.id} value={o.id} style={{ color: 'var(--ink-900)', background: '#fff' }}>{o.label}</option>)}
            </select>
          : <RolePill role={m.role} small />}
      </div>
      <div style={{ width: 32, display: 'flex', justifyContent: 'center' }}>
        {can.manageTeam && (
          <button onClick={() => onRemove(m.id)} title="Remove" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--stone-400)', padding: 5, display: 'flex' }}
            onMouseEnter={(e)=>e.currentTarget.style.color='var(--defect)'} onMouseLeave={(e)=>e.currentTarget.style.color='var(--stone-400)'}><Icon name="trash" size={15} /></button>
        )}
      </div>
    </div>
  );
}

function PermissionMatrix() {
  const caps = [
    { k: 'View own clients & reports', agent: 1, lead: 1, broker: 1 },
    { k: 'View entire team', agent: 0, lead: 1, broker: 1 },
    { k: 'View all brokerage data', agent: 0, lead: 0, broker: 1 },
    { k: 'Invite & manage agents', agent: 0, lead: 1, broker: 1 },
    { k: 'Assign & change roles', agent: 0, lead: 0, broker: 1 },
    { k: 'Manage billing & plan', agent: 0, lead: 0, broker: 1 },
  ];
  const cell = (v) => v
    ? <span style={{ color: 'var(--pass)', display: 'flex', justifyContent: 'center' }}><Icon name="check" size={17} stroke={2.6} /></span>
    : <span style={{ color: 'var(--stone-400)', display: 'flex', justifyContent: 'center' }}><Icon name="lock" size={14} /></span>;
  const head = { padding: '10px 12px', fontSize: 11.5, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--stone-500)', fontWeight: 700, textAlign: 'center' };
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr style={{ borderBottom: '1px solid var(--line)', background: 'var(--paper)' }}>
          <th style={{ ...head, textAlign: 'left', fontWeight: 700 }}>Permission</th>
          <th style={head}>Agent</th><th style={head}>Team Lead</th><th style={head}>Managing Broker</th>
        </tr></thead>
        <tbody>
          {caps.map((c, i) => (
            <tr key={c.k} style={{ borderBottom: i === caps.length - 1 ? 'none' : '1px solid var(--line)' }}>
              <td style={{ padding: '12px', fontSize: 13.5, color: 'var(--ink-800)' }}>{c.k}</td>
              <td style={{ padding: '12px' }}>{cell(c.agent)}</td>
              <td style={{ padding: '12px', background: 'var(--paper)' }}>{cell(c.lead)}</td>
              <td style={{ padding: '12px' }}>{cell(c.broker)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LockedNote({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--paper-2)', border: '1px dashed var(--line-2)', borderRadius: 'var(--radius-md)', padding: '16px 18px', color: 'var(--stone-600)' }}>
      <span style={{ color: 'var(--stone-500)' }}><Icon name="lock" size={18} /></span>
      <span style={{ fontSize: 13.5 }}>{children}</span>
    </div>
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
function Panel({ children }) {
  return <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', padding: '8px 20px' }}>{children}</div>;
}

Object.assign(window, { ROLES, IDENTITY, CAN, RolePill, RoleSwitcher, Sidebar, ScopeChip, StatCard, MemberRow, PermissionMatrix, LockedNote, SectionTitle, Panel });
