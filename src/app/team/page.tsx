import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Linkedin, Twitter } from 'lucide-react';

const teamMembers = [
  {
    name: 'Jane Doe',
    role: 'Founder & CEO',
    imageId: 'team-member-1',
    social: {
      linkedin: '#',
      twitter: '#',
    },
  },
  {
    name: 'John Smith',
    role: 'Head of Operations',
    imageId: 'team-member-2',
    social: {
      linkedin: '#',
      twitter: '#',
    },
  },
  {
    name: 'Emily Jones',
    role: 'Lead Student Advisor',
    imageId: 'team-member-3',
    social: {
      linkedin: '#',
      twitter: '#',
    },
  },
  {
    name: 'Michael Brown',
    role: 'Partnerships Manager',
    imageId: 'team-member-4',
    social: {
      linkedin: '#',
      twitter: '#',
    },
  },
  {
    name: 'Sarah Wilson',
    role: 'Marketing Lead',
    imageId: 'team-member-5',
    social: {
      linkedin: '#',
      twitter: '#',
    },
  },
];

export default function TeamPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">Meet Our Team</h1>
          <p className="mt-6 text-lg text-foreground/80">
            The passionate individuals dedicated to making your educational dreams a reality.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {teamMembers.map((member, index) => {
            const memberImage = PlaceHolderImages.find((img) => img.id === member.imageId);
            return (
              <Card key={index} className="text-center shadow-lg hover:shadow-primary/20 hover:-translate-y-2 transition-transform duration-300">
                <CardHeader className="items-center p-0 pt-6">
                  {memberImage && (
                    <Image
                      src={memberImage.imageUrl}
                      alt={`Photo of ${member.name}`}
                      width={120}
                      height={120}
                      className="rounded-full"
                      data-ai-hint={memberImage.imageHint}
                    />
                  )}
                  <CardTitle className="mt-4 text-xl">{member.name}</CardTitle>
                </CardHeader>
                <CardContent className="p-4">
                  <p className="text-primary font-medium">{member.role}</p>
                  <div className="mt-4 flex justify-center space-x-3">
                    <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary">
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a href={member.social.twitter} target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary">
                      <Twitter className="h-5 w-5" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
