/* BookingModal.jsx — 3-step interactive scheduling flow (mock). */
function BookingModal({ open, onClose }) {
  const [step, setStep] = React.useState(0);
  const [form, setForm] = React.useState({ type: 'Single-family home', address: '', date: '', name: '', email: '' });
  React.useEffect(() => { if (open) setStep(0); }, [open]);
  if (!open) return null;
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const steps = ['Property', 'Schedule', 'Details', 'Confirmed'];

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(11,31,45,0.55)', backdropFilter: 'blur(3px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'var(--surface)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', width: '100%', maxWidth: 480, overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px', borderBottom: '1px solid var(--line)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src="../../assets/seal.svg" width="30" height="30" alt="" />
            <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 17, color: 'var(--ink-900)' }}>Schedule an inspection</span>
          </div>
          <button onClick={onClose} aria-label="Close" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--stone-500)', padding: 4 }}><Icon name="x" size={20} /></button>
        </div>

        {/* progress */}
        <div style={{ display: 'flex', gap: 6, padding: '14px 24px 0' }}>
          {steps.map((s, i) => (
            <div key={s} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= step ? 'var(--brass-500)' : 'var(--line)' }} />
          ))}
        </div>

        <div style={{ padding: '22px 24px 26px' }}>
          {step === 0 && (
            <div>
              <Field label="Property type">
                <select value={form.type} onChange={set('type')} className="tws-input">
                  <option>Single-family home</option><option>Condo / townhome</option><option>Commercial</option>
                </select>
              </Field>
              <Field label="Property address">
                <input className="tws-input" placeholder="412 Cedar Hollow Rd" value={form.address} onChange={set('address')} />
              </Field>
            </div>
          )}
          {step === 1 && (
            <div>
              <div style={{ fontSize: 13, color: 'var(--stone-600)', marginBottom: 12 }}>Choose a preferred day. We&rsquo;ll confirm a 2-hour arrival window.</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
                {['Mon 4', 'Tue 5', 'Wed 6', 'Thu 7', 'Fri 8', 'Sat 9'].map((d) => (
                  <button key={d} onClick={() => setForm((f) => ({ ...f, date: d }))} style={{
                    padding: '14px 0', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: 14, fontWeight: 600,
                    border: form.date === d ? '1.5px solid var(--brass-500)' : '1px solid var(--line-2)',
                    background: form.date === d ? 'var(--brass-100)' : 'var(--surface)',
                    color: 'var(--ink-800)',
                  }}>{d}</button>
                ))}
              </div>
            </div>
          )}
          {step === 2 && (
            <div>
              <Field label="Your name"><input className="tws-input" placeholder="Dana Reyes" value={form.name} onChange={set('name')} /></Field>
              <Field label="Email"><input className="tws-input" placeholder="dana@email.com" value={form.email} onChange={set('email')} /></Field>
            </div>
          )}
          {step === 3 && (
            <div style={{ textAlign: 'center', padding: '12px 0' }}>
              <span style={{ color: 'var(--pass)', display: 'inline-flex' }}><Icon name="checkCircle" size={52} stroke={1.6} /></span>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 23, fontWeight: 600, color: 'var(--ink-900)', margin: '16px 0 6px' }}>You&rsquo;re booked.</h3>
              <p style={{ fontSize: 14.5, color: 'var(--stone-600)', margin: 0 }}>
                A {form.type.toLowerCase()} inspection {form.date ? `on ${form.date}` : ''}. We&rsquo;ve emailed confirmation and a prep checklist.
              </p>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--stone-500)', marginTop: 16 }}>Booking TWS-2262</div>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderTop: '1px solid var(--line)', background: 'var(--paper)' }}>
          {step < 3 ? (
            <>
              <button onClick={() => (step === 0 ? onClose() : setStep(step - 1))} className="tws-btn-ghost">{step === 0 ? 'Cancel' : 'Back'}</button>
              <button onClick={() => setStep(step + 1)} className="tws-btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                {step === 2 ? 'Confirm booking' : 'Continue'} <Icon name="arrowRight" size={17} />
              </button>
            </>
          ) : (
            <button onClick={onClose} className="tws-btn-primary" style={{ marginLeft: 'auto' }}>Done</button>
          )}
        </div>
      </div>
    </div>
  );
}
function Field({ label, children }) {
  return (
    <label style={{ display: 'block', marginBottom: 16 }}>
      <span style={{ display: 'block', fontSize: 12.5, fontWeight: 600, color: 'var(--ink-800)', marginBottom: 6 }}>{label}</span>
      {children}
    </label>
  );
}
window.BookingModal = BookingModal;
