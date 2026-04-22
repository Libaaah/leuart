import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, X, Maximize2 } from 'lucide-react';
import { galleryImages } from '../data';

export const Gallery: React.FC = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  useEffect(() => {
    document.title = "Gallery | Leuart Archive";
  }, []);

  const allImages = [galleryImages.mainImage, ...galleryImages.gallery];

  return (
    <div className="w-full bg-leuart-dark min-h-screen pt-48 pb-60">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        
        <div className="mb-32 text-center">
          <span className="block font-sans text-[10px] tracking-[0.8em] uppercase text-leuart-brand mb-6 font-bold">The Collective</span>
          <h1 className="font-serif text-6xl md:text-8xl tracking-tighter text-leuart-white">Our Projects</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {allImages.map((img, index) => (
            <div 
              key={index} 
              onClick={() => setSelectedImage(img)}
              className="group relative overflow-hidden aspect-[16/9] cursor-pointer rounded-sm shadow-2xl bg-leuart-black border border-white/5 transition-all duration-700 ease-out hover:-translate-y-3 hover:shadow-[0_30px_70px_rgba(0,0,0,0.8)] hover:border-white/20"
            >
              <img 
                src={img} 
                alt={`Item ${index}`} 
                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-leuart-black/40 backdrop-blur-md p-4 rounded-full border border-white/20 shadow-xl">
                  <Maximize2 size={24} strokeWidth={1} className="text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <button 
          onClick={() => navigate('/home')}
          className="fixed bottom-12 right-12 z-[60] bg-leuart-brand text-leuart-dark w-16 h-16 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
        >
          <ArrowLeft size={24} />
        </button>
      </div>

      {selectedImage && (
        <div className="fixed inset-0 z-[100] bg-leuart-black/95 backdrop-blur-xl flex items-center justify-center p-6 animate-fade-in" onClick={() => setSelectedImage(null)}>
          <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors">
            <X size={40} strokeWidth={1} />
          </button>
          <img src={selectedImage} alt="Large" className="max-w-full max-h-full object-contain animate-fade-in-up shadow-2xl rounded-sm" />
        </div>
      )}
    </div>
  );
};