import React, { useEffect, useState } from "react";
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import AOS from "aos";
import "aos/dist/aos.css";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import NavbarComponent from './components/NavbarComponents';
import Home from './components/Home';
import TeaserSatu from './components/Teaser1';
import TeaserDua from './components/Teaser2';
import translate from './translate.json';
import Footer from "./components/Footer";
import NotFound from "./components/NotFound";
import ScrollToTop from './components/ScrollToTop';
import TeaserTiga from "./components/Teaser3";

const getPageTitle = (pathname) => {
  switch (pathname) {
    case '/':
      return 'Christyzer';
    case '/strugglewithg20wingup':
      return 'Christyzer - #StruggleWithG20WingUP';
    case '/closing':
      return 'Christyzer - Closing';
    case '/stage-exhibition':
      return 'Christyzer - Stage Exhibition';
    default:
      return 'Christyzer';
  }
};

function AppWrapper() {
  const location = useLocation();
  const [language, setLanguage] = useState('id');

  useEffect(() => {
    AOS.init({ duration: 800, once: false, mirror: true });
  }, []);

  useEffect(() => {
    document.title = getPageTitle(location.pathname);
  }, [location.pathname]);

  const t = (section, key) => translate[language][section][key];

  return (
    <>
      <ScrollToTop />
      <NavbarComponent language={language} setLanguage={setLanguage} t={t} />
      <Routes>
        <Route path="/" element={<Home t={t} language={language} />} />
        <Route path="/strugglewithg20wingup" element={<TeaserSatu t={t} />} />
        <Route path="/closing" element={<TeaserDua t={t} />} />
        <Route path="/stage-exhibition" element={<TeaserTiga t={t} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;
