'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Icons } from '@/components/icons';
import { Menu } from 'lucide-react';
import { cn } from '@/lib/utils';

const mainNavLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/offers', label: 'Our Offers' },
  { href: '/team', label: 'Team' },
  { href: '/program-finder', label: 'Program Finder' },
];

const ctaNavLinks = [
  { href: '/apply', label: 'Applicant page' },
  { href: '/become-a-partner', label: 'Become a Partner' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link
      href={href}
      className={cn(
        'transition-colors hover:text-primary',
        pathname === href ? 'text-primary font-semibold' : 'text-foreground/80'
      )}
      onClick={() => setIsOpen(false)}
    >
      {children}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Icons.logo className="h-6 w-6 text-primary" />
          <span className="font-bold">RealMoves Connect</span>
        </Link>

        <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
          {mainNavLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="hidden items-center space-x-4 md:flex">
            {ctaNavLinks.map((link) => (
              <Button key={link.href} asChild variant={link.href === '/apply' ? 'default' : 'outline'} size="sm">
                <Link href={link.href}>{link.label}</Link>
              </Button>
            ))}
          </nav>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <Link href="/" className="flex items-center" onClick={() => setIsOpen(false)}>
                <Icons.logo className="h-6 w-6 text-primary" />
                <span className="ml-2 font-bold">RealMoves Connect</span>
              </Link>
              <div className="mt-6 flex flex-col space-y-4">
                {[...mainNavLinks, ...ctaNavLinks].map((link) => (
                   <NavLink key={link.href} href={link.href}>
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
