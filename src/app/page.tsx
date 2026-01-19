'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import {
  GraduationCap,
  Plane,
  FileText,
  Handshake,
  Lightbulb,
} from 'lucide-react';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

const services = [
  {
    icon: <GraduationCap className="h-8 w-8 text-primary" />,
    title: 'Admissions Support',
    description:
      'Expert guidance for undergraduate and graduate applications worldwide.',
  },
  {
    icon: <Plane className="h-8 w-8 text-primary" />,
    title: 'Visa Assistance',
    description: 'Comprehensive support to navigate your visa application process.',
  },
  {
    icon: <FileText className="h-8 w-8 text-primary" />,
    title: 'Document Review',
    description: 'Perfect your Statement of Purpose and other crucial documents.',
  },
  {
    icon: <Handshake className="h-8 w-8 text-primary" />,
    title: 'Partner Program',
    description: 'Join our network and earn by referring students to us.',
  },
];

const testimonials = [
    {
        name: 'Adebayo P.',
        role: 'MSc. Student, UK',
        testimonial:
        'RealMoves Connect made my dream of studying in the UK a reality. Their process is transparent and their team is incredibly supportive. I couldn\'t have done it without them!',
    },
    {
        name: 'Chidinma O.',
        role: 'Recruiter Partner',
        testimonial:
        'Partnering with RealMoves Connect has been a game-changer. The commission structure is fair, and the RM-bot tools make my job so much easier. A truly professional organization.',
    },
    {
        name: 'Samuel B.',
        role: 'BSc. Student, Canada',
        testimonial:
        'The guidance I received for my application to Canada was top-notch. They know exactly what universities are looking for.',
    },
    {
        name: 'Fatima L.',
        role: 'Parent',
        testimonial:
        'As a parent, I was worried about the process, but RealMoves Connect handled everything with such professionalism. My son is now studying in the USA.',
    },
];

const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-student');

const visaImages = [
  PlaceHolderImages.find((img) => img.id === 'visa-stamp-1'),
  PlaceHolderImages.find((img) => img.id === 'visa-stamp-2'),
  PlaceHolderImages.find((img) => img.id === 'visa-stamp-3'),
].filter((img): img is ImagePlaceholder => !!img);


export default function Home() {
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  return (
    <div className="flex flex-col">
      <section className="relative w-full bg-primary/10 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-primary tracking-tighter">
              Your Trusted Partner in Global Education Placement
            </h1>
            <p className="mt-4 text-lg md:text-xl text-foreground/80">
              We connect students with the right international academic opportunities and empower recruiters through sustainable partnerships.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" className="font-semibold">
                <Link href="/apply">Apply Now</Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="font-semibold">
                <Link href="/become-a-partner">Become a Recruiter</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {heroImage && (
        <section className="container mx-auto px-4 md:px-6 -mt-16">
          <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden shadow-2xl">
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          </div>
        </section>
      )}

      <section id="services" className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              What We Offer
            </h2>
            <p className="mt-4 text-lg text-foreground/70">
              From application to post-admission, we provide comprehensive support for your academic journey.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit">
                    {service.icon}
                  </div>
                  <CardTitle className="mt-4">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/70">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      <section id="rm-bot-tools" className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              RM-bot-Powered Tool for Success
            </h2>
            <p className="mt-4 text-lg text-foreground/70">
              Leverage our cutting-edge RM-bot to find the perfect program.
            </p>
          </div>
          <div className="mt-12 flex justify-center">
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden max-w-lg w-full">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full"><Lightbulb className="h-6 w-6 text-primary"/></div>
                    <CardTitle>Personalized Program Finder</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/70 mb-4">Tell us your background and interests, and our RM-bot will recommend the best-fit programs for you.</p>
                  <Button asChild variant="outline">
                    <Link href="/program-finder">Find Your Program</Link>
                  </Button>
                </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              Success Stories
            </h2>
            <p className="mt-4 text-lg text-foreground/70">
              Hear from students and partners who trust RealMoves Connect.
            </p>
          </div>
           <Carousel
              plugins={[plugin.current]}
              className="w-full mt-12"
              opts={{
                  align: "start",
                  loop: true,
              }}
              onMouseEnter={plugin.current.stop}
              onMouseLeave={plugin.current.reset}
            >
              <CarouselContent>
                  {testimonials.map((testimonial, index) => (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                      <div className="p-1">
                      <Card className="bg-card shadow-lg h-full">
                          <CardContent className="pt-6 flex flex-col justify-between h-full">
                              <blockquote className="text-foreground/80 border-l-2 border-accent pl-4 italic mb-4">
                                  {testimonial.testimonial}
                              </blockquote>
                              <div>
                                <p className="mt-4 font-semibold text-primary">{testimonial.name}</p>
                                <p className="text-sm text-foreground/60">{testimonial.role}</p>
                              </div>
                          </CardContent>
                      </Card>
                      </div>
                  </CarouselItem>
                  ))}
              </CarouselContent>
            </Carousel>
        </div>
      </section>

      <section id="visa-success" className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-primary">
                    Visuals of Our Success
                </h2>
                <p className="mt-4 text-lg text-foreground/70">
                    A glimpse into the successful visa outcomes we help facilitate.
                </p>
            </div>
            <div className="mt-12 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {visaImages.map((image) => (
                <div key={image.id} className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-lg hover:shadow-primary/20 hover:-translate-y-2 transition-all duration-300">
                    <Image
                        src={image.imageUrl}
                        alt={image.description}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>
                ))}
            </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6 py-16 text-center">
          <h2 className="text-3xl font-bold">Ready to Start Your Journey?</h2>
          <p className="mt-2 text-lg opacity-90 max-w-xl mx-auto">
            Whether you are a student or a potential partner, your path to success begins here.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg" variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/apply">I'm a Student</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              <Link href="/become-a-partner">I'm a Recruiter</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
