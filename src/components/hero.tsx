import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Clock, MapPin } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');

  return (
    <section id="home" className="relative h-[90vh] min-h-[600px] w-full flex items-center justify-center text-primary-foreground">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 text-center px-4 animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-bold !font-headline drop-shadow-lg">
          PORTO COFFEE
        </h1>
        <p className="mt-4 text-xl md:text-2xl max-w-2xl mx-auto drop-shadow-md">
          Your Cozy Spot in La Marsa
        </p>
        <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-4">
            <div className="flex items-center gap-2 bg-black/30 backdrop-blur-sm p-3 rounded-lg">
                <MapPin className="h-5 w-5 text-accent" />
                <span>Residence Hannibal, Marsa Plage</span>
            </div>
            <div className="flex items-center gap-2 bg-black/30 backdrop-blur-sm p-3 rounded-lg">
                <Clock className="h-5 w-5 text-accent" />
                <span>07:00 – 23:30 Daily</span>
            </div>
        </div>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="#menu">View Menu</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-transparent border-accent text-accent hover:bg-accent hover:text-accent-foreground">
            <Link href="#contact">Find Us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
