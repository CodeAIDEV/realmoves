import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-office');

const differentiators = [
    "Student-Centered Approach: We prioritize each applicant’s unique goals, academic background, and budget.",
    "Strong Institutional Ties: We collaborate with a wide network of accredited institutions globally.",
    "Recruiter-Friendly System: We run an inclusive partnership model with commission-based income.",
    "Comprehensive Support: From consultation to visa guidance, we walk with our clients every step of the way."
];

export default function AboutPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 md:gap-16 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">Who We Are</h1>
            <p className="mt-6 text-lg text-foreground/80">
              RealMoves Connect Limited is a trusted educational consultancy and international student placement agency dedicated to guiding individuals on their journey to global academic success. Headquartered in Nigeria, we specialize in helping students secure admissions into reputable universities across Canada, the United Kingdom, the United States, Europe, and other top study destinations.
            </p>
             <p className="mt-4 text-lg text-foreground/80">
              Since our inception, we have remained committed to making international education accessible, straightforward, and rewarding for students, families, and partners. Whether you are a first-time applicant, a working professional looking to upskill, or an independent recruiter interested in earning through referrals, RealMoves Connect is your reliable partner.
            </p>
          </div>
           {aboutImage && (
              <div className="mt-10 md:mt-0">
                  <Image
                    src={aboutImage.imageUrl}
                    alt={aboutImage.description}
                    width={600}
                    height={400}
                    className="rounded-xl shadow-lg"
                    data-ai-hint={aboutImage.imageHint}
                  />
              </div>
            )}
        </div>

        <div className="mt-20 grid md:grid-cols-2 gap-16">
            <div className="bg-primary/5 p-8 rounded-lg">
                <h2 className="text-3xl font-bold text-primary">Our Mission</h2>
                <p className="mt-4 text-lg text-foreground/80">
                    To connect aspiring students with the right international academic opportunities while empowering local education influencers and recruiters through sustainable partnerships and transparent collaboration.
                </p>
            </div>
            <div className="bg-primary/5 p-8 rounded-lg">
                <h2 className="text-3xl font-bold text-primary">Our Vision</h2>
                <p className="mt-4 text-lg text-foreground/80">
                   To be the most trusted and accessible gateway to global education across Africa and beyond.
                </p>
            </div>
        </div>

        <div className="mt-20 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">What Sets Us Apart</h2>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-2 gap-8 text-left">
                {differentiators.map((item, index) => (
                    <div key={index} className="flex items-start space-x-4">
                        <CheckCircle className="h-6 w-6 text-accent mt-1 shrink-0" />
                        <p className="text-lg text-foreground/80">{item}</p>
                    </div>
                ))}
            </div>
        </div>
        
        <div className="mt-20">
            <Card className="bg-primary text-primary-foreground shadow-xl">
                <CardContent className="p-10 text-center">
                    <h2 className="text-3xl font-bold">Join Our Network</h2>
                    <p className="mt-4 text-lg opacity-90 max-w-3xl mx-auto">
                        Whether you&apos;re a prospective student or a recruiter looking to partner with a result-oriented agency, RealMoves Connect is ready to serve you with excellence, transparency, and unmatched dedication.
                    </p>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
