import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, Plane, FileText, Building, Users, Briefcase } from 'lucide-react';

const services = [
  {
    icon: <GraduationCap className="h-10 w-10 text-primary" />,
    title: "Undergraduate & Graduate Admissions",
    description: "We provide end-to-end support for securing admission into Bachelor's, Master's, and PhD programs at top global universities."
  },
  {
    icon: <Plane className="h-10 w-10 text-primary" />,
    title: "Visa Support Services",
    description: "Our experts guide you through the complex visa application process, including documentation, interview preparation, and submission."
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: "Program & Country Selection",
    description: "Using your academic profile and career goals, we help you choose the ideal program and study destination for your success."
  },
  {
    icon: <FileText className="h-10 w-10 text-primary" />,
    title: "SOP & Document Review",
    description: "We help you craft a compelling Statement of Purpose (SOP) and review all application documents to maximize your chances."
  },
  {
    icon: <Building className="h-10 w-10 text-primary" />,
    title: "Post-Admit Support",
    description: "Our support doesn't end with admission. We assist with accommodation, travel arrangements, and pre-departure briefings."
  },
   {
    icon: <Briefcase className="h-10 w-10 text-primary" />,
    title: "Recruiter Partnership",
    description: "Join our network of partners to refer students and earn competitive commissions for every successful placement."
  }
];

export default function OffersPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">Our Services</h1>
          <p className="mt-6 text-lg text-foreground/80">
            We provide a comprehensive suite of services to ensure your journey to studying abroad is smooth, successful, and stress-free.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col text-center items-center p-6 shadow-lg hover:shadow-primary/20 hover:-translate-y-2 transition-transform duration-300">
              <CardHeader className="items-center">
                 <div className="bg-primary/10 rounded-full p-4">
                    {service.icon}
                </div>
                <CardTitle className="mt-4 text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/70">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
