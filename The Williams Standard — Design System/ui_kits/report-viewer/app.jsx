/* app.jsx — report data + layout + interactions */

const REPORT = {
  address: '412 Cedar Hollow Rd',
  city: 'Oakdale', type: 'Single-family', sqft: '1,840', year: '1996',
  reportNo: 'TWS-2261', date: '03 May 2026', inspector: 'M. Alvarez', license: 'HI-44912',
  weather: '61°F, clear',
  systems: [
    { id: 'roof', name: 'Roof & attic', code: 'ROOF-01', ic: 'home', findings: [
      { id: 1, uid: 'r1', severity: 'monitor', title: 'Asphalt shingle wear', location: 'South-facing slope', photos: 2,
        narrative: 'Granule loss consistent with the age of the roof covering. No active leaks observed at time of inspection.',
        recommendation: 'Budget for replacement within 3–5 years and monitor for leaks after major storms.' },
      { id: 2, uid: 'r2', severity: 'defect', title: 'Damaged plumbing vent boot', location: 'Rear roof penetration', photos: 1,
        narrative: 'The rubber boot at the plumbing vent has cracked and is no longer sealing. This is a common entry point for water.',
        recommendation: 'Have a roofing contractor replace the vent boot to prevent moisture intrusion.' },
    ]},
    { id: 'struct', name: 'Structure', code: 'STR-02', ic: 'ruler', findings: [] },
    { id: 'elec', name: 'Electrical', code: 'ELE-03', ic: 'zap', findings: [
      { id: 1, uid: 'e1', severity: 'hazard', title: 'Open ground at kitchen outlets', location: 'Kitchen — north wall', photos: 2,
        narrative: 'Two receptacles near the sink tested with an open ground and are not GFCI-protected. This is a shock hazard in a wet location.',
        recommendation: 'A licensed electrician should add GFCI protection and correct the grounding before occupancy.' },
      { id: 2, uid: 'e2', severity: 'info', title: 'Panel manufacturer note', location: 'Garage — main panel', photos: 1,
        narrative: 'The main service panel is a brand with a mixed reliability history. It was operating normally at inspection.',
        recommendation: 'No action required now; note for future planning.' },
    ]},
    { id: 'plumb', name: 'Plumbing', code: 'PLM-04', ic: 'droplet', findings: [
      { id: 1, uid: 'p1', severity: 'defect', title: 'Active drip at water heater', location: 'Utility closet', photos: 2,
        narrative: 'A slow drip is present at the cold-water supply fitting above the water heater. Minor corrosion staining is visible on the tank top.',
        recommendation: 'Have a licensed plumber evaluate and repair the connection to prevent further corrosion.' },
    ]},
    { id: 'hvac', name: 'HVAC', code: 'HVC-05', ic: 'wind', findings: [
      { id: 1, uid: 'h1', severity: 'monitor', title: 'HVAC system near end of service life', location: 'Exterior condenser', photos: 1,
        narrative: 'The condensing unit is approximately 16 years old and cooled adequately during the inspection. Average service life is 15–20 years.',
        recommendation: 'Continue routine servicing and budget for eventual replacement.' },
    ]},
    { id: 'ext', name: 'Exterior', code: 'EXT-06', ic: 'shieldCheck', findings: [
      { id: 1, uid: 'x1', severity: 'monitor', title: 'Grading slopes toward foundation', location: 'Northeast corner', photos: 1,
        narrative: 'Soil grading directs surface water toward the foundation wall, which can contribute to moisture intrusion over time.',
        recommendation: 'Re-grade to slope away from the home and extend downspouts at least 4 ft from the wall.' },
    ]},
    { id: 'int', name: 'Interior', code: 'INT-07', ic: 'home', findings: [] },
    { id: 'grnd', name: 'Grounds', code: 'GRD-08', ic: 'mapPin', findings: [] },
  ],
};

function App() {
  const [filter, setFilter] = React.useState(null);
  const [flagged, setFlagged] = React.useState([]);
  const [lightbox, setLightbox] = React.useState(false);
  const [active, setActive] = React.useState(REPORT.systems[0].id);
  const scrollRef = React.useRef(null);

  const counts = {};
  REPORT.systems.forEach(s => s.findings.forEach(f => { counts[f.severity] = (counts[f.severity] || 0) + 1; }));

  const jump = (id) => {
    const c = scrollRef.current; const el = c.querySelector('#sec-' + id);
    if (el) c.scrollTo({ top: c.scrollTop + el.getBoundingClientRect().top - c.getBoundingClientRect().top - 12, behavior: 'smooth' });
  };
  const toggleFlag = (uid) => setFlagged(prev => prev.includes(uid) ? prev.filter(x => x !== uid) : [...prev, uid]);

  React.useEffect(() => {
    const c = scrollRef.current; if (!c) return;
    const onScroll = () => {
      let cur = REPORT.systems[0].id;
      for (const s of REPORT.systems) {
        const el = c.querySelector('#sec-' + s.id);
        if (el && el.getBoundingClientRect().top - c.getBoundingClientRect().top < 80) cur = s.id;
      }
      setActive(cur);
    };
    c.addEventListener('scroll', onScroll);
    return () => c.removeEventListener('scroll', onScroll);
  }, []);

  const visible = REPORT.systems.filter(s => !filter || s.findings.some(f => f.severity === filter));

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--paper)' }}>
      <div className="rv-sidebar"><Sidebar report={REPORT} counts={counts} onJump={jump} active={active} /></div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, position: 'relative' }}>
        <TopBar onPrint={() => {}} repairCount={flagged.length} onRepairs={() => {}} />
        <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto' }}>
          <div style={{ maxWidth: 880, margin: '0 auto', padding: '28px 32px 120px', display: 'flex', flexDirection: 'column', gap: 36 }}>
            <CoverBand report={REPORT} counts={counts} />
            <SummaryGrid counts={counts} filter={filter} onFilter={setFilter} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
              {visible.map(s => {
                const sys = filter ? { ...s, findings: s.findings.filter(f => f.severity === filter) } : s;
                return <SystemSection key={s.id} system={sys} flagged={flagged} onFlag={toggleFlag} onPhoto={() => setLightbox(true)} />;
              })}
            </div>
          </div>
        </div>
        <RepairBar count={flagged.length} onClear={() => setFlagged([])} />
      </div>
      <Lightbox open={lightbox} onClose={() => setLightbox(false)} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
