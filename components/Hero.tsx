import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/arcticburgerhero/1920/1080" 
          alt="Juicy Burger" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-arctic-900/90 via-arctic-900/50 to-arctic-900/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <div className="mb-4 flex justify-center space-x-1 animate-fade-in-up">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} className="text-yellow-400 fill-yellow-400 w-6 h-6" />
          ))}
        </div>
        
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white font-bold mb-6 tracking-tight uppercase drop-shadow-lg">
          {BUSINESS_INFO.yearsInBusiness} Years of <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-burger-500 to-orange-400">
            Flavor & Quality
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-200 mb-10 max-w-2xl mx-auto font-light">
          Anchorage's favorite stop for American classics. 
          Big burgers, specialty sandwiches, and good vibes.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#menu" 
            className="group bg-burger-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all hover:bg-burger-700 hover:shadow-burger-500/50 shadow-xl flex items-center justify-center gap-2"
          >
            View Our Menu
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#info" 
            className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all hover:bg-white/20 flex items-center justify-center"
          >
            Visit Us
          </a>
        </div>
      </div>
      
      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-8 h-12 border-2 border-white/50 rounded-full flex justify-center p-2">
          <div className="w-1 h-3 bg-white rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;