import React from 'react';
import { MENU_DATA, DAILY_SPECIALS } from '../constants';
import { Flame, Clock } from 'lucide-react';

const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-24 bg-arctic-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-burger-600 font-bold tracking-wider uppercase text-sm">Taste the difference</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-arctic-900 mt-2 mb-4">
            Our Menu
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            From our massive burgers to our specialty sandwiches,
            everything is made to order with fresh ingredients.
          </p>
        </div>

        <div className="space-y-16">
          {MENU_DATA.length > 0 ? (
            MENU_DATA.map((category, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 md:p-12 shadow-lg shadow-slate-200/50">
                <div className="border-b border-slate-100 pb-6 mb-8">
                  <h3 className="font-display text-3xl font-bold text-slate-800">{category.title}</h3>
                  {category.description && (
                    <p className="text-slate-500 mt-2 italic">{category.description}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="group relative flex flex-col h-full">
                      <div className="aspect-w-4 aspect-h-3 mb-4 overflow-hidden rounded-xl bg-slate-100 shadow-inner">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-48 object-cover transform transition-transform duration-500 group-hover:scale-110"
                        />
                        {item.popular && (
                          <div className="absolute top-2 right-2 bg-burger-500 text-white text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1 shadow-sm z-10">
                            <Flame size={12} /> Popular
                          </div>
                        )}
                      </div>

                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-lg text-slate-800 group-hover:text-arctic-600 transition-colors">
                          {item.name}
                        </h4>
                        <span className="font-display font-bold text-lg text-burger-600 shrink-0 ml-4">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>

                      {item.description && (
                        <p className="text-sm text-slate-500 leading-relaxed mt-1 flex-grow">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg shadow-slate-200/50 text-center">
              <div className="mb-8">
                <Clock className="mx-auto text-burger-500 mb-4" size={48} />
                <h3 className="font-display text-3xl font-bold text-slate-800">Our Full Menu is Updating</h3>
                <p className="text-slate-500 mt-2 italic">We're currently refreshing our seasonal offerings. Check back soon!</p>
              </div>

              <div className="border-t border-slate-100 pt-12">
                <h4 className="font-display text-2xl font-bold text-slate-800 mb-8 flex items-center justify-center gap-2">
                  <Flame size={24} className="text-burger-600" />
                  Try Our Featured Specials
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                  {DAILY_SPECIALS.items.map((item, idx) => (
                    <div key={idx} className="group relative flex flex-col text-left">
                      <div className="aspect-w-4 aspect-h-3 mb-4 overflow-hidden rounded-xl bg-slate-100">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-48 object-cover transform transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-lg text-slate-800">{item.name}</h4>
                        <span className="font-display font-bold text-lg text-burger-600">${item.price.toFixed(2)}</span>
                      </div>
                      <p className="text-sm text-slate-500">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Menu;