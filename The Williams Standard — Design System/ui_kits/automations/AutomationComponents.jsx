/* AutomationComponents.jsx — Advanced Automations rule builder */

const TRIGGERS = ['Inspection Scheduled', 'Report Published', 'Attachment Added', 'Payment Processed', 'Agreement Signed'];
const TRIGGER_IC = { 'Inspection Scheduled': 'calendar', 'Report Published': 'fileText', 'Attachment Added': 'image', 'Payment Processed': 'creditCard', 'Agreement Signed': 'penLine' };
const FIELDS = ['Service Name', 'Attachment Name', 'Inspector', 'Property Type', 'Agent Name', 'Total Fee'];
const OPERATORS = ['contains', 'does not contain', 'is', 'is not', 'is greater than'];
const ACTION_TYPES = ['Webhook', 'Send email', 'Add tag'];
const ACTION_IC = { 'Webhook': 'webhook', 'Send email': 'mail', 'Add tag': 'flag' };

function Field({ label, children }) {
  return (
    <label style={{ display: 'block' }}>
      {label && <span style={{ display: 'block', fontSize: 11.5, fontWeight: 600, letterSpacing: '.04em', color: 'var(--ink-800)', marginBottom: 6 }}>{label}</span>}
      {children}
    </label>
  );
}

function Sel({ value, onChange, options, style }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} style={{
      fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 500, color: 'var(--ink-900)', background: 'var(--surface)',
      border: '1px solid var(--line-2)', borderRadius: 'var(--radius-sm)', padding: '9px 11px', outline: 'none', cursor: 'pointer', ...style,
    }}>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

function Txt({ value, onChange, placeholder, mono, style }) {
  return (
    <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} style={{
      fontFamily: mono ? 'var(--font-mono)' : 'var(--font-sans)', fontSize: mono ? 13 : 14, color: 'var(--ink-900)', background: 'var(--surface)',
      border: '1px solid var(--line-2)', borderRadius: 'var(--radius-sm)', padding: '9px 11px', outline: 'none', width: '100%', boxSizing: 'border-box', ...style,
    }} onFocus={(e) => { e.target.style.borderColor = 'var(--brass-500)'; e.target.style.boxShadow = 'var(--ring-brass)'; }}
       onBlur={(e) => { e.target.style.borderColor = 'var(--line-2)'; e.target.style.boxShadow = 'none'; }} />
  );
}

function Toggle({ on, onChange, size = 'md' }) {
  const w = size === 'sm' ? 36 : 44, h = size === 'sm' ? 20 : 24, k = h - 6;
  return (
    <button onClick={() => onChange(!on)} style={{ width: w, height: h, borderRadius: 999, border: 'none', cursor: 'pointer', padding: 0,
      background: on ? 'var(--pass)' : 'var(--line-2)', position: 'relative', transition: 'background var(--dur-base)', flex: 'none' }}>
      <span style={{ position: 'absolute', top: 3, left: on ? w - k - 3 : 3, width: k, height: k, borderRadius: '50%', background: '#fff', boxShadow: 'var(--shadow-sm)', transition: 'left var(--dur-base) var(--ease-standard)' }} />
    </button>
  );
}

function FlowBlock({ chip, accent, ic, children, connector }) {
  return (
    <div style={{ position: 'relative' }}>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '12px 18px', borderBottom: '1px solid var(--line)', background: 'var(--paper)' }}>
          <span style={{ width: 26, height: 26, borderRadius: 7, background: accent, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name={ic} size={15} stroke={2} /></span>
          <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--stone-600)' }}>{chip}</span>
        </div>
        <div style={{ padding: '18px' }}>{children}</div>
      </div>
      {connector && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: 30 }}>
          <div style={{ width: 2, flex: 1, background: 'var(--line-2)' }} />
        </div>
      )}
    </div>
  );
}

function TriggerEditor({ value, onChange }) {
  return (
    <div>
      <Field label="When this happens">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--brass-100)', color: 'var(--brass-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name={TRIGGER_IC[value]} size={20} stroke={1.9} /></span>
          <Sel value={value} onChange={onChange} options={TRIGGERS} style={{ flex: 1, fontSize: 15, fontWeight: 600, padding: '11px 13px' }} />
        </div>
      </Field>
    </div>
  );
}

function ConditionsEditor({ logic, onLogic, conditions, onChange, onAdd, onRemove }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <span style={{ fontSize: 13.5, color: 'var(--stone-600)' }}>Only run if</span>
        <div style={{ display: 'flex', background: 'var(--paper-2)', borderRadius: 'var(--radius-pill)', padding: 3, border: '1px solid var(--line)' }}>
          {['ALL', 'ANY'].map(m => {
            const on = logic === m;
            return <button key={m} onClick={() => onLogic(m)} style={{ border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 700, letterSpacing: '.06em', padding: '5px 13px', borderRadius: 999,
              background: on ? 'var(--ink-800)' : 'transparent', color: on ? 'var(--fg-on-ink)' : 'var(--stone-600)' }}>{m === 'ALL' ? 'ALL (AND)' : 'ANY (OR)'}</button>;
          })}
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {conditions.map((c, i) => (
          <div key={i}>
            {i > 0 && <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color: 'var(--brass-600)', padding: '0 0 8px 4px' }}>{logic === 'ALL' ? 'AND' : 'OR'}</div>}
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }} className="cond-row">
              <Sel value={c.field} onChange={(v) => onChange(i, { ...c, field: v })} options={FIELDS} style={{ flex: '1 1 30%' }} />
              <Sel value={c.op} onChange={(v) => onChange(i, { ...c, op: v })} options={OPERATORS} style={{ flex: '1 1 26%' }} />
              <div style={{ flex: '1 1 30%' }}><Txt value={c.val} onChange={(v) => onChange(i, { ...c, val: v })} placeholder="value" /></div>
              <button onClick={() => onRemove(i)} title="Remove" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--stone-400)', padding: 6, flex: 'none' }}
                onMouseEnter={(e)=>e.currentTarget.style.color='var(--defect)'} onMouseLeave={(e)=>e.currentTarget.style.color='var(--stone-400)'}><Icon name="trash" size={16} /></button>
            </div>
          </div>
        ))}
      </div>
      <button onClick={onAdd} style={{ marginTop: 14, background: 'none', border: '1px dashed var(--line-2)', borderRadius: 'var(--radius-sm)', color: 'var(--ink-700)', cursor: 'pointer', fontSize: 13.5, fontWeight: 600, padding: '9px 14px', display: 'inline-flex', alignItems: 'center', gap: 7 }}>
        <Icon name="plus" size={15} stroke={2.2} /> Add condition
      </button>
    </div>
  );
}

function ActionEditor({ action, onChange }) {
  return (
    <div>
      <Field label="Do this">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: action.type === 'Webhook' ? 16 : 0 }}>
          <span style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--pass-bg)', color: '#1d5e3b', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name={ACTION_IC[action.type]} size={20} stroke={1.9} /></span>
          <Sel value={action.type} onChange={(v) => onChange({ ...action, type: v })} options={ACTION_TYPES} style={{ flex: 1, fontSize: 15, fontWeight: 600, padding: '11px 13px' }} />
        </div>
      </Field>
      {action.type === 'Webhook' && (
        <div style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 12 }}>
          <Field label="Method"><Sel value={action.method} onChange={(v) => onChange({ ...action, method: v })} options={['POST', 'PUT', 'GET']} style={{ width: '100%' }} /></Field>
          <Field label="Target URL"><Txt mono value={action.url} onChange={(v) => onChange({ ...action, url: v })} placeholder="https://hooks.example.com/endpoint" /></Field>
        </div>
      )}
      {action.type === 'Send email' && <div style={{ fontSize: 13, color: 'var(--stone-500)', fontStyle: 'italic' }}>Sends the report summary to the assigned agent.</div>}
      {action.type === 'Add tag' && <Field label="Tag"><Txt value={action.url} onChange={(v) => onChange({ ...action, url: v })} placeholder="e.g. needs-review" /></Field>}
    </div>
  );
}

function RuleList({ rules, activeId, onSelect, onToggle }) {
  return (
    <aside style={{ width: 280, flex: 'none', background: 'var(--surface)', borderRight: '1px solid var(--line)', height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '20px 20px 14px', borderBottom: '1px solid var(--line)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src="../../assets/logo-mark.svg" width="32" height="32" alt="" style={{ borderRadius: 7 }} />
          <div><div style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 15, color: 'var(--ink-900)', lineHeight: 1.1 }}>Automations</div>
          <div style={{ fontSize: 11.5, color: 'var(--stone-500)' }}>Advanced rules</div></div>
        </div>
      </div>
      <div style={{ padding: 12, flex: 1 }}>
        {rules.map(r => {
          const on = r.id === activeId;
          return (
            <button key={r.id} onClick={() => onSelect(r.id)} style={{ width: '100%', textAlign: 'left', cursor: 'pointer', borderRadius: 'var(--radius-md)', padding: '12px 13px', marginBottom: 6,
              background: on ? 'var(--paper-2)' : 'transparent', border: on ? '1px solid var(--line-2)' : '1px solid transparent', display: 'flex', alignItems: 'center', gap: 11 }}>
              <span style={{ width: 32, height: 32, borderRadius: 8, background: on ? 'var(--ink-800)' : 'var(--paper-2)', color: on ? 'var(--brass-300)' : 'var(--stone-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name={TRIGGER_IC[r.trigger]} size={16} stroke={1.8} /></span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink-900)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.name}</div>
                <div style={{ fontSize: 11, color: 'var(--stone-500)', marginTop: 1 }}>{r.enabled ? 'Active' : 'Paused'}</div>
              </div>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: r.enabled ? 'var(--pass)' : 'var(--stone-400)', flex: 'none' }} />
            </button>
          );
        })}
      </div>
      <div style={{ padding: 12, borderTop: '1px solid var(--line)' }}>
        <button style={{ width: '100%', background: 'var(--surface)', border: '1px dashed var(--line-2)', borderRadius: 'var(--radius-md)', color: 'var(--ink-700)', cursor: 'pointer', fontSize: 13.5, fontWeight: 600, padding: '11px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
          <Icon name="plus" size={15} stroke={2.2} /> New automation
        </button>
      </div>
    </aside>
  );
}

Object.assign(window, { TRIGGERS, FIELDS, OPERATORS, ACTION_TYPES, Field, Sel, Txt, Toggle, FlowBlock, TriggerEditor, ConditionsEditor, ActionEditor, RuleList });
