import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Features from './components/Features';
import Comparison from './components/Comparison';
import HowItWorks from './components/HowItWorks';
import ForWhom from './components/ForWhom';
import BookDemo from './components/BookDemo';
import Footer from './components/Footer';
<<<<<<< HEAD
import { Helmet } from 'react-helmet-async';

function App() {
  // Centralized structured data for search engine bots
  const softwareSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": "https://placecore.in/#software",
        "name": "PlaceCore",
        "url": "https://placecore.in",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "All",
        "description": "An intelligent centralized platform and campus placement management system that replaces manual spreadsheets, Google Forms, and communication chaos for universities and recruiters."
      },
      {
        "@type": "WebSite",
        "@id": "https://placecore.in/#website",
        "url": "https://placecore.in",
        "name": "PlaceCore",
        "description": "Campus Placements Management System"
      }
    ]
  };

  return (
    <div className="font-sans antialiased text-slate-900 bg-white selection:bg-blue-200 selection:text-blue-900 overflow-x-hidden">
      {/* Dynamic SEO Meta Tag Injection */}
      <Helmet>
        {/* Core Metadata */}
        <title>PlaceCore | Campus Placement Management System & Automation Platform</title>
        <meta name="description" content="Replace manual Excel sheets and Google Forms. PlaceCore is a centralized campus placement automation software built for colleges, TPOs, and corporate recruiters." />
        <link rel="canonical" href="https://placecore.in/" />

        {/* Open Graph / LinkedIn / Facebook Sharing Cards */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="PlaceCore | Centralized Campus Placement Automation" />
        <meta property="og:description" content="Streamline university recruitment. Eliminate spreadsheet chaos with an intelligent campus placement portal." />
        <meta property="og:url" content="https://placecore.in/" />
        <meta property="og:image" content="https://placecore.in/assets/og-placement-dashboard.jpg" />

        {/* Structured Data Script */}
        <script type="application/ld+json">
          {JSON.stringify(softwareSchema)}
        </script>
      </Helmet>

=======

function App() {
  return (
    <div className="font-sans antialiased text-slate-900 bg-white selection:bg-blue-200 selection:text-blue-900 overflow-x-hidden">
>>>>>>> d060810140a3e97bbb2341e4ddd0a4a16820a2ab
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Features />
        <Comparison />
        <HowItWorks />
        <ForWhom />
        <BookDemo />
<<<<<<< HEAD
      </main>
      <Footer />
    </div>
=======
      </main >
      <Footer />
    </div >
>>>>>>> d060810140a3e97bbb2341e4ddd0a4a16820a2ab
  );
}

export default App;
