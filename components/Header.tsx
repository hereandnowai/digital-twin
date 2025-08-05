import React from 'react';
import { UserCircle } from 'lucide-react';

const BRAND_LOGO_URL = "https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png";

export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-brand-secondary/70 backdrop-blur-md border-b border-slate-800 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
             <a href="https://hereandnowai.com" target="_blank" rel="noopener noreferrer">
              <img src={BRAND_LOGO_URL} alt="HERE AND NOW AI Logo" className="h-10" />
            </a>
          </div>
          <div className="flex items-center">
            <UserCircle className="h-8 w-8 text-slate-400 hover:text-brand-primary transition-colors" />
          </div>
        </div>
      </div>
    </header>
  );
};