import React from 'react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Battery, Shield, Zap, Sun, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function BatteryBackup() {
  return (
    <div className="flex flex-col">
      <PageHeader 
        title="Backup Power When You Need It Most"
        subtitle="Store energy and enjoy uninterrupted electricity day and night. Keep your essentials running even when others are in the dark."
      />

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl font-bold text-solar-blue mb-10">Why You Need Battery Storage</h2>
              <div className="grid gap-10">
                {[
                  { icon: Moon, title: 'Power during night & outages', desc: 'Use stored solar energy or grid power when the sun goes down or the grid fails.' },
                  { icon: Shield, title: 'Protect appliances from damage', desc: 'Battery bank acts as a buffer against dirty power and voltage spikes.' },
                  { icon: Zap, title: 'Reduce generator usage', desc: 'No more waking up at 2 AM to fuel the gen. Your batteries take over automatically.' },
                  { icon: Sun, title: 'Peace of mind every day', desc: 'Reliable power you can count on for your family or your business essentials.' }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-5">
                    <div className="bg-solar-yellow/10 w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 text-solar-yellow">
                      <item.icon size={28} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-solar-blue mb-2">{item.title}</h4>
                      <p className="text-gray-600 text-lg">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <img 
                src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=1000"
                className="rounded-3xl shadow-2xl"
                alt="Battery storage solution"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold text-solar-blue mb-8 text-center max-w-2xl mx-auto">Store Your Energy. Manage Your Power.</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">We use high-quality LiFePO4 and Deep Cycle batteries designed for the Nigerian climate.</p>
          <div className="flex justify-center">
            <Link to="/contact" className="bg-solar-yellow text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-solar-orange transition-all">
              Get Backup Power Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// Fixed Moon icon import (it wasn't in my initial thought)
import { Moon } from 'lucide-react';
