import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Image as ImageIcon, ChevronDown, Home, Sparkles, Smile, Stamp } from 'lucide-react';
import { TOOLS } from '../../constants/tools';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-4 lg:gap-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-primary p-1.5 rounded-lg">
                <ImageIcon className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">PixCraft</span>
            </Link>
            
            <Link to="/" className="hidden md:flex items-center gap-1.5 text-gray-500 hover:text-primary font-bold text-sm transition-colors border-l border-gray-100 pl-4 lg:pl-8">
              <Home className="w-4 h-4" /> Home
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
            {/* Direct Tool Buttons */}
            <div className="hidden xl:flex items-center gap-2 border-r border-gray-100 pr-6 mr-2">
              <Link to="/remove-background" className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 text-purple-600 rounded-full font-bold text-[11px] uppercase tracking-wider hover:bg-purple-100 transition-colors">
                <Sparkles className="w-3.5 h-3.5" /> BG Remover
              </Link>
              <Link to="/meme-generator" className="flex items-center gap-1.5 px-3 py-1.5 bg-pink-50 text-pink-600 rounded-full font-bold text-[11px] uppercase tracking-wider hover:bg-pink-100 transition-colors">
                <Smile className="w-3.5 h-3.5" /> Meme Gen
              </Link>
              <Link to="/watermark-image" className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-600 rounded-full font-bold text-[11px] uppercase tracking-wider hover:bg-red-100 transition-colors">
                <Stamp className="w-3.5 h-3.5" /> Watermark
              </Link>
            </div>

            <div className="relative group">
              <button 
                onMouseEnter={() => setIsToolsOpen(true)}
                onMouseLeave={() => setIsToolsOpen(false)}
                className="flex items-center gap-1 text-gray-600 hover:text-primary font-medium transition-colors text-sm"
              >
                All Tools <ChevronDown className={`w-4 h-4 transition-transform ${isToolsOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Dropdown Menu */}
              <div 
                onMouseEnter={() => setIsToolsOpen(true)}
                onMouseLeave={() => setIsToolsOpen(false)}
                className={`absolute left-0 mt-0 w-64 bg-white border border-gray-100 rounded-xl shadow-xl transition-all duration-200 ${isToolsOpen ? 'opacity-100 visible translate-y-2' : 'opacity-0 invisible translate-y-0'}`}
              >
                <div className="p-2 grid grid-cols-1 gap-1">
                  {TOOLS.map((tool) => (
                    <Link
                      key={tool.id}
                      to={tool.route}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                      onClick={() => setIsToolsOpen(false)}
                    >
                      <div className="p-1.5 rounded-md" style={{ backgroundColor: `${tool.color}15` }}>
                        <tool.icon className="w-5 h-5" style={{ color: tool.color }} />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{tool.name}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link to="/about" className="text-gray-600 hover:text-primary font-medium transition-colors text-xs lg:text-sm">About</Link>
            <Link to="/privacy" className="text-gray-600 hover:text-primary font-medium transition-colors text-xs lg:text-sm">Privacy</Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
            >
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden ${isOpen ? 'block' : 'hidden'} border-t border-gray-100 bg-white overflow-y-auto max-h-[85vh]`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-3 rounded-md text-base font-bold text-primary bg-blue-50"
            onClick={() => setIsOpen(false)}
          >
            <Home className="w-5 h-5" /> Home
          </Link>
          
          <div className="grid grid-cols-1 gap-2 p-2">
            <Link to="/remove-background" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-2 py-3 bg-purple-50 text-purple-600 rounded-xl font-bold text-sm uppercase tracking-wide">
              <Sparkles className="w-4 h-4" /> BG Remover
            </Link>
            <div className="grid grid-cols-2 gap-2">
              <Link to="/meme-generator" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-2 py-3 bg-pink-50 text-pink-600 rounded-xl font-bold text-sm uppercase tracking-wide">
                <Smile className="w-4 h-4" /> Meme Gen
              </Link>
              <Link to="/watermark-image" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-2 py-3 bg-red-50 text-red-600 rounded-xl font-bold text-sm uppercase tracking-wide">
                <Stamp className="w-4 h-4" /> Watermark
              </Link>
            </div>
          </div>

          <div className="text-xs font-semibold text-gray-400 px-3 py-2 uppercase tracking-wider border-t border-gray-50 mt-2 pt-4">All Tools</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
            {TOOLS.map((tool) => (
              <Link
                key={tool.id}
                to={tool.route}
                className="flex items-center gap-3 px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
                onClick={() => setIsOpen(false)}
              >
                <tool.icon className="w-5 h-5" style={{ color: tool.color }} />
                {tool.name}
              </Link>
            ))}
          </div>

          <div className="border-t border-gray-100 mt-2 pt-2 space-y-1">
            <Link
              to="/about"
              className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
              onClick={() => setIsOpen(false)}
            >
              About PixCraft
            </Link>
            <Link
              to="/privacy"
              className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
              onClick={() => setIsOpen(false)}
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
              onClick={() => setIsOpen(false)}
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
