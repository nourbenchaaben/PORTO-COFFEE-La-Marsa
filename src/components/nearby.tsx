import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin } from 'lucide-react';

const nearbyPlaces = [
  {
    name: 'Central Market La Marsa',
    description: 'A popular local market offering a variety of goods. A great place to experience local culture.',
  },
  {
    name: 'Palais Ahmed Bey',
    description: 'Explore the historic ruins of this beautiful palace and learn about the region\'s history.',
  },
  {
    name: 'La Marsa Beach',
    description: 'Relax on the beautiful sandy beach, just a short walk from our café.',
  },
];

export function Nearby() {
  return (
    <section id="nearby" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Explore La Marsa</h2>
          <p className="mt-2 text-lg text-muted-foreground">Enjoy these attractions near our café.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {nearbyPlaces.map((place) => (
            <Card key={place.name} className="flex flex-col transition-shadow hover:shadow-xl">
              <CardHeader>
                <div className="flex items-center gap-3">
                    <MapPin className="w-6 h-6 text-accent" />
                    <CardTitle className="font-headline">{place.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{place.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
