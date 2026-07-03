"use client"
import React, { useState } from 'react';
import { CldUploadWidget, CldImage } from 'next-cloudinary';
import { PremiumCard } from '@/components/ui/PremiumCard';
import { Upload, Image as ImageIcon, Copy, Check } from 'lucide-react';

export default function MediaLibrary() {
  const [copied, setCopied] = useState<string | null>(null);

  // This would eventually fetch from a database, but Cloudinary handles the upload
  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopied(url);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Media Library</h2>
          <p className="text-surface-300 mt-1">Upload and manage your assets.</p>
        </div>

        <CldUploadWidget 
          uploadPreset="ml_default" // You may need to enable "unsigned uploads" in Cloudinary settings
          onSuccess={(result: any) => {
            alert("Upload successful! Refresh to see images.");
          }}
        >
          {({ open }) => (
            <button 
              onClick={() => open()}
              className="bg-white text-black px-6 py-3 rounded-full font-bold hover:opacity-90 transition-all flex items-center space-x-2"
            >
              <Upload size={20} />
              <span>Upload Image</span>
            </button>
          )}
        </CldUploadWidget>
      </div>

      <PremiumCard className="min-h-[400px]">
        {/* Placeholder for images - In a real app, we fetch these from Cloudinary API */}
        <div className="text-center py-20 text-surface-300">
          <ImageIcon size={48} className="mx-auto mb-4 opacity-20" />
          <p>Your uploaded images will appear here.</p>
          <p className="text-xs mt-2">Note: Ensure "Unsigned Uploads" are enabled in Cloudinary Settings -{'>'} Upload.</p>
        </div>
      </PremiumCard>
    </div>
  );
}