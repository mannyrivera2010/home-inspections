/* app.jsx — fetches its report from the Flask API + layout + interactions */

function App() {
  const [report, setReport] = React.useState(null);
  const [error, setError] = React.useState(null);
  const [filter, setFilter] = React.useState(null);
  const [flagged, setFlagged] = React.useState([]);
  const [lightbox, setLightbox] = React.useState(false);
  const [active, setActive] = React.useState(null);
  const [saved, setSaved] = React.useState(false);
  const scrollRef = React.useRef(null);

  // Load the report document from the API (report number injected by the Flask template).
  React.useEffect(() => {
    const no = window.REPORT_NO;
    fetch('/api/reports/' + encodeURIComponent(no))
      .then(r => { if (!r.ok) throw new Error('Report not found'); return r.json(); })
      .then(data => { setReport(data); setActive(data.systems[0] && data.systems[0].id); })
      .catch(e => setError(e.message));
  }, []);

  const jump = (id) => {
    const c = scrollRef.current; const el = c.querySelector('#sec-' + id);
    if (el) c.scrollTo({ top: c.scrollTop + el.getBoundingClientRect().top - c.getBoundingClientRect().top - 12, behavior: 'smooth' });
  };
  const toggleFlag = (uid) => { setSaved(false); setFlagged(prev => prev.includes(uid) ? prev.filter(x => x !== uid) : [...prev, uid]); };

  // Persist the flagged findings as a repair-request document.
  const submitRepairs = () => {
    if (!flagged.length) return;
    fetch('/api/reports/' + encodeURIComponent(window.REPORT_NO) + '/repair-request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ findingUids: flagged }),
    })
      .then(r => { if (!r.ok) throw new Error('Could not save repair request'); return r.json(); })
      .then(() => { setSaved(true); })
      .catch(e => setError(e.message));
  };

  React.useEffect(() => {
    const c = scrollRef.current; if (!c || !report) return;
    const onScroll = () => {
      let cur = report.systems[0].id;
      for (const s of report.systems) {
        const el = c.querySelector('#sec-' + s.id);
        if (el && el.getBoundingClientRect().top - c.getBoundingClientRect().top < 80) cur = s.id;
      }
      setActive(cur);
    };
    c.addEventListener('scroll', onScroll);
    return () => c.removeEventListener('scroll', onScroll);
  }, [report]);

  if (error) return <CenterNote title="Unable to load report" body={error} />;
  if (!report) return <CenterNote title="Loading report…" body={'Fetching ' + (window.REPORT_NO || '') + ' from the document store.'} />;

  const counts = {};
  report.systems.forEach(s => s.findings.forEach(f => { counts[f.severity] = (counts[f.severity] || 0) + 1; }));

  const visible = report.systems.filter(s => !filter || s.findings.some(f => f.severity === filter));

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--paper)' }}>
      <div className="rv-sidebar"><Sidebar report={report} counts={counts} onJump={jump} active={active} /></div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, position: 'relative' }}>
        <TopBar onPrint={() => window.print()} repairCount={flagged.length} onRepairs={submitRepairs} />
        <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto' }}>
          <div style={{ maxWidth: 880, margin: '0 auto', padding: '28px 32px 120px', display: 'flex', flexDirection: 'column', gap: 36 }}>
            <CoverBand report={report} counts={counts} />
            <SummaryGrid counts={counts} filter={filter} onFilter={setFilter} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
              {visible.map(s => {
                const sys = filter ? { ...s, findings: s.findings.filter(f => f.severity === filter) } : s;
                return <SystemSection key={s.id} system={sys} flagged={flagged} onFlag={toggleFlag} onPhoto={() => setLightbox(true)} />;
              })}
            </div>
          </div>
        </div>
        <RepairBar count={flagged.length} onClear={() => setFlagged([])} onSubmit={submitRepairs} saved={saved} />
      </div>
      <Lightbox open={lightbox} onClose={() => setLightbox(false)} />
    </div>
  );
}

// Centered status panel for loading / error states.
function CenterNote({ title, body }) {
  return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--paper)', padding: 24 }}>
      <div style={{ textAlign: 'center', maxWidth: 420 }}>
        <img src="/static/assets/seal.svg" width="64" height="64" alt="" style={{ opacity: 0.9 }} />
        <div className="h3" style={{ marginTop: 16 }}>{title}</div>
        <p style={{ marginTop: 8 }}>{body}</p>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
