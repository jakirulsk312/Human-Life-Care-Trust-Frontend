import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about', sectionId: 'about' },
    { name: 'Mission', href: '/mission', sectionId: 'mission' },
    { name: 'Vision', href: '/vision', sectionId: 'vision' },
    { name: 'Projects', href: '/projects', sectionId: 'projects' },
    { name: 'Photo', href: '/photo' },
    { name: 'Video', href: '/video' },
    { name: 'Certificate', href: '/certificate' },
    { name: 'Press Release', href: '/pressreleased' },
     { name: 'Board of Trustees', href: '/members' },
    { name: 'Events', href: '/events' },   
    { name: 'Donate', href: '/donate' },    
    { name: 'Contact', href: '/contact', sectionId: 'contact' },
  ];

  const isActive = (href: string) => location.pathname === href;

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 64;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const handleNavClick = (item: typeof navigation[0]) => {
    setIsMenuOpen(false);
    if (item.href === '/' && item.sectionId && location.pathname === '/') {
      scrollToSection(item.sectionId);
    } else if (item.href === '/' && location.pathname !== '/') {
      navigate('/');
    } else {
      navigate(item.href);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
            <div className="p-1.5 md:p-2 rounded-full bg-green flex-shrink-0">
              <img
                src="/logo.jpeg"
                alt="Human Life Care Logo"
                className="h-8 w-8 sm:h-9 sm:w-9 md:h-11 md:w-11 object-contain"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-bold text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-primary leading-tight whitespace-nowrap">
                Human Life Care
              </span>
              <span className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm text-muted-foreground leading-tight whitespace-nowrap">
                Charitable Trust
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center space-x-3 2xl:space-x-5">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item)}
                className={`text-xs 2xl:text-sm font-medium transition-colors whitespace-nowrap px-1 ${
                  isActive(item.href)
                    ? 'text-primary'
                    : 'text-foreground hover:text-primary'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="xl:hidden flex-shrink-0">
            <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="xl:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-background border-t border-border max-h-[calc(100vh-4rem)] overflow-y-auto">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item)}
                  className={`block w-full text-left px-3 py-2.5 text-sm sm:text-base font-medium transition-colors rounded-md ${
                    isActive(item.href)
                      ? 'text-primary bg-primary/10'
                      : 'text-foreground hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;