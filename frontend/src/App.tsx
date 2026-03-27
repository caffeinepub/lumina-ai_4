import { PageLayout } from './components/PageLayout';
import { LocationDetector } from './components/LocationDetector';
import { SaveLocationButton } from './components/SaveLocationButton';
import { LocationList } from './components/LocationList';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from 'next-themes';

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <PageLayout>
        <div className="space-y-8">
          {/* Current Location Section */}
          <section className="space-y-4">
            <LocationDetector />
            <div className="flex justify-center">
              <SaveLocationButton />
            </div>
          </section>

          {/* Saved Locations Section */}
          <section>
            <LocationList />
          </section>
        </div>
      </PageLayout>
      <Toaster position="top-right" richColors />
    </ThemeProvider>
  );
}

export default App;

