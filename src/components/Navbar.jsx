import { useEffect, useState } from "react";
import { cn } from '@/lib/utils';

const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Why Germany?', href: '/' },
    { name: 'Learn German', href: '/' },
    { name: 'Study At The University', href: '/' },
    { name: 'Healthcare Profesionals', href: '/' },
    { name: 'Migration Process', href: '/' },
    { name: 'Contact Us', href: '/' },

]

export  const Navbar = () => {
        const [isScrolled, setIsScrolled] = useState(false);

        useEffect(() => {
            const handleScroll = () => {
                setIsScrolled(window.scrollY > 10);
            };

            window.addEventListener('scroll', handleScroll);
            return () => window.removeEventListener('scroll', handleScroll);
        }, []); 

        
return ( <nav 
            className={cn("fixed w-full z-40 transition-all duration-300",
            isScrolled ? 'py-3 bg-background/80 backdrop blur-md shadow-xs' : 'py-5 '
        )}
                >
            <div className="container flex items-center justify-between">
                <a 
                className="text-xl font-bold text-primary flex items-center" href="#hero" 
                >
                  <span className="relative z-10"><span className="text-glow text-foreground">Germany</span>{" "} TGS</span> 
                </a>
                {/*desktop menu*/}
                    <div className="hidden md:flex space-x-8">
                        {navItems.map((item, key) => (
                            <a key = {key} href= {item.href} className="text-foreground/80 hover:text-primary transition-colors duration-300">{item.name}</a>
                        ))}
                    </div>
                {/*mobile menu*/}

            </div>
            </nav>
)}

export default Navbar;