import React from 'react';
import { Instagram, Linkedin, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer
      id="contact"
      className="bg-[#0D1A17] text-leuart-brand py-56 overflow-hidden border-t border-white/5"
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-32 items-start text-center">

          {/* BRAND */}
          <div className="space-y-16 flex flex-col items-center">
            <div className="h-[3rem] md:h-[3.5rem] overflow-hidden">
              <img
                src="images/LEUART-LOGO-BEIGE-04.png"
                alt="Leuart"
                className="h-[90%] w-auto -translate-y-[8%]"
              />
            </div>
            <p className="font-sans text-leuart-brand/80 text-sm leading-relaxed max-w-xs font-light tracking-widest uppercase">
              Architectural precision meets soulful living. Designed and built in Kerala.
            </p>
          </div>

          {/* CONTACT */}
          <div className="space-y-16 flex flex-col items-center">
            <h3 className="font-serif italic text-5xl text-leuart-brand tracking-tight">Connect</h3>
            <div className="space-y-8">
              <span className="text-leuart-brand/40 uppercase text-[9px] tracking-[0.8em] font-bold block">Studio</span>
              <p className="font-sans text-leuart-brand/80 text-base leading-relaxed font-light tracking-wide">
                First floor 4273A2,<br />
                K P Chandran road, Kozhikode,<br />
                Kerala — 673006
              </p>
            </div>
            <div className="space-y-8">
              <span className="text-leuart-brand/40 uppercase text-[9px] tracking-[0.8em] font-bold block">Inquiries</span>
              <p className="font-sans text-leuart-brand text-2xl tracking-[0.1em] font-light">+91 89219 35557</p>
              <a href="mailto:leuartinterior@gmail.com" className="inline-block font-sans text-leuart-brand border-b border-leuart-brand/20 hover:border-leuart-brand transition-all pb-1 italic text-lg font-light">
                leuartinterior@gmail.com
              </a>
            </div>
          </div>

          {/* SOCIAL */}
          <div className="space-y-16 flex flex-col items-center">
            <h3 className="font-serif italic text-5xl text-leuart-brand tracking-tight">Presence</h3>
            <div className="flex items-center justify-center gap-14 pt-4">
              {[
                { Icon: Instagram, href: 'https://instagram.com/leuartinterior' },
                { Icon: Linkedin, href: 'https://linkedin.com/company/leuart' },
                { Icon: Facebook, href: 'https://www.facebook.com/share/17z2LnbPEn/' }
              ].map(({ Icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="text-leuart-brand/80 hover:text-leuart-brand transition-all duration-700 transform hover:scale-125">
                  <Icon size={32} strokeWidth={1} />
                </a>
              ))}
            </div>
          
          </div>

        </div>
      </div>
    </footer>
  );
};