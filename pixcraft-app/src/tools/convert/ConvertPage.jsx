import React, { useState } from 'react';
import { Download, RefreshCw, Trash2, CheckCircle, ArrowRight, HelpCircle, FileStack } from 'lucide-react';
import JSZip from 'jszip';
import DropZone from '../../components/UI/DropZone';
import AdBanner from '../../components/Layout/AdBanner';
import MetaTags from '../../components/SEO/MetaTags';
import { convertImage } from './convertLogic';
import { formatSize } from '../compress/compressLogic';

const ConvertPage = () => {
  const [files, setFiles] = useState([]);
  const [targetFormat, setTargetFormat] = useState('image/png');
  const [quality, setQuality] = useState(92);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedFiles, setProcessedFiles] = useState([]);

  const handleFilesSelected = (newFiles) => {
    setFiles(prev => [...prev, ...newFiles]);
  };

  const handleConvert = async () => {
    setIsProcessing(true);
    try {
      const results = await Promise.all(
        files.map(file => convertImage(file, targetFormat, quality / 100))
      );
      setProcessedFiles(results);
    } catch (error) {
      console.error('Conversion error:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadAll = async () => {
    if (processedFiles.length === 1) {
      const link = document.createElement('a');
      link.href = processedFiles[0].url;
      link.download = processedFiles[0].name;
      link.click();
      return;
    }

    const zip = new JSZip();
    processedFiles.forEach((file) => {
      zip.file(file.name, file.blob);
    });

    const content = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(content);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pixcraft-converted-images.zip';
    link.click();
  };

  const clear = () => {
    setFiles([]);
    setProcessedFiles([]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <MetaTags 
        title="Convert Image Format Online Free — PixCraft"
        description="Convert JPG to PNG, PNG to JPG, WebP to JPG and more. Free image converter online."
      />

      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Convert Image</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Convert between JPG, PNG, and WebP instantly. Supports batch processing and custom quality. 
          Everything happens in your browser.
        </p>
      </div>

      <AdBanner slot="convert-top" format="horizontal" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12">
        {/* Left Column: List */}
        <div className="lg:col-span-2 space-y-8">
          {files.length === 0 ? (
            <DropZone onFilesSelected={handleFilesSelected} multiple={true} />
          ) : (
            <div className="bg-white border border-gray-100 rounded-3xl soft-shadow overflow-hidden">
              <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                <div className="flex items-center gap-2">
                  <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded-full">
                    {files.length}
                  </span>
                  <span className="font-bold text-gray-900 uppercase tracking-wider text-xs">Files Ready</span>
                </div>
                <button onClick={clear} className="text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1.5 text-xs font-bold uppercase">
                  <Trash2 className="w-4 h-4" /> Clear All
                </button>
              </div>

              <div className="max-h-[500px] overflow-y-auto">
                {files.map((file, idx) => {
                  const processed = processedFiles[idx];
                  return (
                    <div key={idx} className="p-4 border-b border-gray-50 flex items-center justify-between hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-4 truncate">
                        <div className="w-12 h-12 rounded-xl bg-gray-100 flex-shrink-0 flex items-center justify-center overflow-hidden">
                          <img 
                            src={URL.createObjectURL(file)} 
                            alt="preview" 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="truncate">
                          <div className="text-sm font-bold text-gray-900 truncate">{file.name}</div>
                          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                            {file.type.split('/')[1]} • {formatSize(file.size)}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        {processed && (
                          <>
                            <div className="text-right">
                              <div className="text-[10px] font-bold text-success uppercase tracking-widest mb-0.5">Converted</div>
                              <div className="text-xs font-bold text-gray-900">{formatSize(processed.size)}</div>
                            </div>
                            <CheckCircle className="w-5 h-5 text-success" />
                          </>
                        )}
                        {!processed && (
                          <div className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Waiting</div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {processedFiles.length === 0 && (
                <div className="p-6 bg-white flex justify-center border-t border-gray-50">
                  <button
                    onClick={() => document.querySelector('input[type="file"]').click()}
                    className="text-xs font-bold text-primary hover:underline flex items-center gap-2 uppercase tracking-widest"
                  >
                    + Add More Files
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Settings */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-100 rounded-3xl p-8 soft-shadow sticky top-24">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <FileStack className="w-5 h-5 text-primary" /> Conversion Settings
            </h3>
            
            <div className="space-y-8">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase mb-4 block">Convert To</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'JPG', value: 'image/jpeg' },
                    { label: 'PNG', value: 'image/png' },
                    { label: 'WebP', value: 'image/webp' },
                  ].map(fmt => (
                    <button 
                      key={fmt.value}
                      onClick={() => setTargetFormat(fmt.value)}
                      className={`py-3 rounded-xl text-sm font-bold border transition-all ${targetFormat === fmt.value ? 'bg-primary border-primary text-white shadow-lg shadow-blue-100' : 'bg-white border-gray-100 text-gray-600 hover:border-gray-200'}`}
                    >
                      {fmt.label}
                    </button>
                  ))}
                </div>
              </div>

              {(targetFormat === 'image/jpeg' || targetFormat === 'image/webp') && (
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-gray-400 uppercase">Quality</label>
                    <span className="text-primary font-bold text-xs">{quality}%</span>
                  </div>
                  <input 
                    type="range" min="1" max="100" value={quality}
                    onChange={(e) => setQuality(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                </div>
              )}

              {!processedFiles.length ? (
                <button
                  onClick={handleConvert}
                  disabled={!files.length || isProcessing}
                  className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-blue-700 disabled:bg-gray-200 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
                >
                  {isProcessing ? <RefreshCw className="w-5 h-5 animate-spin" /> : 'Convert All'}
                </button>
              ) : (
                <div className="space-y-4">
                  <button
                    onClick={downloadAll}
                    className="w-full py-4 bg-success text-white rounded-2xl font-bold text-lg hover:bg-green-600 transition-all shadow-lg shadow-green-100 flex items-center justify-center gap-2"
                  >
                    <Download className="w-5 h-5" />
                    Download All {processedFiles.length > 1 ? `(${processedFiles.length})` : ''}
                  </button>
                  <button
                    onClick={clear}
                    className="w-full py-4 bg-white text-gray-600 border border-gray-200 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                  >
                    Start New
                  </button>
                </div>
              )}
            </div>
          </div>
          <AdBanner slot="convert-side" format="rectangle" />
        </div>
      </div>

      {/* FAQ Section */}
      <section className="mt-24 pt-20 border-t border-gray-100">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 flex items-center gap-3">
          <HelpCircle className="w-8 h-8 text-primary" />
          Frequently Asked Questions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Which format should I use?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Use PNG if you need transparency. Use JPG for standard photos to save space. Use WebP for the best performance on modern websites.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Does converting to JPG affect transparency?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Yes, JPG does not support transparency. If you convert a transparent PNG to JPG, we will automatically fill the background with white.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Is there a batch limit?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              You can convert up to 50 images at a time. This keeps the browser responsive while processing your files.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 soft-shadow">
            <h4 className="font-bold text-gray-900 mb-3">Will the image quality drop?</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Converting to PNG is lossless. For JPG and WebP, we use a high quality setting (92% by default) to ensure your images look perfect.
            </p>
          </div>
        </div>
      </section>

      <AdBanner slot="convert-bottom" format="horizontal" />
    </div>
  );
};

export default ConvertPage;
