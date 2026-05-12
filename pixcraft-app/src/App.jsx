import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';

// Lazy loaded pages
const HomePage = lazy(() => import('./pages/HomePage'));
const CompressPage = lazy(() => import('./tools/compress/CompressPage'));
const ResizePage = lazy(() => import('./tools/resize/ResizePage'));
const CropPage = lazy(() => import('./tools/crop/CropPage'));
const RotatePage = lazy(() => import('./tools/rotate/RotatePage'));
const WatermarkPage = lazy(() => import('./tools/watermark/WatermarkPage'));
const ConvertPage = lazy(() => import('./tools/convert/ConvertPage'));
const MemePage = lazy(() => import('./tools/meme/MemePage'));
const RemoveBgPage = lazy(() => import('./tools/remove-bg/RemoveBgPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));

// Placeholder for other pages
const NotFoundPage = () => <div className="py-20 text-center text-2xl font-bold text-gray-400">404 - Page Not Found</div>;

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Suspense fallback={
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          }>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/compress-image" element={<CompressPage />} />
              <Route path="/resize-image" element={<ResizePage />} />
              <Route path="/crop-image" element={<CropPage />} />
              <Route path="/rotate-image" element={<RotatePage />} />
              <Route path="/watermark-image" element={<WatermarkPage />} />
              <Route path="/convert-image" element={<ConvertPage />} />
              <Route path="/remove-background" element={<RemoveBgPage />} />
              <Route path="/meme-generator" element={<MemePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
