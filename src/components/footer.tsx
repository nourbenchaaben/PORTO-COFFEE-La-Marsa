import Link from 'next/link';
import { Coffee, Facebook, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center space-x-2">
              <Coffee className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline text-lg">PORTO COFFEE</span>
            </Link>
            <p className="text-muted-foreground mt-2">Your cozy spot in La Marsa.</p>
          </div>
          <div className="text-muted-foreground">
            <h3 className="font-semibold font-headline text-foreground mb-4">Contact Info</h3>
            <ul className="space-y-2 flex flex-col items-center md:items-start">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4"/>
                <a href="tel:+21627728756" className="hover:text-primary transition-colors">+216 27 728 756</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0"/>
                <span>Residence Hannibal, Marsa Plage, La Marsa</span>
              </li>
            </ul>
          </div>
          <div className="flex flex-col items-center md:items-end">
             <h3 className="font-semibold font-headline text-foreground mb-4">Follow Us</h3>
             <a href="https://www.facebook.com/portocoffeelamarsa" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-6 w-6" />
                <span className="sr-only">Facebook</span>
             </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {year} PORTO COFFEE. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
