import React from 'react';
import { MapPin, Phone, Clock, DollarSign, Award } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BUSINESS_INFO, HOURS_DATA } from '../constants';

const BUSY_DATA = [
  { name: 'Mon', visitors: 120 },
  { name: 'Tue', visitors: 135 },
  { name: 'Wed', visitors: 150 },
  { name: 'Thu', visitors: 180 },
  { name: 'Fri', visitors: 250 },
  { name: 'Sat', visitors: 220 },
  { name: 'Sun', visitors: 0 }, // Closed
];

const Info: React.FC = () => {
  return (
    <section id="info" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* Left Column: Details */}
          <div>
            <div className="inline-block bg-arctic-100 text-arctic-800 px-4 py-1 rounded-full text-sm font-semibold mb-4">
              Plan Your Visit
            </div>
            <h2 className="font-display text-4xl font-bold text-slate-900 mb-6">
              Essential Information
            </h2>
            <p className="text-slate-600 mb-8 text-lg">
              Located in the heart of Midtown Anchorage, we are your go-to spot for a quick, delicious meal.
            </p>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="bg-arctic-50 p-3 rounded-lg text-arctic-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Address</h3>
                  <p className="text-slate-600">{BUSINESS_INFO.address}</p>
                  <p className="text-slate-600">{BUSINESS_INFO.cityStateZip}</p>
                  <a href={`https://maps.google.com/?q=${BUSINESS_INFO.address}`} target="_blank" rel="noreferrer" className="text-burger-600 text-sm font-semibold hover:underline mt-1 inline-block">
                    Get Directions
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="bg-arctic-50 p-3 rounded-lg text-arctic-600">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Phone</h3>
                  <p className="text-slate-600">{BUSINESS_INFO.phone}</p>
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-2 text-slate-700 bg-slate-50 p-3 rounded-md">
                   <DollarSign className="text-green-600" size={20} />
                   <span className="font-medium">Great Value ($)</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700 bg-slate-50 p-3 rounded-md">
                   <Award className="text-yellow-500" size={20} />
                   <span className="font-medium">11+ Years in Biz</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Hours & Chart */}
          <div className="bg-slate-50 p-8 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="font-display text-2xl font-bold mb-6 flex items-center gap-2">
              <Clock className="text-arctic-600" /> 
              Operating Hours
            </h3>
            
            <div className="space-y-4 mb-10">
              {HOURS_DATA.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center border-b border-slate-200 pb-3 last:border-0">
                  <span className="font-medium text-slate-700">{item.day}</span>
                  <span className={`font-semibold ${item.hours === 'Closed' ? 'text-burger-600' : 'text-slate-900'}`}>
                    {item.hours}
                  </span>
                </div>
              ))}
            </div>

            {/* Popularity Chart */}
            <div className="mt-8">
              <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Estimated Visitor Traffic</h4>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={BUSY_DATA}>
                    <XAxis 
                      dataKey="name" 
                      tick={{fontSize: 12, fill: '#64748b'}} 
                      axisLine={false} 
                      tickLine={false}
                    />
                    <YAxis hide />
                    <Tooltip 
                      cursor={{fill: '#f1f5f9'}}
                      contentStyle={{backgroundColor: '#1e293b', color: '#fff', borderRadius: '8px', border: 'none'}}
                    />
                    <Bar dataKey="visitors" radius={[4, 4, 0, 0]}>
                      {BUSY_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.visitors === 0 ? '#cbd5e1' : '#0ea5e9'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Info;