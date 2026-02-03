import React from 'react';
import { Facebook, Twitter, Instagram } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <span className="font-display font-bold text-2xl text-white uppercase tracking-tighter block mb-4">
              Arctic Roadrunner
            </span>
            <p className="mb-6 max-w-sm">
              Anchorage's premier fast-food destination. Serving quality burgers and smiles since 2003.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-burger-600 hover:text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-burger-600 hover:text-white transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-burger-600 hover:text-white transition-all">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#menu" className="hover:text-burger-500 transition-colors">Menu</a></li>
              <li><a href="#gallery" className="hover:text-burger-500 transition-colors">Gallery</a></li>
              <li><a href="#reviews" className="hover:text-burger-500 transition-colors">Reviews</a></li>
              <li><a href="#info" className="hover:text-burger-500 transition-colors">Location & Hours</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>{BUSINESS_INFO.phone}</li>
              <li>{BUSINESS_INFO.address}</li>
              <li>{BUSINESS_INFO.cityStateZip}</li>
              <li>
                <a href={BUSINESS_INFO.website} className="text-burger-500 hover:underline">
                  Visit Website
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {year} Arctic Roadrunner. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;