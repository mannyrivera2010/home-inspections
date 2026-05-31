/* app.jsx — Automations builder state + layout */

const INITIAL_RULES = [
  { id: 'a1', name: 'Sync commercial radon reports', enabled: true, trigger: 'Report Published', logic: 'ALL',
    conditions: [
      { field: 'Service Name', op: 'contains', val: 'Commercial' },
      { field: 'Attachment Name', op: 'contains', val: 'Radon' },
    ],
    action: { type: 'Webhook', method: 'POST', url: 'https://hooks.williams.co/reports' } },
  { id: 'a2', name: 'Notify agent on publish', enabled: true, trigger: 'Report Published', logic: 'ANY',
    conditions: [{ field: 'Agent Name', op: 'is not', val: '' }],
    action: { type: 'Send email', method: 'POST', url: '' } },
  { id: 'a3', name: 'Push paid invoices to ERP', enabled: false, trigger: 'Payment Processed', logic: 'ALL',
    conditions: [{ field: 'Total Fee', op: 'is greater than', val: '0' }],
    action: { type: 'Webhook', method: 'POST', url: 'https://hooks.williams.co/payments' } },
];

function App() {
  const [rules, setRules] = React.useState(INITIAL_RULES);
  const [activeId, setActiveId] = React.useState('a1');
  const [saved, setSaved] = React.useState(false);
  const rule = rules.find(r => r.id === activeId);

  const update = (patch) => { setRules(prev => prev.map(r => r.id === activeId ? { ...r, ...patch } : r)); setSaved(false); };
  const setCond = (i, c) => update({ conditions: rule.conditions.map((x, j) => j === i ? c : x) });
  const addCond = () => update({ conditions: [...rule.conditions, { field: 'Service Name', op: 'contains', val: '' }] });
  const rmCond = (i) => update({ conditions: rule.conditions.filter((_, j) => j !== i) });
  const toggleRule = () => update({ enabled: !rule.enabled });

  const summary = `When ${rule.trigger.toLowerCase()}, ${rule.conditions.length ? `if ${rule.logic === 'ALL' ? 'all' : 'any'} of ${rule.conditions.length} condition${rule.conditions.length > 1 ? 's' : ''} match, ` : ''}${rule.action.type === 'Webhook' ? `${rule.action.method} to ${rule.action.url || '(no URL)'}` : rule.action.type.toLowerCase()}.`;

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--paper)' }}>
      <div className="auto-rail"><RuleList rules={rules} activeId={activeId} onSelect={(id) => { setActiveId(id); setSaved(false); }} onToggle={toggleRule} /></div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* top bar */}
        <div style={{ height: 64, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 26px', background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
            <input value={rule.name} onChange={(e) => update({ name: e.target.value })} style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 600, color: 'var(--ink-900)', border: '1px solid transparent', background: 'transparent', outline: 'none', padding: '4px 6px', borderRadius: 'var(--radius-sm)', width: 360, maxWidth: '40vw' }}
              onFocus={(e) => e.target.style.borderColor = 'var(--line-2)'} onBlur={(e) => e.target.style.borderColor = 'transparent'} />
            <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--stone-600)' }}>
              <Toggle on={rule.enabled} onChange={toggleRule} size="sm" /> {rule.enabled ? 'Active' : 'Paused'}
            </span>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button style={{ background: 'var(--surface)', border: '1px solid var(--line-2)', borderRadius: 'var(--radius-md)', color: 'var(--ink-800)', cursor: 'pointer', fontSize: 13.5, fontWeight: 600, padding: '9px 16px', display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <Icon name="bolt" size={15} stroke={2} /> Test
            </button>
            <button onClick={() => setSaved(true)} style={{ background: saved ? 'var(--pass)' : 'var(--ink-800)', border: 'none', borderRadius: 'var(--radius-md)', color: 'var(--fg-on-ink)', cursor: 'pointer', fontSize: 13.5, fontWeight: 600, padding: '9px 18px', display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <Icon name={saved ? 'check' : 'download'} size={15} stroke={2.2} /> {saved ? 'Saved' : 'Save automation'}
            </button>
          </div>
        </div>

        {/* canvas */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          <div style={{ maxWidth: 720, margin: '0 auto', padding: '32px 32px 64px' }}>
            <FlowBlock chip="When" accent="var(--brass-500)" ic="bolt" connector>
              <TriggerEditor value={rule.trigger} onChange={(v) => update({ trigger: v })} />
            </FlowBlock>
            <FlowBlock chip="Only if" accent="var(--info)" ic="filter" connector>
              <ConditionsEditor logic={rule.logic} onLogic={(l) => update({ logic: l })} conditions={rule.conditions} onChange={setCond} onAdd={addCond} onRemove={rmCond} />
            </FlowBlock>
            <FlowBlock chip="Do this" accent="var(--pass)" ic="webhook">
              <ActionEditor action={rule.action} onChange={(a) => update({ action: a })} />
            </FlowBlock>

            {/* live summary */}
            <div style={{ marginTop: 28, background: 'var(--ink-800)', color: 'var(--fg-on-ink)', borderRadius: 'var(--radius-md)', padding: '16px 18px', display: 'flex', gap: 12 }}>
              <span style={{ color: 'var(--brass-300)', flex: 'none', marginTop: 1 }}><Icon name="info" size={17} /></span>
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--brass-300)', marginBottom: 4 }}>Summary</div>
                <div style={{ fontSize: 14, lineHeight: 1.5, color: 'rgba(244,241,234,0.92)' }}>{summary}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
