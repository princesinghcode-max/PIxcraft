import React from 'react';
import MetaTags from '../components/SEO/MetaTags';

const PrivacyPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <MetaTags 
        title="Privacy Policy — PixCraft"
        description="Learn how PixCraft protects your data. We never upload or store your images."
      />

      <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Privacy Policy</h1>
      
      <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
        <p className="text-lg">
          At PixCraft, we take your privacy extremely seriously. Unlike many other online image tools, 
          we have designed our application so that your files never leave your device whenever possible.
        </p>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">1. Data Processing</h2>
          <p>
            Most of our tools (Compression, Resize, Crop, Rotate, Watermark, Convert, Meme Generator) process your images 
            locally in your web browser using HTML5 Canvas API. Your images for these tools never leave your device.
          </p>
          <p>
            The <strong>Background Remover</strong> tool uses secure external AI APIs (remove.bg and Cloudinary) to process your images. 
            When using this specific tool, your image is securely transmitted to these APIs for processing and is not stored permanently 
            by PixCraft.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">2. Data Collection</h2>
          <p>
            We do not collect personal information such as names, email addresses, or phone numbers. 
            We use Google Analytics to collect anonymous usage data (like which tools are most popular) 
            to help us improve the service. This data is not linked to your identity.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">3. Advertising</h2>
          <p>
            We use Google AdSense to show advertisements. These ads help us keep PixCraft free for everyone. 
            Google may use cookies to serve ads based on your prior visits to our website or other websites. 
            You can opt out of personalized advertising by visiting Google's Ad Settings.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">4. Cookies</h2>
          <p>
            We use minimal cookies for essential functionality and for anonymous analytics. 
            By using PixCraft, you consent to the use of these cookies.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">5. Changes to This Policy</h2>
          <p>
            We may update our Privacy Policy from time to time. Any changes will be posted on this page.
          </p>
        </section>

        <section className="pt-8 border-t border-gray-100">
          <p>If you have any questions about our privacy practices, please contact us at:</p>
          <p className="font-bold text-gray-900">princeyoutub938@gmail.com</p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPage;
