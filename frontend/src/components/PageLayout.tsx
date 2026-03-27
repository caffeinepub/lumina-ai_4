import { MapPin } from 'lucide-react';

interface PageLayoutProps {
  children: React.ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'location-site'
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header with hero image */}
      <header className="relative w-full">
        <div className="relative h-48 md:h-64 lg:h-80 overflow-hidden">
          <img
            src="/assets/generated/hero-map.dim_1200x400.png"
            alt="World map"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <div className="flex items-center justify-center gap-3 mb-3">
              <MapPin className="w-10 h-10 md:w-12 md:h-12 text-primary drop-shadow-lg" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground drop-shadow-lg">
                Location Tracker
              </h1>
            </div>
            <p className="text-lg md:text-xl text-foreground/90 drop-shadow-md font-medium">
              Discover and save your geographic journey
            </p>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 container max-w-6xl mx-auto px-4 py-8 md:py-12">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-12">
        <div className="container max-w-6xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} Location Tracker. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Built with{' '}
              <span className="text-destructive" aria-label="love">
                ❤️
              </span>{' '}
              using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

