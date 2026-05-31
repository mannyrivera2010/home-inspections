/* app.jsx — client portal data + layout + interactions */

const USER = { name: 'Dana Reyes', role: 'Homebuyer', initials: 'DR' };

const NEXT = { address: '88 Marigold Lane', city: 'Oakdale', date: '12 May', dateParts: ['12', 'May'], time: '9:00 AM', inspector: 'M. Alvarez', service: "Buyer's inspection" };

const INSPECTIONS = [
  { id: 'i1', address: '88 Marigold Lane', date: '12 May 2026', time: '9:00 AM', inspector: 'M. Alvarez', service: "Buyer's inspection", status: 'scheduled' },
  { id: 'i2', address: '412 Cedar Hollow Rd', date: '03 May 2026', time: '9:00 AM', inspector: 'M. Alvarez', service: "Buyer's inspection", status: 'completed', reportNo: 'TWS-2261' },
  { id: 'i3', address: '77 Birchwood Ct', date: '18 Apr 2026', time: '1:30 PM', inspector: 'J. Okafor', service: 'Pre-listing', status: 'completed', reportNo: 'TWS-2199' },
];

const REPORTS = [
  { address: '412 Cedar Hollow Rd', reportNo: 'TWS-2261', date: '03 May 2026', counts: { hazard: 1, defect: 2, monitor: 3, info: 1 }, live: true },
  { address: '77 Birchwood Ct', reportNo: 'TWS-2199', date: '18 Apr 2026', counts: { defect: 1, monitor: 2 } },
];

function App() {
  const [tab, setTab] = React.useState('overview');
  const [invoices, setInvoices] = React.useState([
    { id: 'v1', no: 'INV-2261', address: '88 Marigold Lane', amount: '$489.00', amt: 489, status: 'due', date: 'Due 12 May' },
    { id: 'v2', no: 'INV-2199', address: '412 Cedar Hollow Rd', amount: '$489.00', amt: 489, status: 'paid', date: 'Paid 02 May' },
  ]);
  const [agreements, setAgreements] = React.useState([
    { id: 'a1', name: 'Inspection Agreement', address: '88 Marigold Lane', status: 'pending' },
    { id: 'a2', name: 'Inspection Agreement', address: '412 Cedar Hollow Rd', status: 'signed' },
  ]);
  const activity = [
    { type: 'report', text: 'Your report for <b>412 Cedar Hollow Rd</b> was published.', time: '3 May · 4:12 PM' },
    { type: 'paid', text: 'Payment of <b>$489.00</b> received for INV-2199.', time: '2 May · 9:30 AM' },
    { type: 'signed', text: 'You signed the agreement for <b>412 Cedar Hollow Rd</b>.', time: '1 May · 8:02 PM' },
    { type: 'booked', text: 'Inspection booked for <b>88 Marigold Lane</b>.', time: '28 Apr · 2:15 PM' },
  ];

  const balance = invoices.filter(i => i.status === 'due').reduce((s, i) => s + i.amt, 0);
  const pay = (id) => setInvoices(prev => prev.map(i => i.id === id ? { ...i, status: 'paid', date: 'Paid just now' } : i));
  const sign = (id) => setAgreements(prev => prev.map(a => a.id === id ? { ...a, status: 'signed' } : a));
  const viewReport = (r) => window.open('../report-viewer/index.html', '_blank');

  const wrap = { maxWidth: 1120, margin: '0 auto', padding: '28px 32px 56px' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', background: 'var(--paper)' }}>
      <PortalNav active={tab} onNav={setTab} user={USER} />
      <div style={{ flex: 1, overflowY: 'auto' }}>

        {tab === 'overview' && (
          <div style={wrap}>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 30, color: 'var(--ink-900)', margin: '0 0 4px' }}>Welcome back, Dana</h1>
            <p style={{ fontSize: 15, color: 'var(--stone-600)', margin: '0 0 22px' }}>Here's where your inspections stand.</p>
            <div style={{ display: 'flex', gap: 14, marginBottom: 26 }} className="stat-row">
              <StatCard icon="calendar" label="Upcoming" value="1" />
              <StatCard icon="fileText" label="Reports ready" value="2" />
              <StatCard icon="creditCard" label="Balance due" value={`$${balance}`} accent={balance ? 'var(--defect)' : 'var(--pass)'} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.55fr 1fr', gap: 22, alignItems: 'start' }} className="ov-grid">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                <NextInspection ins={NEXT} />
                <Panel title="Recent reports" action={<button onClick={() => setTab('reports')} className="portal-link">All reports <Icon name="arrowRight" size={14} stroke={2.2} /></button>}>
                  <div>{REPORTS.map((r, i) => <ReportRow key={r.reportNo} r={r} onView={() => viewReport(r)} last={i === REPORTS.length - 1} />)}</div>
                </Panel>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                <div>
                  <SectionTitle>Action needed</SectionTitle>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {agreements.filter(a => a.status === 'pending').map(a => <AgreementCard key={a.id} ag={a} onSign={() => sign(a.id)} />)}
                    {invoices.filter(i => i.status === 'due').map(i => (
                      <div key={i.id} style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', padding: '16px 18px', boxShadow: 'var(--shadow-xs)', display: 'flex', alignItems: 'center', gap: 13 }}>
                        <div style={{ width: 38, height: 38, borderRadius: 9, background: 'var(--defect-bg)', color: 'var(--defect)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name="creditCard" size={18} stroke={1.9} /></div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-900)' }}>{i.amount} due</div>
                          <div style={{ fontSize: 12, color: 'var(--stone-500)' }}>{i.address}</div>
                        </div>
                        <button onClick={() => pay(i.id)} className="portal-paybtn">Pay now</button>
                      </div>
                    ))}
                  </div>
                </div>
                <Panel title="Activity">
                  <div>{activity.map((a, i) => <ActivityItem key={i} a={a} last={i === activity.length - 1} />)}</div>
                </Panel>
              </div>
            </div>
          </div>
        )}

        {tab === 'inspections' && (
          <div style={wrap}>
            <SectionTitle>Inspections</SectionTitle>
            <Panel pad={false}>
              <div style={{ padding: '4px 20px' }}>
                {INSPECTIONS.map((ins, i) => (
                  <div key={ins.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 4px', borderBottom: i === INSPECTIONS.length - 1 ? 'none' : '1px solid var(--line)' }}>
                    <div style={{ width: 42, height: 42, borderRadius: 9, background: 'var(--paper-2)', color: 'var(--ink-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name="home" size={20} stroke={1.8} /></div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16.5, fontWeight: 600, color: 'var(--ink-900)' }}>{ins.address}</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--stone-500)', marginTop: 2 }}>{ins.date} · {ins.time} · {ins.inspector}</div>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 700, padding: '4px 11px', borderRadius: 'var(--radius-pill)', whiteSpace: 'nowrap',
                      background: ins.status === 'completed' ? 'var(--pass-bg)' : 'var(--info-bg)', color: ins.status === 'completed' ? '#1d5e3b' : '#235167',
                      border: `1px solid ${ins.status === 'completed' ? 'var(--pass-border)' : 'var(--info-border)'}` }}>{ins.status === 'completed' ? 'Completed' : 'Scheduled'}</span>
                    {ins.reportNo
                      ? <button onClick={() => viewReport(ins)} className="portal-link">View report <Icon name="arrowRight" size={15} stroke={2.2} /></button>
                      : <span style={{ width: 96 }} />}
                  </div>
                ))}
              </div>
            </Panel>
          </div>
        )}

        {tab === 'reports' && (
          <div style={wrap}>
            <SectionTitle>Reports</SectionTitle>
            <Panel><div>{REPORTS.map((r, i) => <ReportRow key={r.reportNo} r={r} onView={() => viewReport(r)} last={i === REPORTS.length - 1} />)}</div></Panel>
          </div>
        )}

        {tab === 'invoices' && (
          <div style={wrap}>
            <SectionTitle action={<span style={{ fontSize: 14, color: 'var(--stone-600)' }}>Balance due <b style={{ fontFamily: 'var(--font-mono)', color: balance ? 'var(--defect)' : 'var(--pass)' }}>${balance}.00</b></span>}>Invoices</SectionTitle>
            <Panel><div>{invoices.map((inv, i) => <InvoiceRow key={inv.id} inv={inv} onPay={() => pay(inv.id)} last={i === invoices.length - 1} />)}</div></Panel>
          </div>
        )}

        {tab === 'documents' && (
          <div style={wrap}>
            <SectionTitle>Documents &amp; agreements</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {agreements.map(a => <AgreementCard key={a.id} ag={a} onSign={() => sign(a.id)} />)}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
