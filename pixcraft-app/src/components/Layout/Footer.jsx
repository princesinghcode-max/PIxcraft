import React from 'react';
import { Link } from 'react-router-dom';
import { Image as ImageIcon, Youtube, Mail, ShieldCheck } from 'lucide-react';
import { TOOLS } from '../../constants/tools';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-primary p-1.5 rounded-lg">
                <ImageIcon className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">PixCraft</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              The ultimate free online image toolkit. All processing happens in your browser. 
              We never upload or store your files. Privacy-first, forever free.
            </p>
            <div className="flex items-center gap-4 text-gray-400">
              <a href="https://youtube.com/@raashiprince?si=GZntoK_WXn40RL-P" target="_blank" rel="noopener noreferrer" className="hover:text-red-600 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="mailto:princeyoutub938@gmail.com" className="hover:text-gray-600 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Tools Column 1 */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Tools</h3>
            <ul className="space-y-2">
              {TOOLS.slice(0, 4).map((tool) => (
                <li key={tool.id}>
                  <Link to={tool.route} className="text-gray-500 hover:text-primary text-sm transition-colors">{tool.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools Column 2 */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">More Tools</h3>
            <ul className="space-y-2">
              {TOOLS.slice(4).map((tool) => (
                <li key={tool.id}>
                  <Link to={tool.route} className="text-gray-500 hover:text-primary text-sm transition-colors">{tool.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-500 hover:text-primary text-sm transition-colors">About PixCraft</Link></li>
              <li><Link to="/privacy" className="text-gray-500 hover:text-primary text-sm transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-gray-500 hover:text-primary text-sm transition-colors">Terms of Service</Link></li>
              <li className="pt-2">
                <div className="flex items-center gap-2 text-success font-medium text-xs">
                  <ShieldCheck className="w-4 h-4" />
                  100% Secure & Private
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs text-center md:text-left">
            © {new Date().getFullYear()} PixCraft. Designed for creators, powered by your browser.
          </p>
          <div className="flex gap-6">
            <span className="text-gray-300 text-[10px] uppercase tracking-widest font-bold">Made with ❤️ for the Web</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
