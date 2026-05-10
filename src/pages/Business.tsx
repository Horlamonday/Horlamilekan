import React from 'react';
import { PageHeader } from '@/components/ui/PageHeader';
import { TrendingDown, Users, Zap, Briefcase, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Business() {
  return (
    <div className="flex flex-col">
      <PageHeader 
        title="Cut Business Costs & Stay Open During Outages"
        subtitle="Never shut down because of power failure again. Reliable solar energy for your business operations."
      />

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=1000"
                className="rounded-3xl shadow-2xl"
                alt="Business solar"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-solar-blue mb-10">Business Solar Benefits</h2>
              <div className="space-y-8">
                {[
                  { icon: TrendingDown, title: 'Reduce fuel and diesel costs', desc: 'Directly impact your bottom line by cutting operational energy expenses.' },
                  { icon: Users, title: 'Keep customers comfortable', desc: 'Ensure ACs, lights, and equipment stay on even during grid failure.' },
                  { icon: Zap, title: 'Improve productivity', desc: 'No downtime for your team when the grid goes down.' },
                  { icon: Briefcase, title: 'Predictable energy costs', desc: 'Lock in your energy budget with solar for decades.' }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="bg-solar-blue/10 w-12 h-12 rounded-lg flex items-center justify-center shrink-0 text-solar-blue">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-solar-blue mb-1">{item.title}</h4>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-solar-blue text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Ideal For</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Shops & supermarkets',
              'Offices',
              'Restaurants',
              'Schools & churches'
            ].map((item, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-sm border border-white/10 p-8 rounded-2xl">
                 <div className="text-solar-yellow mb-4 flex justify-center"><CheckCircle2 size={32} /></div>
                 <h4 className="text-xl font-bold">{item}</h4>
              </div>
            ))}
          </div>
          <div className="mt-16 flex flex-col md:flex-row justify-center gap-6">
            <Link to="/contact" className="bg-solar-yellow text-white px-10 py-4 rounded-full font-bold shadow-lg">
              Get Business Solar Quote
            </Link>
            <Link to="/contact" className="bg-white text-solar-blue px-10 py-4 rounded-full font-bold">
              Schedule Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
