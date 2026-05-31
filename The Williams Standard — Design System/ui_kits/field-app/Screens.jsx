/* Screens.jsx — JobList (Today) and InspectionDetail (systems checklist) */

function JobCard({ job, onOpen }) {
  const inProg = job.findings && job.findings.length > 0;
  return (
    <button onClick={() => onOpen(job)} style={{
      width: '100%', textAlign: 'left', background: 'var(--surface)', border: '1px solid var(--line)',
      borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', padding: '15px 16px', cursor: 'pointer',
      display: 'flex', alignItems: 'center', gap: 14,
    }}>
      <div style={{ width: 46, height: 46, borderRadius: 10, background: 'var(--ink-100)', color: 'var(--ink-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
        <Icon name={job.type === 'Commercial' ? 'ruler' : 'home'} size={23} stroke={1.8} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--brass-600)', fontWeight: 600, whiteSpace: 'nowrap' }}>{job.time}</span>
          <span style={{ fontSize: 11.5, color: 'var(--stone-500)', whiteSpace: 'nowrap' }}>· {job.type}</span>
        </div>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 17, fontWeight: 600, color: 'var(--ink-900)', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{job.address}</div>
        <div style={{ fontSize: 12.5, color: 'var(--stone-500)', marginTop: 1 }}>{job.city} · {job.sqft} sq ft</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6, flex: 'none' }}>
        <span style={{
          fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 'var(--radius-pill)',
          background: inProg ? 'var(--caution-bg)' : 'var(--info-bg)',
          color: inProg ? '#8a5e10' : '#235167',
          border: `1px solid ${inProg ? 'var(--caution-border)' : 'var(--info-border)'}`, whiteSpace: 'nowrap',
        }}>{inProg ? 'In progress' : 'Scheduled'}</span>
        <Icon name="chevronRight" size={18} style={{ color: 'var(--stone-400)' }} />
      </div>
    </button>
  );
}

function JobList({ jobs, onOpen, tab, onTab }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TopBar title="Today" sub="Saturday, 3 May 2026" right={
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--stone-500)', background: 'var(--paper-2)', padding: '5px 10px', borderRadius: 'var(--radius-pill)', border: '1px solid var(--line)', whiteSpace: 'nowrap' }}>
          {jobs.length} jobs
        </span>
      } />
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 16px 24px', display: 'flex', flexDirection: 'column', gap: 12, background: 'var(--paper)' }}>
        {tab === 'today' && jobs.map((j) => <JobCard key={j.id} job={j} onOpen={onOpen} />)}
        {tab !== 'today' && (
          <div style={{ textAlign: 'center', color: 'var(--stone-500)', padding: '64px 24px', fontSize: 14.5 }}>
            <div style={{ color: 'var(--stone-400)', display: 'flex', justifyContent: 'center', marginBottom: 12 }}><Icon name={tab === 'reports' ? 'fileText' : tab === 'schedule' ? 'calendar' : 'shieldCheck'} size={34} stroke={1.5} /></div>
            This is a demo of the <b>Today</b> tab.<br/>Tap <b>Today</b> to continue.
          </div>
        )}
      </div>
      <TabBar active={tab} onChange={onTab} />
    </div>
  );
}

function SystemRow({ sys, finding, onTap, isLast }) {
  return (
    <button onClick={() => onTap(sys)} style={{
      width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer',
      display: 'flex', alignItems: 'center', gap: 13, padding: '14px 16px',
      borderBottom: isLast ? 'none' : '1px solid var(--line)',
    }}>
      <span style={{ width: 36, height: 36, borderRadius: 9, background: 'var(--paper-2)', color: 'var(--ink-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
        <Icon name={sys.ic} size={19} stroke={1.8} />
      </span>
      <span style={{ flex: 1, fontSize: 15.5, fontWeight: 500, color: 'var(--ink-900)' }}>{sys.name}</span>
      {finding
        ? <StatusChip status={finding.status} small />
        : <span style={{ fontSize: 12.5, color: 'var(--stone-400)', marginRight: 4 }}>Pending</span>}
      <Icon name="chevronRight" size={16} style={{ color: 'var(--stone-400)' }} />
    </button>
  );
}

function InspectionDetail({ job, systems, onBack, onSystem, onReview }) {
  const done = job.findings.length;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TopBar title={job.address} sub={`${job.city} · ${job.type}`} onBack={onBack} />
      <div style={{ flex: 1, overflowY: 'auto', background: 'var(--paper)' }}>
        {/* progress banner */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '18px 18px', background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
          <ProgressRing value={done} total={systems.length} size={56} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink-900)' }}>{done} of {systems.length} systems logged</div>
            <div style={{ fontSize: 12.5, color: 'var(--stone-500)', marginTop: 2 }}>Tap a system to record findings &amp; photos</div>
          </div>
        </div>
        <div style={{ padding: 16 }}>
          <div className="tws-eyebrow" style={{ marginBottom: 10 }}>Systems</div>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
            {systems.map((s, i) => (
              <SystemRow key={s.id} sys={s} finding={job.findings.find(f => f.systemId === s.id)} onTap={onSystem} isLast={i === systems.length - 1} />
            ))}
          </div>
        </div>
      </div>
      <div style={{ padding: '12px 16px 26px', background: 'var(--surface)', borderTop: '1px solid var(--line)' }}>
        <PrimaryBtn onClick={onReview} brass>
          Review &amp; submit report <Icon name="arrowRight" size={18} />
        </PrimaryBtn>
      </div>
    </div>
  );
}

Object.assign(window, { JobList, InspectionDetail });
