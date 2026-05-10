import React from 'react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Check, ArrowRight, Zap, Sun, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Pricing() {
  const packages = [
    {
      name: 'Starter Package',
      icon: Zap,
      desc: 'Perfect for small homes',
      price: '₦XXX,XXX',
      features: [
        'Powers Lights, TV, Fans',
        '2-4 Solar Panels',
        '1 Lithium Battery',
        'Inverter System',
        'Installation Included'
      ],
      color: 'blue'
    },
    {
      name: 'Standard Package',
      icon: Sun,
      desc: 'Ideal for family homes',
      price: '₦X,XXX,XXX',
      popular: true,
      features: [
        'Powers Fridge, Freezer, Lights, Electronics',
        '6-10 Solar Panels',
        '2 Lithium Batteries',
        'High Capacity Inverter',
        'Remote Monitoring',
        'Advanced Warranty'
      ],
      color: 'yellow'
    },
    {
      name: 'Premium Package',
      icon: Award,
      desc: 'For large homes & businesses',
      price: '₦X,XXX,XXX',
      features: [
        'Powers Air Conditioners & Pumps',
        '12+ Solar Panels',
        '4+ Lithium Batteries',
        'Industrial Grade Inverter',
        'Premium Maintenance Plan',
        'Dedicated Support'
      ],
      color: 'green'
    }
  ];

  return (
    <div className="flex flex-col">
      <PageHeader 
        title="Affordable Solar Packages for Every Budget"
        subtitle="We offer flexible pricing and payment plans to make your switch to clean energy as smooth as possible."
      />

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, idx) => (
              <div 
                key={idx} 
                className={`relative bg-white border border-gray-100 rounded-[32px] p-8 md:p-10 shadow-sm hover:shadow-2xl transition-all flex flex-col h-full ${pkg.popular ? 'border-solar-yellow scale-105 z-10' : ''}`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-solar-yellow text-white px-6 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                
                <div className="mb-8">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${pkg.color === 'yellow' ? 'bg-solar-yellow/10 text-solar-yellow' : pkg.color === 'blue' ? 'bg-solar-blue/10 text-solar-blue' : 'bg-solar-green/10 text-solar-green'}`}>
                    <pkg.icon size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-solar-blue mb-2">{pkg.name}</h3>
                  <p className="text-gray-500 mb-6">{pkg.desc}</p>
                  <div className="text-3xl font-bold text-solar-blue mb-0">
                    Starting from <span className="block text-4xl mt-2">{pkg.price}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-10 flex-grow">
                  {pkg.features.map((feature, fidx) => (
                    <div key={fidx} className="flex items-start gap-3">
                      <div className="bg-solar-green/10 p-1 rounded-full mt-1">
                        <Check size={14} className="text-solar-green" />
                      </div>
                      <span className="text-gray-600 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link 
                  to="/contact" 
                  className={`w-full py-4 rounded-full font-bold text-center transition-all ${pkg.popular ? 'bg-solar-yellow text-white shadow-lg' : 'bg-solar-blue text-white hover:bg-opacity-90'}`}
                >
                  Get Exact Quote
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Financing Section */}
      <section className="py-24 bg-solar-blue text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-white/5 border border-white/10 rounded-[40px] p-10 md:p-20 relative overflow-hidden">
             <div className="relative z-10 max-w-2xl">
               <span className="text-solar-yellow font-bold uppercase tracking-widest text-sm mb-4 inline-block">Payment Options</span>
               <h2 className="text-3xl md:text-5xl font-bold mb-8">Go Solar Without Paying Everything Upfront</h2>
               <p className="text-xl text-gray-300 mb-10 leading-relaxed font-light">
                 We believe clean energy should be accessible to everyone. We offer flexible installment plans tailored to your budget.
               </p>
               <Link to="/contact" className="bg-solar-yellow text-white px-10 py-4 rounded-full font-bold shadow-xl inline-block hover:bg-solar-orange transition-all">
                 Ask About Financing
               </Link>
             </div>
             {/* Abstract circle decor */}
             <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-96 h-96 bg-solar-yellow/10 rounded-full blur-[100px] pointer-events-none"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
