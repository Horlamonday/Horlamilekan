import React from 'react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Zap, Shield, TrendingUp, Home, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Residential() {
  return (
    <div className="flex flex-col">
      <PageHeader 
        title="Power Your Home 24/7 With Solar"
        subtitle="Enjoy uninterrupted electricity for lights, TVs, fans, AC, fridge, and more."
      />

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl font-bold text-solar-blue mb-10">Benefits of Home Solar</h2>
              <div className="grid gap-8">
                {[
                  { icon: Zap, title: 'No more generator noise', desc: 'Enjoy a quiet home environment day and night.' },
                  { icon: TrendingUp, title: 'Save money on fuel', desc: 'Drastically reduce your monthly energy spending.' },
                  { icon: Shield, title: 'Protect your appliances', desc: 'Stable power prevents damage from voltage fluctuations.' },
                  { icon: Home, title: 'Increase property value', desc: 'Solar status makes your home more attractive to buyers.' }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="bg-solar-yellow/10 w-12 h-12 rounded-lg flex items-center justify-center shrink-0 text-solar-yellow">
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
            <div className="order-1 lg:order-2">
              <img 
                src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=1000"
                className="rounded-3xl shadow-2xl"
                alt="Residential solar"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold text-solar-blue mb-12">Ideal For</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              '1–5 bedroom homes',
              'Apartments & duplexes',
              'Estates & off-grid homes'
            ].map((text, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm flex items-center justify-center gap-3">
                <CheckCircle2 className="text-solar-green" />
                <span className="text-lg font-bold text-solar-blue">{text}</span>
              </div>
            ))}
          </div>
          <div className="mt-16 space-x-0 space-y-4 md:space-y-0 md:space-x-6 flex flex-col md:flex-row justify-center">
            <Link to="/contact" className="bg-solar-yellow text-white px-10 py-4 rounded-full font-bold shadow-lg inline-block">
              Get Home Solar Quote
            </Link>
            <Link to="/contact" className="bg-white text-solar-blue border-2 border-solar-blue/10 px-10 py-4 rounded-full font-bold inline-block">
              Book Site Inspection
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
