import React, { useState } from 'react';
import { Download, RefreshCw, Trash2, ShieldCheck, Sparkles, HelpCircle, Info } from 'lucide-react';
import DropZone from '../../components/UI/DropZone';
import AdBanner from '../../components/Layout/AdBanner';
import MetaTags from '../../components/SEO/MetaTags';
import { removeBackground } from './removeBgLogic';

const RemoveBgPage = () => {
  const [file, setFile] = useState(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedFile, setProcessedFile] = useState(null);
  const [error, setError] = useState(null);

  const handleFileSelected = (files) => {
    const selectedFile = files[0];
    setFile(selectedFile);
    const reader = new FileReader();
    reader.addEventListener('load', () => setImageSrc(reader.result));
    reader.readAsDataURL(selectedFile);
    setProcessedFile(null);
    setError(null);
  };

  const getErrorMessage = (error) => {
    if (!error) return 'Failed to remove background. Please try again or use a different image.';
    if (error.message === 'NO_API_CONFIG') {
      return 'Background removal is not configured. Add API keys in your .env file and restart the app.';
    }
    if (error.message === 'NO_PRIMARY_API_KEY') {
      return 'Primary remove.bg API key is missing. Please set VITE_REMOVE_BG_API_KEY.';
    }
    if (error.message === 'NO_FALLBACK_CONFIG') {
      return 'Cloudinary fallback configuration is missing. Please set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET.';
    }
    return 'Failed to remove background. Please try again or use a different image.';
  };

  const handleRemoveBg = async () => {
    setIsProcessing(true);
    setError(null);
    try {
      const result = await removeBackground(file);
      setProcessedFile(result);
    } catch (err) {
      console.error('Removal error:', err);
      setError(getErrorMessage(err));
    } finally {
      setIsProcessing(false);
    }
  };

  const clear = () => {
    setFile(null);
    setImageSrc(null);
    setProcessedFile(null);
    setError(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <MetaTags 
        title="Remove Background Online Free — PixCraft"
        description="Automatically remove image backgrounds with AI for free. Fast, high-quality, and easy to use."
      />

      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Remove Background</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Use powerful AI to remove the background from your images in seconds. 
          Perfect for product photos, profile pictures, and more.
        </p>
      </div>

      <AdBanner slot="removebg-top" format="horizontal" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12">
        {/* Left Column: Preview */}
        <div className="lg:col-span-2 space-y-8">
          {!imageSrc ? (
            <DropZone onFilesSelected={handleFileSelected} multiple={false} />
          ) : (
            <div className="space-y-6">
              <div className="bg-white border border-gray-100 rounded-3xl p-4 soft-shadow flex flex-col items-center">
                <div className="w-full flex justify-between items-center mb-4 px-2">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    {processedFile ? 'Result (Transparent PNG)' : 'Original Image'}
                  </span>
                  <button onClick={clear} className="text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="relative w-full min-h-[400px] bg-gray-50 rounded-2xl overflow-hidden border border-gray-50 flex items-center justify-center p-4 checkerboard">
                  <img 
                    src={processedFile ? processedFile.url : imageSrc} 
                    alt="Background removal preview" 
                    className="max-w-full max-h-[600px] object-contain shadow-xl rounded-lg"
                  />
                  {isProcessing && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                      <div className="flex flex-col items-center gap-4">
                        <RefreshCw className="w-10 h-10 text-primary animate-spin" />
                        <span className="text-sm font-bold text-gray-900 animate-pulse">AI is working...</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {error && (
                <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-medium">
                  {error}
                </div>
              )}

              <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl flex gap-3">
                <Info className="w-5 h-5 text-amber-600 shrink-0" />
                <p className="text-xs text-amber-700 leading-relaxed font-medium">
                  <strong>Privacy Note:</strong> This specific tool uses secure external AI APIs (remove.bg / Cloudinary) to process your image. Your files are only used for processing and are not stored permanently.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Actions */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-100 rounded-3xl p-8 soft-shadow sticky top-24">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" /> Magic Action
            </h3>
            
            <div className="space-y-6">
              {!processedFile ? (
                <button
                  onClick={handleRemoveBg}
                  disabled={!imageSrc || isProcessing}
                  className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-blue-700 disabled:bg-gray-200 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
                >
                  {isProcessing ? <RefreshCw className="w-5 h-5 animate-spin" /> : 'Remove Background'}
                </button>
              ) : (
                <div className="space-y-4">
                  <a
                    href={processedFile.url}
                    download={`no-bg-${file?.name || 'image.png'}`}
                    className="w-full py-4 bg-success text-white rounded-2xl font-bold text-lg hover:bg-green-600 transition-all shadow-lg shadow-green-100 flex items-center justify-center gap-2"
                  >
                    <Download className="w-5 h-5" />
                    Download PNG
                  </a>
                  <button
                    onClick={() => setProcessedFile(null)}
                    className="w-full py-4 bg-white text-gray-600 border border-gray-200 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                  >
                    Try Again
                  </button>
                </div>
              )}

              <div className="pt-6 border-t border-gray-50">
                <div className="flex items-center gap-2 text-success font-bold text-xs uppercase tracking-wider mb-4">
                  <ShieldCheck className="w-4 h-4" /> Professional AI Quality
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Our tool automatically detects subjects and removes backgrounds with pixel-perfect precision. Works best with people, products, and animals.
                </p>
              </div>
            </div>
          </div>
          <AdBanner slot="removebg-side" format="rectangle" />
        </div>
      </div>

      <style jsx>{`
        .checkerboard {
          background-image: linear-gradient(45deg, #f0f0f0 25%, transparent 25%),
            linear-gradient(-45deg, #f0f0f0 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, #f0f0f0 75%),
            linear-gradient(-45deg, transparent 75%, #f0f0f0 75%);
          background-size: 20px 20px;
          background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
        }
      `}</style>

      {/* FAQ Section */}
      <section className="mt-24 pt-20 border-t border-gray-100">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 flex items-center gap-3">
          <HelpCircle className="w-8 h-8 text-primary" />
          Frequently Asked Questions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">How does background removal work?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              We use advanced Artificial Intelligence (AI) that is trained to identify the main subject of an image and precisely separate it from its background.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Is this tool free to use?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Yes! Like all tools on PixCraft, the background remover is free. We provide a certain number of high-quality removals per day at no cost.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">What kind of images work best?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              The AI works best when there is a clear subject in the foreground, such as a person, animal, car, or product, with a distinct background.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Can I use the results for commercial projects?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Yes, you can use the processed images for both personal and commercial projects. The images are provided as transparent PNGs.
            </p>
          </div>
        </div>
      </section>

      <AdBanner slot="removebg-bottom" format="horizontal" />
    </div>
  );
};

export default RemoveBgPage;
