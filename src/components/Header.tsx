import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-slate-900 cursor-pointer" onClick={() => scrollToSection('home')}>
              Grace Community Church
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-slate-700 hover:text-slate-900 transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-slate-700 hover:text-slate-900 transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="text-slate-700 hover:text-slate-900 transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('ministries')} className="text-slate-700 hover:text-slate-900 transition-colors">
              Ministries
            </button>
            <button onClick={() => scrollToSection('events')} className="text-slate-700 hover:text-slate-900 transition-colors">
              Events
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-slate-700 hover:text-slate-900 transition-colors">
              Contact
            </button>
            <Button onClick={() => scrollToSection('contact')}>Visit Us</Button>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <button onClick={() => scrollToSection('home')} className="text-slate-700 hover:text-slate-900 transition-colors text-left">
                Home
              </button>
              <button onClick={() => scrollToSection('about')} className="text-slate-700 hover:text-slate-900 transition-colors text-left">
                About
              </button>
              <button onClick={() => scrollToSection('services')} className="text-slate-700 hover:text-slate-900 transition-colors text-left">
                Services
              </button>
              <button onClick={() => scrollToSection('ministries')} className="text-slate-700 hover:text-slate-900 transition-colors text-left">
                Ministries
              </button>
              <button onClick={() => scrollToSection('events')} className="text-slate-700 hover:text-slate-900 transition-colors text-left">
                Events
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-slate-700 hover:text-slate-900 transition-colors text-left">
                Contact
              </button>
              <Button onClick={() => scrollToSection('contact')} className="w-full">Visit Us</Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
