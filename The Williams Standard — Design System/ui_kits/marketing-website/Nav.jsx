/* Nav.jsx — marketing top navigation. Slim, paper-tinted; solidifies on scroll. */
function Nav({ onBook }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const root = document.querySelector('.site-scroll') || window;
    const onScroll = () => {
      const y = root === window ? window.scrollY : root.scrollTop;
      setScrolled(y > 16);
    };
    root.addEventListener('scroll', onScroll);
    return () => root.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['How it works', 'What we inspect', 'Sample report', 'Pricing'];
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: scrolled ? 'rgba(247,243,236,0.82)' : 'transparent',
      backdropFilter: scrolled ? 'saturate(140%) blur(10px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
      transition: 'all var(--dur-base) var(--ease-standard)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#top" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
          <img src="../../assets/seal.svg" width="38" height="38" alt="" />
          <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 19, color: 'var(--ink-900)', lineHeight: 1.05 }}>
            The Williams Standard
          </span>
        </a>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 30 }} className="nav-links">
          {links.map((l) => (
            <a key={l} href="#" style={{ fontSize: 14.5, fontWeight: 500, color: 'var(--ink-700)', textDecoration: 'none' }}
               onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--brass-600)')}
               onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ink-700)')}>{l}</a>
          ))}
        </nav>
        <button onClick={onBook} className="tws-btn-primary" style={{ padding: '10px 18px', fontSize: 14.5 }}>
          Schedule an inspection
        </button>
      </div>
    </header>
  );
}
window.Nav = Nav;
