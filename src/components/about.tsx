import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Wifi, Star, Wind } from 'lucide-react';

const features = [
  {
    icon: <Wifi className="h-8 w-8 text-accent" />,
    title: 'Free Wi-Fi',
    description: 'Stay connected with our complimentary high-speed internet.',
  },
  {
    icon: <Star className="h-8 w-8 text-accent" />,
    title: 'Top Rated',
    description: 'Loved by locals and visitors, with an average rating of 4.5 stars.',
  },
  {
    icon: <Wind className="h-8 w-8 text-accent" />,
    title: 'Outdoor Seating',
    description: 'Enjoy your coffee on our beautiful and cozy outdoor terrace.',
  },
];

export function About() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about');

  return (
    <section id="about" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                width={600}
                height={800}
                className="rounded-lg shadow-lg object-cover w-full h-auto aspect-[3/4]"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
          <div className="animate-fade-in-up [animation-delay:200ms]">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
              Your Home Away From Home
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              PORTO COFFEE is more than just a place to grab a coffee. It's a cozy corner in La Marsa where friends meet, students study, and visitors relax. Known for our friendly service and relaxed vibe, we are the perfect spot to unwind.
            </p>
            <div className="grid sm:grid-cols-1 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-start gap-4">
                  <div className="flex-shrink-0">{feature.icon}</div>
                  <div>
                    <h3 className="text-xl font-headline font-semibold">{feature.title}</h3>
                    <p className="text-muted-foreground mt-1">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
