import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, MapPin, Clock, Facebook } from 'lucide-react';
import { Map } from './map';
import Link from 'next/link';
import { Button } from './ui/button';

export function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Get In Touch</h2>
          <p className="mt-2 text-lg text-muted-foreground">We'd love to see you!</p>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline">Contact Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-lg">
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                  <span>Residence Hannibal, Marsa Plage, La Marsa 2070, Tunis, Tunisia</span>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="h-6 w-6 text-accent" />
                  <a href="tel:+21627728756" className="hover:text-primary transition-colors">+216 27 728 756</a>
                </div>
                <div className="flex items-center gap-4">
                  <Clock className="h-6 w-6 text-accent" />
                  <span>07:00 – 23:30, Every Day</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="font-headline">Follow Us</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-4">Check our community-managed Facebook page for updates and events.</p>
                     <Button asChild className="w-full md:w-auto">
                        <Link href="https://www.facebook.com/portocoffeelamarsa" target="_blank" rel="noopener noreferrer">
                            <Facebook className="mr-2 h-5 w-5" />
                            Visit Facebook Page
                        </Link>
                    </Button>
                </CardContent>
            </Card>

          </div>
          <div>
            <Map />
          </div>
        </div>
      </div>
    </section>
  );
}
