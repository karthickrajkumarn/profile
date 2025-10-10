import React from 'react';
import Achievements from './components/Achievements';
import DownloadPdfButton from './components/DownloadPdfButton';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Header from './components/Header';
import Profile from './components/Profile';
import Skills from './components/Skills';
import Summary from './components/Summary';

function App() {
  const resumeRef = React.useRef();

  return (
    <div className="bg-white">
      <Header />
      <main id="resume" ref={resumeRef} className="max-w-4xl mx-auto p-4 sm:p-6 md:p-8">
        <Profile />
        <Summary />
        <Skills />
        <Achievements />
        <Experience />
        <Education />
      </main>
      <Footer />
      <DownloadPdfButton element={resumeRef} />
    </div>
  );
}

export default App;
