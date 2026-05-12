import React from 'react';
import { Shield, Zap, Heart, Coffee } from 'lucide-react';
import MetaTags from '../components/SEO/MetaTags';

const AboutPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <MetaTags 
        title="About PixCraft — Free Online Image Tools"
        description="Learn more about PixCraft, the 100% free online image editor that respects your privacy."
      />

      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6">About PixCraft</h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Our mission is to provide professional-grade image editing tools to everyone, 
          completely free, without tracking or hidden costs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div className="space-y-4">
          <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">Privacy First</h3>
          <p className="text-gray-600 leading-relaxed">
            Most online tools upload your images to their servers. We don't. 
            PixCraft uses the power of your own browser to process images locally. 
            Your files never leave your device, ensuring total privacy.
          </p>
        </div>

        <div className="space-y-4">
          <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mb-6">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">Blazing Fast</h3>
          <p className="text-gray-600 leading-relaxed">
            Since there's no uploading or downloading to a server, processing is near-instant. 
            We leverage modern web technologies like the Canvas API and WebAssembly 
            to give you a desktop-like experience in your browser.
          </p>
        </div>

        <div className="space-y-4">
          <div className="w-12 h-12 bg-pink-100 rounded-2xl flex items-center justify-center text-pink-600 mb-6">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">Forever Free</h3>
          <p className="text-gray-600 leading-relaxed">
            No "Pro" plans, no "Premium" features, no watermarks. Every tool we build 
            is available to everyone for free. We support the site through minimal 
            display advertising, keeping the tools free for life.
          </p>
        </div>

        <div className="space-y-4">
          <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600 mb-6">
            <Coffee className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">Built for You</h3>
          <p className="text-gray-600 leading-relaxed">
            Whether you're a student, a social media manager, or a developer, 
            PixCraft is designed to save you time. We're constantly adding new 
            tools based on user feedback.
          </p>
        </div>
      </div>

      <div className="bg-gray-50 rounded-3xl p-12 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Want to support us?</h2>
        <p className="text-gray-600 mb-8">
          The best way to support PixCraft is to share it with your friends and colleagues. 
          The more people use it, the better we can make it!
        </p>
        <a href="mailto:princeyoutub938@gmail.com" className="text-primary font-bold hover:underline">
          Contact Us: princeyoutub938@gmail.com
        </a>
      </div>
    </div>
  );
};

export default AboutPage;
