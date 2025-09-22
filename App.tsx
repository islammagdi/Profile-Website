import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Portfolio } from "./components/Portfolio";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { Navigation } from "./components/Navigation";
import { useEffect, Suspense, lazy } from "react";

export default function App() {
  useEffect(() => {
    document.title = "Islam Magdi - UI/UX Designer Portfolio";
    
    // Set favicon
    const faviconUrl = "https://res.cloudinary.com/dwi30ki0t/image/upload/v1758462644/IMG_20250501_012812_983_fnqe6p.webp";
    
    // Remove existing favicon links
    const existingFavicons = document.querySelectorAll('link[rel*="icon"]');
    existingFavicons.forEach(favicon => favicon.remove());
    
    // Create and set new favicon
    const favicon = document.createElement('link');
    favicon.rel = 'icon';
    favicon.type = 'image/webp';
    favicon.href = faviconUrl;
    document.head.appendChild(favicon);
    
    // Also set as apple-touch-icon for better mobile support
    const appleTouchIcon = document.createElement('link');
    appleTouchIcon.rel = 'apple-touch-icon';
    appleTouchIcon.href = faviconUrl;
    document.head.appendChild(appleTouchIcon);
  }, []);
  
  return (
    <div className="dark min-h-screen w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" style={{ margin: 0, padding: 0, boxSizing: 'border-box', maxWidth: '100vw', overflowX: 'hidden' }}>
      <div className="fixed inset-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-400/20 via-transparent to-transparent pointer-events-none" />
      
      <Navigation />
      
      <main className="relative z-10 w-full">
        <Hero />
        <About />
        <Portfolio />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}