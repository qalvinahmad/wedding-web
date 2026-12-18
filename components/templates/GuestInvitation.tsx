import Hero from '@/components/organisms/Hero';
import MusicPlayer from '../molecules/MusicPlayer';
import Header from '../organisms/Header';
import MotionProvider from '../motion/MotionProvider';
import DeferredSection from './DeferredSection';

interface GuestData {
  name: string;
  address?: string;
}

interface GuestInvitationProps {
  guestData?: GuestData;
}

/**
 * Server Component shell. Only the header, hero and music button hydrate on load;
 * every section below the fold is a lazily loaded client island (see DeferredSection).
 */
export default function GuestInvitation({ guestData }: GuestInvitationProps) {
  return (
    <MotionProvider>
      <div className="min-h-screen">
        <MusicPlayer />
        <Header />

        {/* Hero outside container to be full width */}
        <div id="home">
          <Hero guestData={guestData} />
        </div>

        {/* Container with consistent padding for other sections */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-48 xl:px-20">
          <div id="love-story">
            <DeferredSection name="loveStory" />
          </div>
          <DeferredSection name="couple" />
          <div id="acara">
            <DeferredSection name="event" />
          </div>
          <div id="dresscode">
            <DeferredSection name="dressCode" />
          </div>
          <div id="gallery">
            <DeferredSection name="gallery" />
          </div>
          <DeferredSection name="wishes" />
          <DeferredSection name="gift" />
        </div>
      </div>
    </MotionProvider>
  );
}
