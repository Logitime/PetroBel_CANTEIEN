import { UtensilsCrossed, List, BarChart, Monitor } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';

export default function CanteenHeader() {
  return (
    <header className="bg-card border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <UtensilsCrossed className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold font-headline text-foreground">
              Canteen<span className="text-primary">AI</span>
            </h1>
          </Link>

          <nav className="flex items-center gap-2">
             <Button asChild variant="ghost">
              <Link href="/kiosk">
                <Monitor className="mr-2 h-4 w-4" />
                Kiosk Mode
              </Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href="/transactions">
                <List className="mr-2 h-4 w-4" />
                All Transactions
              </Link>
            </Button>
            <Button asChild variant="ghost">
               <Link href="/reports">
                <BarChart className="mr-2 h-4 w-4" />
                Reports
              </Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
