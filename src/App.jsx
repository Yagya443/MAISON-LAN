import { useEffect } from 'react';
import initSite from './lib/initSite.js';
import Loader from './components/Loader.jsx';
import Header from './components/Header.jsx';
import MenuOverlay from './components/MenuOverlay.jsx';
import Panel from './components/Panel.jsx';
import Hero from './components/Hero.jsx';
import Intro from './components/Intro.jsx';
import Collections from './components/Collections.jsx';
import Pieces from './components/Pieces.jsx';
import Campaign from './components/Campaign.jsx';
import Fabric from './components/Fabric.jsx';
import Craftsmanship from './components/Craftsmanship.jsx';
import Philosophy from './components/Philosophy.jsx';
import Journal from './components/Journal.jsx';
import Footer from './components/Footer.jsx';
import Cursor from './components/Cursor.jsx';
import ProgressBar from './components/ProgressBar.jsx';
import PageView from './components/PageView.jsx';
import PageTransition from './components/PageTransition.jsx';

let started = false;

export default function App() {
  useEffect(() => {
    if (started) return;
    started = true;
    initSite();
  }, []);

  return (
    <>
      <Loader />
      <Header />
      <MenuOverlay />
      <Panel />
      <main id="top">
      <Hero />
      <Intro />
      <Collections />
      <Pieces />
      <Campaign />
      <Fabric />
      <Craftsmanship />
      <Philosophy />
      <Journal />
      </main>
      <Footer />
      <Cursor />
      <ProgressBar />
      <PageView />
      <PageTransition />
    </>
  );
}
