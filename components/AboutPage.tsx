import React from 'react';
import { Twitter, Instagram, Linkedin, Facebook, Globe, Heart } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const AboutPage: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden bg-[#0B0B0B] text-white">
      {/* Subtle background glow effects */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />

      {/* SECTION 1: HERO / ABOUT KIIT EVENTS (AT THE TOP) */}
      <section className="relative min-h-screen flex items-center pt-24 pb-20 px-4 sm:px-6 md:px-12 lg:px-24">
        <div className="flex w-full max-w-7xl mx-auto items-stretch gap-4 sm:gap-8 md:gap-16 lg:gap-24">
          
          {/* Vertical Text Left - Visible on all devices */}
          <div className="flex flex-col items-center justify-center">
            <div className="overflow-hidden">
                <p className="vertical-text text-4xl sm:text-6xl md:text-7xl lg:text-9xl font-black text-transparent stroke-text tracking-tighter animate-slide-up uppercase whitespace-nowrap" 
                   style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.8)' }}>
                  KIIT EVENTS
                </p>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex-1 flex flex-col justify-center">
            <AnimatedSection delay={200}>
              <span className="text-cyan-400 font-semibold tracking-widest uppercase text-xs sm:text-sm mb-4 block">KNOW ABOUT KIIT EVENTS</span>
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 tracking-tight leading-none uppercase">
                ABOUT <span className="text-gray-500">KIIT EVENTS</span>
              </h1>
            </AnimatedSection>
            
            <AnimatedSection delay={400} className="max-w-3xl space-y-6">
              <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed font-light">
                KIIT Events is a student-driven digital initiative designed to centralize and simplify access to all official college events within KIIT. Built by students, for students, the platform addresses a common challenge — the <span className="text-white font-normal">lack of structured, accessible information</span> about campus events.
              </p>
              <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed font-light">
                From technical workshops and cultural festivals to sports competitions and society-led programs, KIIT Events serves as a <span className="text-white font-normal">unified hub</span> where students can explore detailed event information, schedules, venues, and registration links in one organized space.
              </p>
              <p className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed font-light italic border-l-2 border-cyan-500/30 pl-4 sm:pl-6">
                The platform not only enhances student awareness and participation but also supports event organizers by reducing dependency on scattered promotions and word-of-mouth communication.
              </p>
            </AnimatedSection>
          </div>
        </div>

        {/* Abstract Background Texture */}
        <div className="absolute inset-0 z-[-1] opacity-5 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
        </div>
      </section>

      {/* SECTION 2: ABOUT KIIT */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold mb-10 tracking-tight">About KIIT</h2>
            <div className="w-20 h-1 bg-cyan-500 mb-10 rounded-full"></div>
          </AnimatedSection>
          
          <AnimatedSection delay={200} className="max-w-4xl space-y-6">
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
              Kalinga Institute of Industrial Technology (KIIT), established in 1992–93 by <span className="text-white italic">Dr. Achyuta Samanta</span>, has grown from a modest educational initiative into one of India’s leading multidisciplinary universities. Located in Bhubaneswar, Odisha, KIIT was granted Deemed-to-be-University status in 2004 and has since earned national and international recognition for excellence in education, research, and innovation.
            </p>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
              KIIT offers a wide range of programs across engineering, management, law, medical sciences, biotechnology, liberal arts, and more. With students from across India and over 60 countries, the university fosters a diverse, inclusive, and globally connected academic environment.
            </p>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
              Beyond academics, KIIT emphasizes holistic development through sports, cultural engagement, entrepreneurship, and social responsibility. With world-class infrastructure, research facilities, and industry collaborations, KIIT continues to empower students to become innovators, leaders, and changemakers of the future.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* SECTION 3: FOUNDER SECTION */}
      <section className="py-32 px-6 md:px-12 lg:px-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Text */}
          <div className="order-2 lg:order-1">
            <AnimatedSection>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">About the Founder</h2>
              <h3 className="text-2xl text-cyan-400 font-semibold mb-8">Dr. Achyuta Samanta</h3>
            </AnimatedSection>
            
            <AnimatedSection delay={200} className="space-y-6 text-gray-400 text-lg leading-relaxed font-light">
              <p>
                Dr. Achyuta Samanta is an educationist, social reformer, and the founder of KIIT and KISS (Kalinga Institute of Social Sciences). Born in a small village in Odisha, he faced significant financial hardships in his early life. Despite these challenges, his determination and commitment to education led him to establish KIIT in 1992 with limited resources but an extraordinary vision.
              </p>
              <p>
                Under his leadership, KIIT has become one of India’s premier educational institutions. In addition, he founded KISS, a globally recognized institution dedicated to providing free education, accommodation, and vocational training to thousands of underprivileged tribal children.
              </p>
              <p>
                Dr. Samanta’s work extends beyond education into social development, rural empowerment, and community upliftment. His contributions have earned him numerous national and international honors. His vision remains centered on making quality education accessible, inclusive, and transformative.
              </p>
            </AnimatedSection>
          </div>

          {/* Right Column: Image */}
          <div className="order-1 lg:order-2 flex flex-col items-center lg:items-end">
            <AnimatedSection className="group relative">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl shadow-black/50 border border-white/5">
                <img 
                  src="https://news.kiit.ac.in/wp-content/uploads/2024/08/Senior-Adviser-750x430.jpg" 
                  alt="Dr. Achyuta Samanta" 
                  className="w-full max-w-md object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent opacity-60"></div>
              </div>
              
              <div className="mt-8 text-center lg:text-right w-full">
                <p className="text-xl font-bold tracking-wide uppercase">Dr. Achyuta Samanta</p>
                <div className="flex justify-center lg:justify-end gap-6 mt-4">
                  <a href="https://achyutasamanta.com/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all">
                    <Globe size={20} />
                  </a>
                  <a href="https://x.com/achyuta_samanta?lang=en" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all">
                    <Twitter size={20} />
                  </a>
                  <a href="https://www.instagram.com/dr.achyutasamanta/?hl=en" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all">
                    <Instagram size={20} />
                  </a>
                  <a href="https://www.linkedin.com/in/achyutasamanta/?originalSubdomain=in" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all">
                    <Linkedin size={20} />
                  </a>
                  <a href="https://www.facebook.com/AchyutaSamanta/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all">
                    <Facebook size={20} />
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FOOTER: ATTRIBUTION */}
      <footer className="w-full py-12 px-6 flex flex-col items-center justify-center border-t border-white/5 bg-black/30">
        <AnimatedSection className="flex flex-col items-center">
            <div className="flex items-center gap-2 text-gray-400 font-light tracking-[0.2em] text-xs sm:text-sm uppercase mb-4 text-center">
              <span>Made with</span>
              <Heart size={16} className="text-red-500 fill-red-500 animate-pulse" />
              <span>for KIITIANS by KIITIANS</span>
            </div>
            <div className="h-px w-12 bg-gray-800 mb-6"></div>
            <p className="text-[10px] text-gray-600 tracking-[0.4em] uppercase text-center">
              KIIT Events
            </p>
        </AnimatedSection>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes slide-up {
          from { transform: rotate(180deg) translateY(100%); opacity: 0; }
          to { transform: rotate(180deg) translateY(0); opacity: 0.7; }
        }
        .animate-slide-up {
          animation: slide-up 1.5s cubic-bezier(0.23, 1, 0.32, 1) forwards;
        }
        .stroke-text {
          -webkit-text-stroke: 1.5px rgba(255,255,255,0.8);
        }
        @media (max-width: 640px) {
          .stroke-text {
            -webkit-text-stroke: 1px rgba(255,255,255,0.8);
          }
        }
      `}} />
    </div>
  );
};

export default AboutPage;