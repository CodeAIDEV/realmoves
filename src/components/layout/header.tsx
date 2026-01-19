'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Icons } from '@/components/icons';
import {
  Menu,
  Lightbulb,
  Calculator,
  ChevronDown,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const mainNavLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/offers', label: 'Our Offers' },
];

const ctaNavLinks = [
  { href: '/apply', label: 'Apply Now' },
  { href: '/become-a-partner', label: 'Become a Partner' },
];

const toolsLinks = [
    { href: '/program-finder', label: 'Program Finder', icon: <Lightbulb className="mr-2 h-4 w-4" /> },
    { href: '/commission-estimator', label: 'Commission Estimator', icon: <Calculator className="mr-2 h-4 w-4" /> },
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
          <span className="font-bold">GlobalEduConnect</span>
        </Link>

        <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
          {mainNavLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center text-sm font-medium text-foreground/80 transition-colors hover:text-primary focus:outline-none">
              AI Tools <ChevronDown className="ml-1 h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {toolsLinks.map((link) => (
                 <DropdownMenuItem key={link.href} asChild>
                    <Link href={link.href}>{link.icon}{link.label}</Link>
                 </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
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
                <span className="ml-2 font-bold">GlobalEduConnect</span>
              </Link>
              <div className="mt-6 flex flex-col space-y-4">
                {[...mainNavLinks, ...toolsLinks, ...ctaNavLinks].map((link) => (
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
