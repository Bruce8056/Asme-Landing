import { useEffect, useRef } from 'react';
import { Globe, Instagram, Twitter } from 'lucide-react';
import AboutSection from './components/AboutSection';
import FeaturedVideoSection from './components/FeaturedVideoSection';

const navLinks = ['Features', 'Pricing', 'About'];
const socialLinks = [
  { label: 'Instagram', icon: Instagram },
  { label: 'Twitter', icon: Twitter },
  { label: 'Website', icon: Globe },
];
const fadeDuration = 500;

function Navbar() {
  return (
    <nav className="relative z-20 px-6 py-6">
      <div className="liquid-glass mx-auto flex w-full max-w-6xl items-center justify-between rounded-full px-5 py-3">
        <a href="/" className="flex items-center gap-2 text-lg font-semibold text-white">
          <Globe className="h-5 w-5" aria-hidden="true" />
          <span>Asme</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            Sign Up
          </button>
          <button
            type="button"
            className="liquid-glass rounded-full px-4 py-2 text-sm font-medium text-white transition-colors hover:text-white"
          >
            Login
          </button>
        </div>
      </div>
    </nav>
  );
}

function SocialLinks() {
  return (
    <div className="relative z-20 mt-auto flex justify-center px-6 pb-8 md:pb-10">
      <div className="flex items-center gap-4">
        {socialLinks.map(({ label, icon: Icon }) => (
          <a
            key={label}
            href="/"
            aria-label={label}
            className="liquid-glass rounded-full p-4 text-white/80 hover:bg-white/[0.05] hover:text-white"
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const restartTimeoutRef = useRef<number | null>(null);
  const isFadingOutRef = useRef(false);

  const setVideoOpacity = (opacity: number) => {
    if (videoRef.current) {
      videoRef.current.style.opacity = opacity.toString();
    }
  };

  const fadeVideo = (targetOpacity: number, duration = fadeDuration) => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (fadeFrameRef.current !== null) {
      window.cancelAnimationFrame(fadeFrameRef.current);
    }

    const startOpacity = Number.parseFloat(video.style.opacity || '0');
    const opacityDistance = targetOpacity - startOpacity;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      video.style.opacity = (startOpacity + opacityDistance * progress).toString();

      if (progress < 1) {
        fadeFrameRef.current = window.requestAnimationFrame(animate);
        return;
      }

      fadeFrameRef.current = null;
    };

    fadeFrameRef.current = window.requestAnimationFrame(animate);
  };

  const playVideo = () => {
    void videoRef.current?.play();
  };

  const handleCanPlay = () => {
    isFadingOutRef.current = false;
    playVideo();
    fadeVideo(1);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;

    if (!video || !Number.isFinite(video.duration)) {
      return;
    }

    const remainingTime = video.duration - video.currentTime;

    if (remainingTime <= 0.55 && !isFadingOutRef.current) {
      isFadingOutRef.current = true;
      fadeVideo(0);
    }
  };

  const handleEnded = () => {
    setVideoOpacity(0);

    if (restartTimeoutRef.current !== null) {
      window.clearTimeout(restartTimeoutRef.current);
    }

    restartTimeoutRef.current = window.setTimeout(() => {
      const video = videoRef.current;

      if (!video) {
        return;
      }

      video.currentTime = 0;
      isFadingOutRef.current = false;
      playVideo();
      fadeVideo(1);
    }, 100);
  };

  useEffect(() => {
    return () => {
      if (fadeFrameRef.current !== null) {
        window.cancelAnimationFrame(fadeFrameRef.current);
      }

      if (restartTimeoutRef.current !== null) {
        window.clearTimeout(restartTimeoutRef.current);
      }
    };
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden bg-black">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover object-bottom"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_074625_a81f018a-956b-43fb-9aee-4d1508e30e6a.mp4"
        muted
        autoPlay
        playsInline
        preload="auto"
        style={{ opacity: 0 }}
        onCanPlay={handleCanPlay}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      <Navbar />
      <SocialLinks />
    </section>
  );
}

export default function App() {
  return (
    <>
      <Hero />
      <AboutSection />
      <FeaturedVideoSection />
    </>
  );
}
