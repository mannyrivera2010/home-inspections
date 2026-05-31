/* app.jsx — field app data + navigation state machine */

const SYSTEMS = [
  { id: 'roof',  name: 'Roof & attic', code: 'ROOF-01', ic: 'home' },
  { id: 'struct',name: 'Structure',    code: 'STR-02',  ic: 'ruler' },
  { id: 'elec',  name: 'Electrical',   code: 'ELE-03',  ic: 'zap' },
  { id: 'plumb', name: 'Plumbing',     code: 'PLM-04',  ic: 'droplet' },
  { id: 'hvac',  name: 'HVAC',         code: 'HVC-05',  ic: 'wind' },
  { id: 'ext',   name: 'Exterior',     code: 'EXT-06',  ic: 'shieldCheck' },
  { id: 'found', name: 'Foundation',   code: 'FND-07',  ic: 'ruler' },
  { id: 'int',   name: 'Interior',     code: 'INT-08',  ic: 'home' },
  { id: 'insul', name: 'Insulation',   code: 'INS-09',  ic: 'wind' },
  { id: 'appl',  name: 'Appliances',   code: 'APP-10',  ic: 'zap' },
  { id: 'grnd',  name: 'Grounds',      code: 'GRD-11',  ic: 'mapPin' },
];

const INITIAL_JOBS = [
  { id: 'j1', time: '9:00 AM', address: '412 Cedar Hollow Rd', city: 'Oakdale', type: 'Single-family', sqft: '1,840',
    findings: [
      { systemId: 'roof', status: 'mon', note: 'Granule loss on the south slope consistent with age. Budget for replacement in 3–5 years.' },
      { systemId: 'plumb', status: 'def', note: 'Active drip at the water-heater supply fitting. Recommend evaluation by a licensed plumber.' },
      { systemId: 'struct', status: 'pass', note: 'No deflection or moisture staining observed in accessible framing.' },
    ] },
  { id: 'j2', time: '12:30 PM', address: '88 Marigold Lane', city: 'Oakdale', type: 'Condo', sqft: '1,120', findings: [] },
  { id: 'j3', time: '3:00 PM', address: '2200 Foundry Ave, Ste 4', city: 'Brixton', type: 'Commercial', sqft: '6,400', findings: [] },
];

function FieldApp() {
  const [jobs, setJobs] = React.useState(INITIAL_JOBS);
  const [tab, setTab] = React.useState('today');
  const [screen, setScreen] = React.useState('list'); // list | detail | finding | review
  const [jobId, setJobId] = React.useState(null);
  const [sysId, setSysId] = React.useState(null);
  const [submitted, setSubmitted] = React.useState(false);

  const job = jobs.find(j => j.id === jobId);
  const system = SYSTEMS.find(s => s.id === sysId);

  const openJob = (j) => { setJobId(j.id); setScreen('detail'); };
  const openSystem = (s) => { setSysId(s.id); setScreen('finding'); };

  const saveFinding = (f) => {
    setJobs(prev => prev.map(j => {
      if (j.id !== jobId) return j;
      const rest = j.findings.filter(x => x.systemId !== f.systemId);
      return { ...j, findings: [...rest, f] };
    }));
    setScreen('detail');
  };

  let content;
  if (screen === 'list') content = <JobList jobs={jobs} onOpen={openJob} tab={tab} onTab={setTab} />;
  else if (screen === 'detail') content = <InspectionDetail job={job} systems={SYSTEMS} onBack={() => setScreen('list')} onSystem={openSystem} onReview={() => setScreen('review')} />;
  else if (screen === 'finding') content = <FindingEntry job={job} system={system} existing={job.findings.find(f => f.systemId === sysId)} onBack={() => setScreen('detail')} onSave={saveFinding} />;
  else if (screen === 'review') content = <ReportSummary job={job} systems={SYSTEMS} onBack={() => setScreen('detail')} onSubmit={() => setSubmitted(true)} />;

  return (
    <IOSDevice>
      <div style={{ height: '100%', position: 'relative', background: 'var(--paper)', fontFamily: 'var(--font-sans)' }}>
        {content}
        {submitted && <SubmittedOverlay job={job} onDone={() => { setSubmitted(false); setScreen('list'); }} />}
      </div>
    </IOSDevice>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<FieldApp />);
