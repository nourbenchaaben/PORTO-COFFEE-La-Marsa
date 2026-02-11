import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const menuData = {
  coffees: [
    { name: 'Espresso', description: 'A concentrated coffee beverage brewed by forcing hot water under pressure through finely-ground coffee beans.', price: 'TND 3', imageId: 'menu-espresso' },
    { name: 'Cappuccino', description: 'An espresso-based coffee drink that originated in Italy, prepared with steamed milk foam.', price: 'TND 5', imageId: 'menu-cappuccino' },
    { name: 'Iced Latte', description: 'Chilled espresso with milk over ice. A refreshing classic.', price: 'TND 6', imageId: 'menu-iced-latte' },
    { name: 'Affogato', description: 'A scoop of vanilla ice cream drowned in a shot of hot espresso.', price: 'TND 7', imageId: 'menu-affogato' },
  ],
  snacks: [
    { name: 'Club Sandwich', description: 'Toasted bread with chicken, lettuce, tomato, and mayonnaise.', price: 'TND 8', imageId: 'menu-sandwich' },
    { name: 'Croissant', description: 'A buttery, flaky, viennoiserie pastry of Austrian origin, but mostly associated with France.', price: 'TND 4', imageId: 'menu-croissant' },
    { name: 'Chocolate Cake', description: 'Rich and moist chocolate cake, a perfect treat.', price: 'TND 7', imageId: 'menu-cake' },
  ],
  drinks: [
    { name: 'Fresh Orange Juice', description: 'Squeezed daily from fresh, ripe oranges.', price: 'TND 6', imageId: 'menu-juice' },
    { name: 'Strawberry Smoothie', description: 'A blend of fresh strawberries, yogurt, and a hint of honey.', price: 'TND 8', imageId: 'menu-smoothie' },
    { name: 'Mojito (Non-alcoholic)', description: 'A refreshing mix of mint, lime, and sparkling water.', price: 'TND 7', imageId: 'menu-mojito' },
  ]
};

const MenuItem = ({ name, description, price, imageId }: { name: string, description: string, price: string, imageId: string }) => {
  const image = PlaceHolderImages.find(p => p.id === imageId);
  return (
    <Card className="overflow-hidden flex flex-col transition-shadow hover:shadow-xl">
      {image && (
        <div className="relative w-full h-48">
          <Image src={image.imageUrl} alt={name} fill className="object-cover" data-ai-hint={image.imageHint} />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline">{name}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col">
        <p className="text-muted-foreground text-sm flex-grow">{description}</p>
        <p className="text-lg font-semibold text-primary mt-4">{price}</p>
      </CardContent>
    </Card>
  );
};

export function Menu() {
  return (
    <section id="menu" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Our Menu</h2>
          <p className="mt-2 text-lg text-muted-foreground">Crafted with love, served with a smile.</p>
        </div>
        
        <Tabs defaultValue="coffees" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-lg mx-auto mb-10">
            <TabsTrigger value="coffees">☕ Coffees</TabsTrigger>
            <TabsTrigger value="snacks">🥪 Snacks</TabsTrigger>
            <TabsTrigger value="drinks">🧃 Cold Drinks</TabsTrigger>
          </TabsList>
          <TabsContent value="coffees">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {menuData.coffees.map(item => <MenuItem key={item.name} {...item} />)}
            </div>
          </TabsContent>
          <TabsContent value="snacks">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuData.snacks.map(item => <MenuItem key={item.name} {...item} />)}
            </div>
          </TabsContent>
          <TabsContent value="drinks">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuData.drinks.map(item => <MenuItem key={item.name} {...item} />)}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
