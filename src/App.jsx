import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { StoreProvider, useStore } from './context/StoreContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EditBar from './components/EditBar';
import ManagePanel from './components/ManagePanel';
import Toasts from './components/Toasts';
import Home from './pages/Home';

function Shell() {
  const { data } = useStore();
  const { name, tagline } = data.profile;
  useEffect(() => { document.title = `${name} — ${tagline}`; }, [name, tagline]);
  return (
    <>
      <a href="#main" className="sr-only z-[100] rounded-full bg-accent px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <Navbar />
      <Home />
      <Footer />
      <EditBar />
      <ManagePanel />
      <Toasts />
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <MotionConfig reducedMotion="user">
        <Shell />
      </MotionConfig>
    </StoreProvider>
  );
}
