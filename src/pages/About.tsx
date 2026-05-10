import React from 'react';
import { PageHeader } from '@/components/ui/PageHeader';
import { CheckCircle2, Award, Shield, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export function About() {
  return (
    <div className="flex flex-col">
      <PageHeader 
        title="Powering Nigeria With Reliable Solar Energy"
        subtitle="Lekzy Solar is committed to helping homes and businesses enjoy dependable electricity through high-quality solar solutions."
      />

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
               <img 
                 src="https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?auto=format&fit=crop&q=80&w=1000" 
                 className="rounded-3xl shadow-2xl"
                 alt="Our story"
               />
            </div>
            <div className="lg:w-1/2">
              <span className="text-solar-yellow font-bold uppercase tracking-widest text-sm mb-4 inline-block">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold text-solar-blue mb-8">Helping Nigerians escape unreliable power</h2>
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  We started Lekzy Solar with one mission: Help Nigerians escape unreliable power and expensive fuel.
                </p>
                <p>
                  Today, we have installed solar systems for homes, offices, shops, and schools — delivering dependable electricity every day.
                </p>
                <p>
                  Our journey is personal. We know the frustration of a noisy generator interrupting a quiet evening or a power outage halting business operations. We are here to change that narrative.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-solar-blue mb-6">Why Choose Us</h2>
            <p className="text-xl text-gray-600">We prioritize quality, transparency, and long-term support.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Award, title: 'Certified Installers', desc: 'Experienced professionals you can trust.' },
              { icon: Shield, title: 'Premium Equipment', desc: 'Only the best solar panels and batteries.' },
              { icon: Users, title: 'Honest Pricing', desc: 'No hidden fees, ever.' },
              { icon: CheckCircle2, title: 'Lifetime Support', desc: 'After-installation warranty and care.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <div className="bg-solar-blue/5 w-14 h-14 rounded-full flex items-center justify-center mb-6 text-solar-blue">
                  <item.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-solar-blue mb-2">{item.title}</h3>
                <p className="text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link to="/contact" className="bg-solar-yellow text-white px-8 py-4 rounded-full font-bold hover:bg-solar-orange transition-all inline-block shadow-lg">
              Request a Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
