/* app.jsx — composes the marketing site + booking modal */
function App() {
  const [booking, setBooking] = React.useState(false);
  const open = () => setBooking(true);
  return (
    <div className="site-scroll" style={{ height: '100vh', overflowY: 'auto', background: 'var(--paper)' }}>
      <Nav onBook={open} />
      <Hero onBook={open} />
      <TrustStrip />
      <Process />
      <SystemsGrid />
      <Testimonial />
      <Pricing onBook={open} />
      <CTABand onBook={open} />
      <Footer />
      <BookingModal open={booking} onClose={() => setBooking(false)} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
