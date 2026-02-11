"use client"

import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Star } from "lucide-react"

const testimonials = [
  {
    quote: "Great coffee and service, lovely atmosphere! My favorite spot to relax in La Marsa.",
    name: "Aymen B.",
    source: "Google Reviews",
  },
  {
    quote: "The staff is incredibly friendly and welcoming. The outdoor terrace is a perfect place to enjoy the sun.",
    name: "Fatma S.",
    source: "Facebook",
  },
  {
    quote: "Affordable prices for such high quality. The sandwiches are delicious and fresh. Highly recommended!",
    name: "Chris P.",
    source: "Restaurant Guru",
  },
  {
    quote: "A quiet and comfortable place for studying or working. The free Wi-Fi is a huge plus.",
    name: "Lina M.",
    source: "Local Guide",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">What Our Customers Say</h2>
          <p className="mt-2 text-lg text-muted-foreground">We are proud of our community's feedback.</p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-1">
                  <Card className="h-full flex flex-col justify-between min-h-[250px] shadow-lg">
                    <CardContent className="pt-6 flex-grow">
                      <div className="flex mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-accent fill-accent" />
                        ))}
                      </div>
                      <p className="text-lg italic">"{testimonial.quote}"</p>
                    </CardContent>
                    <div className="p-6 pt-0 text-right">
                        <p className="font-semibold font-headline">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.source}</p>
                    </div>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:inline-flex" />
          <CarouselNext className="hidden sm:inline-flex" />
        </Carousel>
      </div>
    </section>
  )
}
