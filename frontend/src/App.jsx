import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Features from './components/Features';
import Comparison from './components/Comparison';
import HowItWorks from './components/HowItWorks';
import ForWhom from './components/ForWhom';
import BookDemo from './components/BookDemo';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans antialiased text-slate-900 bg-white selection:bg-blue-200 selection:text-blue-900 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Features />
        <Comparison />
        <HowItWorks />
        <ForWhom />
        <BookDemo />
      </main >
      <Footer />
    </div >
  );
}

export default App;
