/* Screens2.jsx — FindingEntry and ReportSummary */

function FindingEntry({ job, system, existing, onBack, onSave }) {
  const [status, setStatus] = React.useState(existing ? existing.status : 'pass');
  const [note, setNote] = React.useState(existing ? existing.note : '');
  const opts = ['pass', 'mon', 'def', 'hazard'];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TopBar title={system.name} sub={`${job.address} · ${system.code}`} onBack={onBack} />
      <div style={{ flex: 1, overflowY: 'auto', padding: 16, background: 'var(--paper)' }}>
        <div className="tws-eyebrow" style={{ marginBottom: 10 }}>Condition</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {opts.map((o) => {
            const s = STATUS[o], on = status === o;
            return (
              <button key={o} onClick={() => setStatus(o)} style={{
                display: 'flex', alignItems: 'center', gap: 9, padding: '14px 13px', cursor: 'pointer',
                borderRadius: 'var(--radius-md)', background: on ? s.bg : 'var(--surface)',
                border: on ? `1.5px solid ${s.color}` : '1px solid var(--line-2)',
                color: on ? s.fg : 'var(--ink-700)', fontSize: 14, fontWeight: 600, textAlign: 'left',
              }}>
                <span style={{ width: 12, height: 12, borderRadius: '50%', background: s.color, flex: 'none' }} />
                {s.label}
              </button>
            );
          })}
        </div>

        <div className="tws-eyebrow" style={{ margin: '22px 0 10px' }}>Photos</div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button style={{ width: 78, height: 78, borderRadius: 'var(--radius-md)', border: '1.5px dashed var(--line-2)', background: 'var(--surface)', color: 'var(--brass-600)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, cursor: 'pointer', fontSize: 11, fontWeight: 600 }}>
            <Icon name="camera" size={22} stroke={1.8} /> Capture
          </button>
          {existing && [0,1].map(i => (
            <div key={i} style={{ width: 78, height: 78, borderRadius: 'var(--radius-md)', background: 'var(--ink-100)', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-400)' }}>
              <Icon name="image" size={22} stroke={1.6} />
            </div>
          ))}
        </div>

        <div className="tws-eyebrow" style={{ margin: '22px 0 10px' }}>Note</div>
        <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Describe the finding in plain language…" style={{
          width: '100%', minHeight: 110, resize: 'none', fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.5,
          color: 'var(--ink-900)', background: 'var(--surface)', border: '1px solid var(--line-2)',
          borderRadius: 'var(--radius-md)', padding: 13, outline: 'none', boxSizing: 'border-box',
        }} />
      </div>
      <div style={{ padding: '12px 16px 26px', background: 'var(--surface)', borderTop: '1px solid var(--line)' }}>
        <PrimaryBtn onClick={() => onSave({ systemId: system.id, status, note })}>
          <Icon name="check" size={19} stroke={2.4} /> Save finding
        </PrimaryBtn>
      </div>
    </div>
  );
}

function ReportSummary({ job, systems, onBack, onSubmit }) {
  const counts = { pass: 0, mon: 0, def: 0, hazard: 0 };
  job.findings.forEach(f => counts[f.status]++);
  const tiles = [
    { k: 'pass', n: counts.pass }, { k: 'mon', n: counts.mon },
    { k: 'def', n: counts.def }, { k: 'hazard', n: counts.hazard },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TopBar title="Review report" sub={job.address} onBack={onBack} />
      <div style={{ flex: 1, overflowY: 'auto', padding: 16, background: 'var(--paper)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
          {tiles.map(t => {
            const s = STATUS[t.k];
            return (
              <div key={t.k} style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', padding: '14px 16px', boxShadow: 'var(--shadow-xs)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span style={{ width: 9, height: 9, borderRadius: '50%', background: s.color }} />
                  <span style={{ fontSize: 12.5, color: 'var(--stone-600)', fontWeight: 600 }}>{s.label}</span>
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 30, fontWeight: 600, color: 'var(--ink-900)', marginTop: 4 }}>{t.n}</div>
              </div>
            );
          })}
        </div>

        <div className="tws-eyebrow" style={{ marginBottom: 10 }}>Findings</div>
        {job.findings.length === 0 && <div style={{ fontSize: 14, color: 'var(--stone-500)', padding: '8px 0' }}>No findings logged yet.</div>}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {job.findings.map((f, i) => {
            const sys = systems.find(s => s.id === f.systemId);
            return (
              <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', padding: '13px 15px', boxShadow: 'var(--shadow-xs)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--stone-500)' }}>{sys.code}</span>
                  <StatusChip status={f.status} small />
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 600, color: 'var(--ink-900)' }}>{sys.name}</div>
                {f.note && <div style={{ fontSize: 13.5, color: 'var(--stone-600)', marginTop: 3, lineHeight: 1.45 }}>{f.note}</div>}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ padding: '12px 16px 26px', background: 'var(--surface)', borderTop: '1px solid var(--line)' }}>
        <PrimaryBtn onClick={onSubmit} brass>
          <Icon name="shieldCheck" size={19} stroke={2} /> Certify &amp; submit
        </PrimaryBtn>
      </div>
    </div>
  );
}

function SubmittedOverlay({ job, onDone }) {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 80, background: 'var(--ink-800)', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 32, textAlign: 'center' }}>
      <img src="../../assets/seal.svg" width="92" height="92" alt="" style={{ filter: 'brightness(0) invert(1)', opacity: 0.95 }} />
      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 600, margin: '26px 0 8px' }}>Report certified</h2>
      <p style={{ fontSize: 15, color: 'rgba(244,241,234,0.7)', lineHeight: 1.5, margin: 0, maxWidth: 260 }}>
        {job.address} has been submitted for review. The client receives it within 24 hours.
      </p>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--brass-300)', marginTop: 18 }}>TWS-2261 · {job.findings.length} findings</div>
      <button onClick={onDone} style={{ marginTop: 34, background: 'var(--brass-500)', color: 'var(--fg-on-brass)', border: 'none', borderRadius: 'var(--radius-md)', padding: '13px 30px', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>
        Back to today
      </button>
    </div>
  );
}

Object.assign(window, { FindingEntry, ReportSummary, SubmittedOverlay });
