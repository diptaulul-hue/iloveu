import { AppProvider } from './contexts/AppContext';
import FloatingEffects from './components/FloatingEffects';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import OurStory from './components/OurStory';
import PhotoGallery from './components/PhotoGallery';
import SpotifySection from './components/SpotifySection';
import TimelineSection from './components/TimelineSection';
import LoveWordsSection from './components/LoveWordsSection';
import MusicPlayer from './components/MusicPlayer';
import ShareSection from './components/ShareSection';
import Footer from './components/Footer';
import LoveLogin from './components/LoveLogin';
import LoveLoginButton from './components/LoveLoginButton';

function AppContent() {
  return (
    <div className="relative min-h-screen">
      {/* Background Effects */}
      <FloatingEffects />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* Hero */}
        <section id="home">
          <HeroSection />
        </section>

        {/* Our Story */}
        <OurStory />

        {/* Gallery */}
        <PhotoGallery />

        {/* Spotify */}
        <SpotifySection />

        {/* Timeline */}
        <TimelineSection />

        {/* Love Words */}
        <LoveWordsSection />

        {/* Share */}
        <section id="share">
          <ShareSection />
        </section>
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Elements */}
      <MusicPlayer />
      <LoveLoginButton />

      {/* Login Modal & Admin Dashboard */}
      <LoveLogin />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
