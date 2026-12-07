import React, { useState, useEffect } from 'react';
import UploadPreview, { type UploadedImage } from './UploadPreview';
import ImageResizer, { renderResized, type ResizePreset, type ResizeSettings } from './ImageResizer';
import { extForMime, loadImage, mimeOfDataUrl, withExt } from '../utils/imageOutput';


const ImageToolContainer: React.FC<{ preset?: ResizePreset }> = ({ preset }) => {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [latestSettings, setLatestSettings] = useState<ResizeSettings | null>(null);
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedUrls, setProcessedUrls] = useState<{name: string, url: string}[]>([]);
  
  // Need first image dimensions to pass to ImageResizer
  const [firstImageDim, setFirstImageDim] = useState<{width: number, height: number}>({width: 0, height: 0});

  const handleBatchUpload = (uploaded: UploadedImage[]) => {
    setImages(uploaded);
    setProcessedUrls([]);
    
    if (uploaded.length > 0) {
      const img = new Image();
      img.onload = () => {
        setFirstImageDim({ width: img.width, height: img.height });
      };
      img.src = uploaded[0].dataUrl;
    }
  };

  const handleRemove = (index?: number) => {
    if (typeof index === 'number') {
      setImages(prev => prev.filter((_, i) => i !== index));
    } else {
      setImages([]);
    }
    setProcessedUrls([]);
  };

  const handleResizeUpdate = (resizedImage: string, settings: ResizeSettings) => {
    setLatestSettings(settings);
  };


  const processBatch = async () => {
    if (images.length === 0 || !latestSettings) return;
    setIsProcessing(true);
    setProcessedUrls([]);
    
    try {
      // Loaded on demand: JSZip is ~95 KB and only needed when downloading
      const { default: JSZip } = await import('jszip');
      const zip = new JSZip();
      const results: {name: string, url: string}[] = [];

      for (const imgData of images) {
        const img = await loadImage(imgData.dataUrl);
        const mime = mimeOfDataUrl(imgData.dataUrl);
        const resultUrl = renderResized(img, latestSettings, mime);
        // Name by the format actually produced (Safari writes PNG when asked for WebP)
        const newName = withExt(imgData.name, extForMime(mimeOfDataUrl(resultUrl)), "_resized");
        zip.file(newName, resultUrl.split(",")[1], {base64: true});
        results.push({ name: newName, url: resultUrl });
      }

      setProcessedUrls(results);

      if (results.length > 1) {
        const content = await zip.generateAsync({type: "blob"});
        const zipUrl = URL.createObjectURL(content);
        
        const link = document.createElement('a');
        link.href = zipUrl;
        link.download = `resized_batch.zip`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else if (results.length === 1) {
        const link = document.createElement('a');
        link.href = results[0].url;
        link.download = results[0].name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

    } catch (e) {
      console.error(e);
      alert('Error resizing images');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      <div className={`grid grid-cols-1 ${images.length > 0 ? 'xl:grid-cols-2' : ''} gap-4 md:gap-6`}>
        
        <div className={`space-y-4 md:space-y-6 ${images.length === 0 ? 'max-w-3xl mx-auto w-full' : ''}`}>
          <UploadPreview
            onBatchUpload={handleBatchUpload}
            onImageRemove={handleRemove}
            maxSizeMB={20}
            storageKey="resize-tool-image"
            className="w-full"
            showPreview={false}
            multiple={true}
          />
          
          {images.length > 0 && latestSettings && (
            <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
              <button
                onClick={processBatch}
                disabled={isProcessing}
                className="w-full md:w-auto bg-primary hover:bg-primary/90 disabled:bg-gray-300 text-white py-3 px-8 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                    <span>{images.length > 1 ? `Resize ${images.length} Images` : 'Resize Image'}</span>
                  </>
                )}
              </button>

              {processedUrls.length > 0 && (
                <div className="mt-6 border-t border-gray-100 pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    Resize Complete
                  </h3>
                  <p className="text-sm text-gray-500">
                    {images.length > 1 ? 'Your ZIP file download should start automatically.' : 'Your file download should start automatically.'}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="space-y-4 md:space-y-6">
          {images.length > 0 && (
            <>
              {images.length > 1 && (
                <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl text-sm text-blue-800">
                  <strong>Batch Mode:</strong> You are editing settings for the first image. These settings will be applied to all <strong>{images.length}</strong> images in your batch.
                </div>
              )}
              <ImageResizer
                imageData={images[0].dataUrl}
                originalWidth={firstImageDim.width}
                originalHeight={firstImageDim.height}
                onResize={handleResizeUpdate}
                preset={preset}
                className="w-full"
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageToolContainer;