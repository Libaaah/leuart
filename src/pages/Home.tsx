import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout, Lightbulb, PenTool, Plus } from 'lucide-react';
import { galleryImages } from '../data';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Home | Leuart Interior Architecture";
  }, []);

  // Gallery logic
  const allImagePool = [galleryImages.mainImage, ...galleryImages.gallery];
  const displayImages = allImagePool.slice(0, 3);
  const seeMoreBg = allImagePool[3];

  return (
    <div className="w-full overflow-hidden bg-leuart-dark text-leuart-white font-sans">

      {/* ================= HERO SECTION ================= */}
       <section className="relative h-screen w-full flex items-center justify-center bg-leuart-black overflow-hidden">
        <div className="absolute inset-0 z-0">
          
          <div className="absolute inset-0 bg-gradient-to-b from-leuart-black via-transparent to-leuart-dark"></div>
        </div>

        <div className="relative z-10 text-center px-6">
        <h1 className="font-sans text-5xl md:text-8xl leading-[1.05] mb-10 animate-fade-in-up font-medium tracking-tight text-leuart-white">


  Precision in <br />
  <span className="text-leuart-brand block mt-2">
    every corner
  </span>
</h1>

          <p className="font-sans text-[10px] md:text-xs tracking-[0.4em] mb-12 text-white/40 uppercase font-light">
            Curating environments through architectural texture and intentional light.
          </p>
          <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-10 py-4 font-sans uppercase tracking-[0.5em] text-[9px] font-bold transition-all duration-500"
          >
            <span className="relative z-10 group-hover:text-leuart-dark">Projects</span>
            <div className="absolute inset-0 border border-white/20 group-hover:bg-white transition-all"></div>
          </button>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="py-32 container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <h2 className="font-serif text-3xl md:text-5xl text-white/90 italic font-light">
            "We design luxury spaces that feel <span className="text-leuart-brand not-italic">calm</span> and deeply personal."
          </h2>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section id="services" className="py-40 bg-[#0D1A17]/60">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { Icon: Layout, title: 'Residential Design', text: 'Thoughtfully designed homes.' },
              { Icon: Lightbulb, title: 'Lighting & Atmosphere', text: 'Mood-driven lighting plans.' },
              { Icon: PenTool, title: 'Custom Furniture', text: 'Bespoke furniture design.' },
            ].map(({ Icon, title, text }) => (
              <div
                key={title}
                className="p-10 border border-white/5 hover:border-leuart-brand/20 transition-all duration-500 text-center"
              >
                <Icon className="w-8 h-8 text-leuart-brand mx-auto mb-6 stroke-[1px]" />
                <h3 className="font-serif text-2xl mb-4 italic font-light">
                  {title}
                </h3>
                <p className="text-white/40 text-sm font-light tracking-wide">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

       {/* ================= PROJECTS SECTION ================= */}
      <section id="projects" className="py-32 bg-leuart-dark relative border-t border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-24">
            <span className="block font-sans text-[10px] tracking-[0.5em] uppercase text-leuart-brand mb-4 font-bold">Selected Works</span>
            <h2 className="font-serif text-5xl md:text-7xl text-white tracking-tight">Our Projects</h2>
            <div className="w-24 h-px bg-leuart-brand mx-auto mt-8"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-12">
            {displayImages.map((img, index) => (
              <div 
                key={index} 
                className="group relative overflow-hidden rounded-sm shadow-2xl bg-leuart-black aspect-video cursor-pointer"
                onClick={() => navigate('/gallery')}
              >
                <img 
                  src={img} 
                  alt={`Project preview ${index + 1}`} 
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-[2.5s] ease-out opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-leuart-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>
            ))}

            <div 
              onClick={() => navigate('/gallery')}
              className="group relative overflow-hidden rounded-sm shadow-2xl bg-leuart-black aspect-video cursor-pointer"
            >
              <img 
                src={seeMoreBg} 
                alt="View more" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[2.5s] opacity-40"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-leuart-white">
                <div className="w-16 h-16 rounded-full border border-leuart-white/30 flex items-center justify-center mb-6 group-hover:bg-leuart-brand group-hover:border-leuart-brand group-hover:text-leuart-dark transition-all duration-500 transform group-hover:scale-110">
                  <Plus size={32} strokeWidth={1} />
                </div>
                <span className="font-sans text-[10px] uppercase tracking-[0.4em] font-bold">View More</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      

    </div>
  );
};
