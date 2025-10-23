import { UtensilsCrossed } from 'lucide-react';

export default function CanteenHeader() {
  return (
    <header className="bg-card border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <UtensilsCrossed className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold font-headline text-foreground">
              Canteen<span className="text-primary">AI</span>
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
}
