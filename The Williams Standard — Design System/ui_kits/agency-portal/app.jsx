/* app.jsx — agency/brokerage portal: role-based access */

const INSPECTIONS = [
  { id: 'n1', address: '412 Cedar Hollow Rd', client: 'D. Reyes',  agent: 'Marcus Lee', team: 'Coastal', date: '03 May', status: 'completed', report: true },
  { id: 'n2', address: '88 Marigold Lane',    client: 'A. Cole',   agent: 'Marcus Lee', team: 'Coastal', date: '12 May', status: 'scheduled' },
  { id: 'n3', address: '77 Birchwood Ct',     client: 'P. Soto',   agent: 'Dana Kim',   team: 'Coastal', date: '18 Apr', status: 'completed', report: true },
  { id: 'n4', address: '19 Harbor View Dr',   client: 'M. Iqbal',  agent: 'Priya Shah', team: 'Coastal', date: '22 Apr', status: 'completed', report: true },
  { id: 'n5', address: '2200 Foundry Ave',    client: 'Brixton Co',agent: 'Tom Okafor', team: 'Metro',   date: '14 May', status: 'scheduled' },
  { id: 'n6', address: '5 Linden Way',        client: 'R. Vogel',  agent: 'Sara Nguyen',team: 'Metro',   date: '09 Apr', status: 'completed', report: true },
];

const INITIAL_MEMBERS = [
  { id: 'm0', name: 'Jordan Vance', initials: 'JV', email: 'jordan@harborvance.co', role: 'broker', team: 'All',     inspections: 0,  status: 'active' },
  { id: 'm1', name: 'Priya Shah',   initials: 'PS', email: 'priya@harborvance.co',  role: 'lead',   team: 'Coastal', inspections: 14, status: 'active' },
  { id: 'm2', name: 'Marcus Lee',   initials: 'ML', email: 'marcus@harborvance.co', role: 'agent',  team: 'Coastal', inspections: 9,  status: 'active' },
  { id: 'm3', name: 'Dana Kim',     initials: 'DK', email: 'dana@harborvance.co',   role: 'agent',  team: 'Coastal', inspections: 7,  status: 'active' },
  { id: 'm4', name: 'Tom Okafor',   initials: 'TO', email: 'tom@harborvance.co',    role: 'lead',   team: 'Metro',   inspections: 11, status: 'active' },
  { id: 'm5', name: 'Sara Nguyen',  initials: 'SN', email: 'sara@harborvance.co',   role: 'agent',  team: 'Metro',   inspections: 6,  status: 'active' },
];

function App() {
  const [role, setRole] = React.useState('broker');
  const [tab, setTab] = React.useState('overview');
  const [members, setMembers] = React.useState(INITIAL_MEMBERS);
  const can = CAN[role];
  const me = IDENTITY[role];

  const nav = [
    { id: 'overview', label: 'Overview', ic: 'building' },
    { id: 'inspections', label: 'Inspections', ic: 'home' },
    { id: 'reports', label: 'Reports', ic: 'fileText' },
    { id: 'team', label: 'Team', ic: 'users' },
    ...(can.billing ? [{ id: 'billing', label: 'Billing', ic: 'creditCard' }] : []),
  ];
  React.useEffect(() => { if (!nav.some(n => n.id === tab)) setTab('overview'); }, [role]);

  // scope data by role
  const scopedIns = role === 'broker' ? INSPECTIONS
    : role === 'lead' ? INSPECTIONS.filter(i => i.team === me.team)
    : INSPECTIONS.filter(i => i.agent === me.name);
  const scopedMembers = role === 'broker' ? members : members.filter(m => m.team === me.team || m.role === 'broker');

  const changeRole = (id, r) => setMembers(prev => prev.map(m => m.id === id ? { ...m, role: r } : m));
  const removeMember = (id) => setMembers(prev => prev.filter(m => m.id !== id));
  const invite = () => setMembers(prev => [...prev, { id: 'i' + Date.now(), name: 'Pending invite', initials: '—', email: 'invitee@email.com', role: 'agent', team: me.team || 'Coastal', inspections: 0, status: 'invited' }]);

  const reports = scopedIns.filter(i => i.report);
  const wrap = { maxWidth: 1000, margin: '0 auto', padding: '26px 30px 56px' };
  const pageTitle = { overview: 'Overview', inspections: 'Inspections', reports: 'Reports', team: 'Team & roles', billing: 'Billing' }[tab];

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--paper)' }}>
      <div className="ag-rail"><Sidebar nav={nav} active={tab} onNav={setTab} role={role} /></div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{ height: 62, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 26px', background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 19, fontWeight: 600, color: 'var(--ink-900)', margin: 0 }}>{pageTitle}</h1>
            <ScopeChip role={role} />
          </div>
          <RoleSwitcher role={role} onRole={setRole} />
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          <div style={wrap}>

            {tab === 'overview' && (
              <div>
                <div style={{ display: 'flex', gap: 14, marginBottom: 24 }} className="ag-stats">
                  {role === 'agent'
                    ? <>
                        <StatCard icon="home" label="Your inspections" value={scopedIns.length} />
                        <StatCard icon="fileText" label="Reports ready" value={reports.length} />
                        <StatCard icon="calendar" label="Upcoming" value={scopedIns.filter(i => i.status === 'scheduled').length} accent="var(--info)" />
                      </>
                    : <>
                        <StatCard icon="users" label={role === 'lead' ? 'Team agents' : 'Active members'} value={scopedMembers.filter(m => m.status === 'active').length} />
                        <StatCard icon="home" label={role === 'lead' ? 'Team inspections' : 'All inspections'} value={scopedIns.length} />
                        <StatCard icon="fileText" label="Reports ready" value={reports.length} />
                      </>}
                </div>
                <SectionTitle action={<button onClick={() => setTab('inspections')} className="ag-link">View all <Icon name="arrowRight" size={14} stroke={2.2} /></button>}>Recent inspections</SectionTitle>
                <Panel>{scopedIns.slice(0, 4).map((i, idx) => <InsRow key={i.id} i={i} showAgent={role !== 'agent'} last={idx === Math.min(4, scopedIns.length) - 1} />)}</Panel>
              </div>
            )}

            {tab === 'inspections' && (
              <Panel>{scopedIns.map((i, idx) => <InsRow key={i.id} i={i} showAgent={role !== 'agent'} last={idx === scopedIns.length - 1} />)}</Panel>
            )}

            {tab === 'reports' && (
              <Panel>{reports.map((i, idx) => <InsRow key={i.id} i={i} showAgent={role !== 'agent'} report last={idx === reports.length - 1} />)}</Panel>
            )}

            {tab === 'team' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <div>
                  <SectionTitle action={can.invite
                    ? <button onClick={invite} className="ag-invite"><Icon name="userPlus" size={15} stroke={2} /> Invite agent</button>
                    : null}>{role === 'agent' ? 'Team directory' : 'Manage team'}</SectionTitle>
                  {role === 'agent' && <div style={{ marginBottom: 14 }}><LockedNote>You can view your team, but only Team Leads and the Managing Broker can invite, remove, or change roles.</LockedNote></div>}
                  <Panel>
                    {scopedMembers.map((m, idx) => (
                      <MemberRow key={m.id} m={m} can={{ changeRole: can.changeRole, manageTeam: can.manageTeam && m.role !== 'broker' }} onChangeRole={changeRole} onRemove={removeMember} last={idx === scopedMembers.length - 1} />
                    ))}
                  </Panel>
                </div>
                <div>
                  <SectionTitle>What each role can do</SectionTitle>
                  <PermissionMatrix />
                </div>
              </div>
            )}

            {tab === 'billing' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div style={{ display: 'flex', gap: 14 }} className="ag-stats">
                  <StatCard icon="users" label="Seats used" value={`${members.filter(m=>m.status==='active').length} / 12`} />
                  <StatCard icon="creditCard" label="Plan" value="Brokerage" />
                  <StatCard icon="dollarSign" label="Monthly" value="$2,940" accent="var(--ink-700)" />
                </div>
                <Panel>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 4px' }}>
                    <div><div style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--ink-900)' }}>Brokerage plan · annual</div><div style={{ fontSize: 12.5, color: 'var(--stone-500)' }}>Volume rate across all teams · renews 01 Jan 2027</div></div>
                    <button className="ag-invite" style={{ background: 'var(--ink-800)' }}>Manage plan</button>
                  </div>
                </Panel>
                <LockedNote>Billing is visible to the Managing Broker only. Switch roles to see access change.</LockedNote>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

function InsRow({ i, showAgent, report, last }) {
  const done = i.status === 'completed';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 4px', borderBottom: last ? 'none' : '1px solid var(--line)' }}>
      <div style={{ width: 40, height: 40, borderRadius: 9, background: 'var(--paper-2)', color: 'var(--ink-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name={report ? 'fileText' : 'home'} size={19} stroke={1.8} /></div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 600, color: 'var(--ink-900)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{i.address}</div>
        <div style={{ fontSize: 12.5, color: 'var(--stone-500)', marginTop: 1 }}>Client: {i.client}{showAgent && ` · ${i.agent} · ${i.team}`}</div>
      </div>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--stone-600)' }}>{i.date}</span>
      {report
        ? <button onClick={() => window.open('../report-viewer/index.html', '_blank')} className="ag-link">View report <Icon name="arrowRight" size={15} stroke={2.2} /></button>
        : <span style={{ fontSize: 12, fontWeight: 700, padding: '4px 11px', borderRadius: 'var(--radius-pill)', whiteSpace: 'nowrap', background: done ? 'var(--pass-bg)' : 'var(--info-bg)', color: done ? '#1d5e3b' : '#235167', border: `1px solid ${done ? 'var(--pass-border)' : 'var(--info-border)'}` }}>{done ? 'Completed' : 'Scheduled'}</span>}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
