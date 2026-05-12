import React from 'react';
import MetaTags from '../components/SEO/MetaTags';

const TermsPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <MetaTags 
        title="Terms and Conditions — PixCraft"
        description="Read the terms and conditions for using PixCraft image tools."
      />

      <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Terms and Conditions</h1>
      
      <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
        <p className="text-lg">
          Welcome to PixCraft. By accessing or using our website, you agree to be bound by these Terms and Conditions.
        </p>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">1. Use of the Site</h2>
          <p>
            PixCraft provides free online image editing tools. You may use these tools for personal or commercial purposes. 
            You are responsible for any content you process through our site.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">2. Intellectual Property</h2>
          <p>
            The software, design, and branding of PixCraft are the intellectual property of PixCraft. 
            You retain all rights to the images you upload and process; we do not claim ownership of your content.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">3. Prohibited Activities</h2>
          <p>
            You agree not to use PixCraft for any illegal activities, including but not limited to 
            processing copyrighted material without permission or distributing harmful content.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">4. Disclaimer of Warranty</h2>
          <p>
            PixCraft is provided "as is" without any warranties. We do not guarantee that the tools 
            will always be available or error-free.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">5. Limitation of Liability</h2>
          <p>
            PixCraft shall not be liable for any damages resulting from the use or inability to use our tools.
          </p>
        </section>

        <section className="pt-8 border-t border-gray-100">
          <p>If you have any questions regarding these terms, please contact us at:</p>
          <p className="font-bold text-gray-900">princeyoutub938@gmail.com</p>
        </section>
      </div>
    </div>
  );
};

export default TermsPage;
