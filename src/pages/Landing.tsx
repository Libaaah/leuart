import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Logo } from '../components/Logo';

export const Landing: React.FC = () => {
  const navigate = useNavigate();
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    document.title = 'leuart | Architectural Entrance';
  }, []);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (exiting) return;

      // detect intent to scroll down
      if (e.deltaY > 10) {
        setExiting(true);

        setTimeout(() => {
          navigate('/home');
        }, 700);
      }
    };

    const onTouch = () => {
      if (exiting) return;

      setExiting(true);
      setTimeout(() => {
        navigate('/home');
      }, 700);
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouch);
    };
  }, [navigate, exiting]);

  return (
    <div
      className={`
        fixed inset-0 z-[200]
        bg-leuart-dark
        flex items-center justify-center
        transition-opacity duration-700
        ${exiting ? 'opacity-0' : 'opacity-100'}
      `}
    >
      <div className="animate-fade-in-up scale-110 md:scale-[1.6]">
        <Logo className="h-24 md:h-32" />
      </div>
    </div>
  );
};
