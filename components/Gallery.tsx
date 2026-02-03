import React, { useState } from 'react';
import { Camera, Upload, Plus } from 'lucide-react';

const INITIAL_IMAGES = [
  "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80", 
  "https://images.unsplash.com/photo-1512485800893-dad6032954b7?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1554679665-f5537f187268?auto=format&fit=crop&w=600&q=80",
];

const Gallery: React.FC = () => {
  const [images, setImages] = useState(INITIAL_IMAGES);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      // Prepend the new image
      setImages([imageUrl, ...images]);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h2 className="font-display text-4xl font-bold text-slate-900">Gallery</h2>
          <p className="text-slate-600 mt-2">A peek inside our kitchen and customer favorites.</p>
        </div>
        
        <div className="flex gap-4">
           <label className="cursor-pointer bg-arctic-500 hover:bg-arctic-600 text-white px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 transition-transform hover:scale-105 shadow-lg">
             <Camera size={18} />
             <span>Add Your Photo</span>
             <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
           </label>
        </div>
      </div>

      <div className="px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {/* Upload Placeholder Visual */}
          <label className="relative border-2 border-dashed border-slate-300 rounded-lg flex flex-col items-center justify-center text-slate-400 hover:text-arctic-500 hover:border-arctic-500 hover:bg-arctic-50 transition-all cursor-pointer h-full">
            <Plus size={32} className="mb-2" />
            <span className="text-sm font-semibold">Upload</span>
            <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
          </label>

          {images.map((src, idx) => (
            <div 
              key={idx} 
              className={`relative overflow-hidden rounded-lg group cursor-pointer h-full ${
                idx % 5 === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <img 
                src={src} 
                alt={`Gallery ${idx + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-bold tracking-widest uppercase text-sm border border-white px-4 py-2 hover:bg-white hover:text-black transition-colors">
                  View
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;