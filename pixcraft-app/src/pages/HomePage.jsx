import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Sparkles, Smile } from 'lucide-react';
import { TOOLS } from '../constants/tools';
import AdBanner from '../components/Layout/AdBanner';

const HomePage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 bg-gradient-to-b from-blue-50/50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Every image tool you need. Forever free.</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight">
            Professional Image Tools <br />
            <span className="text-primary">Without the Cost</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
            Compress, resize, crop, and convert images instantly in your browser. 
            No signups, no limits, no servers. Your privacy is our priority.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#tools" className="px-8 py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2">
              Get Started Free <ArrowRight className="w-5 h-5" />
            </a>
            <Link to="/about" className="px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center">
              Learn How it Works
            </Link>
          </div>
        </div>
      </section>

      {/* Ad Space */}
      <div className="max-w-7xl mx-auto w-full px-4">
        <AdBanner slot="home-top" format="horizontal" />
      </div>

      {/* Tools Grid Section */}
      <section id="tools" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Our Toolbelt</h2>
              <p className="text-gray-500">Simple, powerful, and ready to use in seconds.</p>
            </div>
            <div className="text-sm font-medium text-gray-400">7 TOOLS AVAILABLE</div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {TOOLS.map((tool) => (
              <Link
                key={tool.id}
                to={tool.route}
                className="group relative bg-white border border-gray-100 p-8 rounded-2xl soft-shadow hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col items-start"
              >
                <div 
                  className="p-4 rounded-2xl mb-6 transition-transform group-hover:scale-110 duration-300"
                  style={{ backgroundColor: `${tool.color}10` }}
                >
                  <tool.icon className="w-8 h-8" style={{ color: tool.color }} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                  {tool.name}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {tool.description}
                </p>
                <div className="mt-auto flex items-center text-sm font-bold text-primary opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                  Use Tool <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why PixCraft Section */}
      <section className="py-20 px-4 bg-gray-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why use PixCraft?</h2>
            <p className="text-gray-500">Built for speed, security, and simplicity.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                <Zap className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold mb-2">100% Free</h4>
              <p className="text-gray-500 text-sm">No subscriptions, no hidden fees, no credit cards. Just free tools.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-6">
                <Smile className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold mb-2">No Signup</h4>
              <p className="text-gray-500 text-sm">Start editing immediately. We don't need your email or data.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-6">
                <Shield className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold mb-2">Privacy First</h4>
              <p className="text-gray-500 text-sm">Files never leave your device. All processing happens in your browser.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold mb-2">No File Limits</h4>
              <p className="text-gray-500 text-sm">Convert or compress as many images as you want without restrictions.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto w-full px-4 mb-20">
        <AdBanner slot="home-bottom" format="horizontal" />
      </div>
    </div>
  );
};

export default HomePage;
