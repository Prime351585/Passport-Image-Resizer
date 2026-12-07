import React, { useState, useRef } from 'react';
import { PDFDocument, PDFName, PDFNumber, PDFRawStream, PDFArray } from 'pdf-lib';
import type { PDFDict } from 'pdf-lib';

// Embedded JPEG images are re-encoded at this quality, and scaled down so the
// long side is at most MAX_SIDE px (about 200 dpi on an A4 page).
const JPEG_QUALITY = 0.7;
const MAX_SIDE = 2200;

/**
 * Re-encode every embedded JPEG (DCTDecode) image that gets smaller.
 * Scanned and photo-heavy PDFs are mostly such images, so this is where the
 * savings are; re-saving alone barely changes them. Skipped: CMYK images,
 * images with a /Decode array, and other image encodings.
 */
async function recompressImages(pdf: PDFDocument): Promise<number> {
  const ctx = pdf.context;
  let changed = 0;
  for (const [ref, obj] of ctx.enumerateIndirectObjects()) {
    if (!(obj instanceof PDFRawStream)) continue;
    const dict = obj.dict;
    if (dict.get(PDFName.of('Subtype')) !== PDFName.of('Image')) continue;
    const filter = dict.get(PDFName.of('Filter'));
    const isJpeg = filter === PDFName.of('DCTDecode') ||
      (filter instanceof PDFArray && filter.size() === 1 && filter.get(0) === PDFName.of('DCTDecode'));
    if (!isJpeg || dict.get(PDFName.of('Decode'))) continue;
    const cs = dict.get(PDFName.of('ColorSpace'));
    const isGray = cs === PDFName.of('DeviceGray');
    if (cs !== PDFName.of('DeviceRGB') && !isGray) continue; // CMYK, ICC, indexed: leave alone

    try {
      const original = obj.contents;
      const bitmap = await createImageBitmap(new Blob([original], { type: 'image/jpeg' }));
      const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
      const w = Math.max(1, Math.round(bitmap.width * scale));
      const h = Math.max(1, Math.round(bitmap.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      const c2d = canvas.getContext('2d');
      if (!c2d) continue;
      c2d.fillStyle = '#fff'; c2d.fillRect(0, 0, w, h);
      c2d.drawImage(bitmap, 0, 0, w, h);
      bitmap.close();
      const blob: Blob | null = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', JPEG_QUALITY));
      if (!blob) continue;
      const bytes = new Uint8Array(await blob.arrayBuffer());
      if (bytes.length >= original.length * 0.95) continue; // not worth it

      const newDict = dict.clone(ctx) as PDFDict;
      newDict.set(PDFName.of('Width'), PDFNumber.of(w));
      newDict.set(PDFName.of('Height'), PDFNumber.of(h));
      newDict.set(PDFName.of('BitsPerComponent'), PDFNumber.of(8));
      // Canvas always writes colour JPEGs.
      if (isGray) newDict.set(PDFName.of('ColorSpace'), PDFName.of('DeviceRGB'));
      newDict.delete(PDFName.of('DecodeParms'));
      ctx.assign(ref, PDFRawStream.of(newDict, bytes));
      changed++;
    } catch {
      // Undecodable image: keep the original.
    }
  }
  return changed;
}

export default function PDFCompressToolContainer({ className = '' }: { className?: string }) {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [compressedPdfUrl, setCompressedPdfUrl] = useState<string | null>(null);
  const [compressionStats, setCompressionStats] = useState<{original: number, compressed: number} | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isDragging, setIsDragging] = useState(false);

  const selectFile = (file: File | undefined) => {
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      alert('Please choose a PDF file.');
      return;
    }
    setPdfFile(file);
    setCompressedPdfUrl(null);
    setCompressionStats(null);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    selectFile(e.target.files?.[0]);
    e.target.value = '';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    selectFile(e.dataTransfer.files?.[0]);
  };

  const handleCompress = async () => {
    if (!pdfFile) return;
    
    setIsCompressing(true);
    setCompressedPdfUrl(null);
    setCompressionStats(null);

    try {
      const arrayBuffer = await pdfFile.arrayBuffer();
      // Load the PDF. We don't update metadata to keep it small.
      const pdf = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
      if (pdf.isEncrypted) {
        alert('This PDF is password-protected, so it cannot be compressed here. Remove the password first (for example by printing it to a new PDF), then try again.');
        return;
      }
      
      await recompressImages(pdf);
      const compressedBytes = await pdf.save({ useObjectStreams: true });

      // Never hand back a bigger file than the user started with.
      const blob = compressedBytes.length < pdfFile.size
        ? new Blob([compressedBytes], { type: 'application/pdf' })
        : pdfFile;
      const url = URL.createObjectURL(blob);
      
      setCompressedPdfUrl(url);
      setCompressionStats({
        original: pdfFile.size,
        compressed: blob.size
      });
      
    } catch (error) {
      console.error("Error compressing PDF:", error);
      alert("An error occurred while compressing the PDF. It might be corrupted or encrypted.");
    } finally {
      setIsCompressing(false);
    }
  };

  const downloadPdf = () => {
    if (!compressedPdfUrl) return;
    const link = document.createElement('a');
    link.href = compressedPdfUrl;
    link.download = `compressed-${pdfFile?.name || 'document.pdf'}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  const getSavingsPercentage = () => {
    if (!compressionStats) return 0;
    const { original, compressed } = compressionStats;
    if (compressed >= original) return 0;
    return Math.round(((original - compressed) / original) * 100);
  };

  return (
    <div className={`max-w-4xl mx-auto space-y-6 ${className}`}>
      
      {!pdfFile ? (
        <div 
          className={`relative group border-2 border-dashed rounded-3xl p-10 md:p-16 text-center transition-all duration-300 cursor-pointer overflow-hidden hover:border-primary/50 hover:bg-gray-50/50 bg-[#F8F9FA] ${isDragging ? 'border-primary bg-primary/5' : 'border-gray-300'}`}
          onClick={() => fileInputRef.current?.click()}
          onDragOver={handleDragOver}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          {/* Decorative background circles */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl transition-opacity duration-300 group-hover:opacity-70 pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-red-500/10 rounded-full blur-3xl transition-opacity duration-300 group-hover:opacity-70 pointer-events-none" />
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileSelect} 
            accept="application/pdf" 
            className="sr-only" 
          />
          <div className="relative space-y-6 z-10 flex flex-col items-center justify-center">
            <button 
              type="button"
              className="bg-[#E5E7EB] hover:bg-[#D1D5DB] text-gray-900 px-8 md:px-12 py-4 md:py-5 rounded-2xl font-bold text-lg md:text-xl transition-all duration-300 hover:scale-[1.02] inline-flex items-center space-x-3 shadow-sm"
            >
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
              </svg>
              <span>Choose a PDF</span>
            </button>
            
            <p className="text-sm md:text-base text-gray-500 font-medium">
              or drop a PDF file here
            </p>
            <p className="text-xs text-gray-400 mt-4 font-semibold">100% Secure. Processing happens locally in your browser.</p>
          </div>
        </div>
      ) : (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 md:p-8 space-y-8">
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-red-100 text-red-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M11 17h2v-6h-2v6zm1-15C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zM11 9h2V7h-2v2z"/></svg>
              </div>
              <div>
                <h3 className="text-xl font-medium text-gray-900 truncate max-w-[200px] md:max-w-md">
                  {pdfFile.name}
                </h3>
                <p className="text-gray-500">{formatBytes(pdfFile.size)}</p>
              </div>
            </div>
            
            <button 
              onClick={() => { setPdfFile(null); setCompressedPdfUrl(null); setCompressionStats(null); }}
              className="text-gray-400 hover:text-gray-600 p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          {!compressedPdfUrl ? (
            <div className="border-t border-gray-100 pt-8">
              <button
                onClick={handleCompress}
                disabled={isCompressing}
                className="w-full bg-primary hover:bg-primary/90 disabled:bg-gray-300 text-white py-4 px-6 rounded-xl font-medium text-lg transition-colors flex items-center justify-center space-x-3"
              >
                {isCompressing ? (
                  <>
                    <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Compressing...</span>
                  </>
                ) : (
                  <span>Compress PDF</span>
                )}
              </button>
              <p className="text-center text-sm text-gray-500 mt-4">
                Works best on scanned pages and photos: their images are re-saved at a lower quality. Text-only PDFs barely shrink, and you never get a bigger file back.
              </p>
            </div>
          ) : (
            <div className="border-t border-gray-100 pt-8 space-y-6">
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 text-center">
                  <p className="text-sm text-gray-500 mb-1">Original Size</p>
                  <p className="font-semibold text-gray-900">{formatBytes(compressionStats?.original || 0)}</p>
                </div>
                <div className="bg-green-50 rounded-xl p-4 border border-green-100 text-center">
                  <p className="text-sm text-green-600 mb-1">Compressed Size</p>
                  <p className="font-semibold text-green-700">{formatBytes(compressionStats?.compressed || 0)}</p>
                </div>
                <div className="col-span-2 md:col-span-1 bg-primary/5 rounded-xl p-4 border border-primary/20 text-center flex flex-col justify-center">
                  <p className="text-sm text-primary mb-1">Savings</p>
                  <p className="font-semibold text-primary">{getSavingsPercentage()}%</p>
                </div>
              </div>
              {compressionStats && compressionStats.compressed >= compressionStats.original && (
                <p className="text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-lg p-3">
                  This PDF is already as small as this tool can make it, so the download is your original file. Text-only PDFs have little to compress; the biggest savings come from scanned pages and photos.
                </p>
              )}

              <button
                onClick={downloadPdf}
                className="w-full bg-green-500 hover:bg-green-600 text-white py-4 px-6 rounded-xl font-medium text-lg transition-colors flex items-center justify-center space-x-3"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                </svg>
                <span>Download Compressed PDF</span>
              </button>
            </div>
          )}
          
        </div>
      )}
    </div>
  );
}
