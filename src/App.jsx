import { Component, lazy, Suspense, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from './store';
import { Curtain, Footer, Nav, Preloader, CartDrawer } from './components/Chrome';
import { Toast } from './components/ui';
import FakePay from './components/FakePay';
import { Link, Navigate } from 'react-router-dom';
// route-level code splitting: each page (and Three.js, used only by Home) loads on demand
const Home = lazy(() => import('./pages/Home')); const Shop = lazy(() => import('./pages/Shop')); const Seller = lazy(() => import('./pages/Seller')); const Checkout = lazy(() => import('./pages/Checkout'));
const Clubs = lazy(() => import('./pages/Clubs')); const Recipes = lazy(() => import('./pages/Recipes')); const Subscribe = lazy(() => import('./pages/Subscribe'));
const Journal = lazy(() => import('./pages/Journal').then((m) => ({ default: m.Journal }))); const Article = lazy(() => import('./pages/Journal').then((m) => ({ default: m.Article })));
const Product = lazy(() => import('./pages/Product')); const Eco = lazy(() => import('./pages/Eco')); const Rewards = lazy(() => import('./pages/Rewards')); const Auth = lazy(() => import('./pages/Auth')); const AdminLogin = lazy(() => import('./pages/AdminLogin')); const Dashboard = lazy(() => import('./pages/Dashboard'));
const PageFallback = () => <div className="page wrap" role="status" aria-live="polite" style={{ minHeight: '60vh', display: 'grid', placeItems: 'center' }}><div className="spinner" /></div>;

function Gate({ children }) {
  const user = useStore((s) => s.user); const logout = useStore((s) => s.logout);
  if (!user || user.role === 'customer') return children;
  return (
    <div className="page wrap blocked"><span>🔒</span><h1 className="h2">This area is for customers</h1>
      <p className="lead">You are signed in as a <b>{user.role}</b>. Buying, Food Clubs, subscriptions and rewards are only available to customer accounts — your tools live in your dashboard.</p>
      <div className="row-btns"><Link to="/dashboard" className="btn btn-dark"><span className="btn-fill" /><span className="btn-txt">Go to my dashboard →</span></Link><button className="link" onClick={logout}>Sign out &amp; switch account</button></div></div>
  );
}

// catches render errors and failed lazy-chunk loads (offline / stale deploy) instead of leaving a blank page
class ErrorBoundary extends Component {
  state = { err: null };
  static getDerivedStateFromError(err) { return { err }; }
  componentDidCatch(err) { console.error('Page error:', err); }
  render() {
    if (!this.state.err) return this.props.children;
    return (
      <div className="page wrap blocked"><span>🌧️</span><h1 className="h2">Something went wrong loading this page</h1>
        <p className="lead">This can happen on a flaky connection. Your basket and account are safe.</p>
        <div className="row-btns"><button className="btn btn-dark" onClick={() => location.reload()}><span className="btn-fill" /><span className="btn-txt">Reload page</span></button><Link to="/" className="link" onClick={() => this.setState({ err: null })}>Back to home</Link></div></div>
    );
  }
}
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
ScrollTrigger.defaults({ fastScrollEnd: true });
export let lenis;

export default function App() {
  const { pathname } = useLocation(); const lang = useStore((s) => s.lang);
  const [ready, setReady] = useState(() => { try { return sessionStorage.getItem('prk-pre') === '1'; } catch { return false; } });
  useEffect(() => { const st = () => useStore.getState(); st().bootstrap(); const id = setInterval(() => { if (st().ready) { st().settleClubs(); st().refreshOrders(); } }, 20000); return () => clearInterval(id); }, []);
  // keep every open portal in sync: farmer approval status + newly listed products reach other users without a manual reload
  useEffect(() => {
    const tick = () => { const st = useStore.getState(); if (!st.ready || document.visibilityState === 'hidden') return; st.pollCatalog(); if (st.user && (st.user.role === 'farmer' || st.user.role === 'seller')) st.syncSession(); };
    const id = setInterval(tick, 15000); window.addEventListener('focus', tick); document.addEventListener('visibilitychange', tick);
    return () => { clearInterval(id); window.removeEventListener('focus', tick); document.removeEventListener('visibilitychange', tick); };
  }, []);
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.classList.toggle('hi', lang === 'hi'); }, [lang]);
  useEffect(() => {
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, syncTouch: false });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (t) => lenis.raf(t * 1000); gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);
  useEffect(() => { lenis?.scrollTo(0, { immediate: true }); window.scrollTo(0, 0); const id = setTimeout(() => ScrollTrigger.refresh(), 700); return () => clearTimeout(id); }, [pathname]);
  useEffect(() => { document.body.style.overflow = ready ? '' : 'hidden'; lenis && (ready ? lenis.start() : lenis.stop()); }, [ready]);
  return (
    <>
      <div className="grain" />
      {!ready && <Preloader onDone={() => { try { sessionStorage.setItem('prk-pre', '1'); } catch { /* storage blocked */ } setReady(true); }} />}
      <Nav /><CartDrawer /><Toast /><FakePay />
      <Curtain />
      <main id="main" key={pathname.startsWith('/journal/') ? 'article' : pathname}>
        <ErrorBoundary key={pathname}><Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<Home ready={ready} />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/shop" element={<Gate><Shop /></Gate>} />
          <Route path="/seller/:id" element={<Seller />} />
          <Route path="/farmer/:id" element={<Seller />} />
          <Route path="/product/:id" element={<Gate><Product /></Gate>} />
          <Route path="/checkout" element={<Gate><Checkout /></Gate>} />
          <Route path="/clubs" element={<Gate><Clubs /></Gate>} />
          <Route path="/recipes" element={<Gate><Recipes /></Gate>} />
          <Route path="/subscribe" element={<Gate><Subscribe /></Gate>} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:id" element={<Article />} />
          <Route path="/eco" element={<Eco />} />
          <Route path="/rewards" element={<Gate><Rewards /></Gate>} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<Home ready={ready} />} />
        </Routes>
        </Suspense></ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
