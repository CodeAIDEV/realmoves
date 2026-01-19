import Link from 'next/link';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Linkedin, Twitter, Facebook, Phone, Mail, MapPin } from 'lucide-react';

const quickLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/offers', label: 'Our Offers' },
  { href: '/team', label: 'Team' },
  { href: '/apply', label: 'Applicant page' },
  { href: '/become-a-partner', label: 'Become a Partner' },
];

const legalLinks = [
  { href: '#', label: 'Privacy Policy' },
  { href: '#', label: 'Terms & Conditions' },
];

const socialLinks = [
    { name: 'Facebook', icon: <Facebook className="h-5 w-5" />, href: '#' },
    { name: 'Twitter', icon: <Twitter className="h-5 w-5" />, href: '#' },
    { name: 'LinkedIn', icon: <Linkedin className="h-5 w-5" />, href: '#' },
]

export function Footer() {
  return (
    <footer className="bg-primary/5 border-t">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Icons.logo className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">RealMoves Connect</span>
            </Link>
            <p className="text-sm text-foreground/70">
              Your trusted partner in global education placement.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-primary mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-primary mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-foreground/70">
                <li className="flex items-start">
                    <MapPin className="h-4 w-4 mr-2 mt-1 shrink-0" />
                    <span>KM 23, Lekki Epe Expressway, Ibeju Lekki Lagos, Nigeria</span>
                </li>
                <li className="flex items-center">
                    <Mail className="h-4 w-4 mr-2 shrink-0" />
                    <a href="mailto:realmove@realmovesconnect.com.ng" className="hover:text-primary">realmove@realmovesconnect.com.ng</a>
                </li>
                 <li className="flex items-center">
                    <Phone className="h-4 w-4 mr-2 shrink-0" />
                    <a href="tel:+2348038204008" className="hover:text-primary">+234 8038204008</a>
                </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-primary mb-4">Follow Us</h3>
            <div className="flex space-x-4">
                {socialLinks.map((link) => (
                    <Button key={link.name} variant="ghost" size="icon" asChild>
                        <a href={link.href} aria-label={link.name} className="text-foreground/70 hover:text-primary">
                            {link.icon}
                        </a>
                    </Button>
                ))}
            </div>
             <a href="https://wa.me/2348069699555" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block">
                <Button variant="outline" className="bg-green-500 text-white hover:bg-green-600">
                    Chat on WhatsApp
                </Button>
            </a>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-foreground/60">
          <p>&copy; {new Date().getFullYear()} RealMoves Connect Limited. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
