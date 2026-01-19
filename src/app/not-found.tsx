import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex h-[60vh] flex-col items-center justify-center text-center">
      <Compass className="mb-4 h-16 w-16 text-accent" />
      <h1 className="text-4xl font-bold font-headline">404 - Page Not Found</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The page you are looking for does not exist. It might have been moved or
        deleted.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Return to Homepage</Link>
      </Button>
    </div>
  );
}
