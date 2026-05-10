import React from 'react';
import { motion } from 'motion/react';
import { Sun, Shield, Award, Users, Battery, Zap, CheckCircle2, ArrowRight, MessageSquare, Phone, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center pt-20 overflow-hidden bg-solar-blue">
        {/* Background Image/Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-30"
            alt="Solar Panels"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-solar-blue via-solar-blue/80 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1]">
              Reliable Electricity 24/7 — Without <span className="text-solar-yellow">Generator Noise</span> or Fuel Costs
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl font-light">
              We design and install affordable solar power systems for homes and businesses across Nigeria.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/contact" 
                className="bg-solar-yellow hover:bg-solar-orange text-white px-8 py-4 rounded-full text-lg font-bold transition-all transform hover:scale-105 text-center shadow-xl shadow-solar-yellow/20"
              >
                Get Free Solar Quote
              </Link>
              <a 
                href="tel:+2340000000" 
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full text-lg font-bold transition-all text-center"
              >
                Call Now
              </a>
              <a 
                href="https://wa.me/2340000000" 
                className="bg-solar-green hover:bg-green-600 text-white px-8 py-4 rounded-full text-lg font-bold transition-all transform hover:scale-105 text-center flex items-center justify-center gap-2"
              >
                <MessageSquare size={20} /> Chat on WhatsApp
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8">
              {[
                { icon: Shield, text: 'Certified Installers' },
                { icon: Award, text: 'Warranty Included' },
                { icon: Users, text: '200+ Installations' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-white/80">
                  <item.icon className="text-solar-yellow" size={20} />
                  <span className="font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <motion.div {...fadeIn} className="lg:w-1/2">
              <span className="bg-red-50 text-red-600 px-4 py-1.5 rounded-full text-sm font-bold tracking-wider uppercase mb-6 inline-block">The Challenge</span>
              <h2 className="text-3xl md:text-5xl font-bold text-solar-blue mb-8 leading-tight">
                Tired of Blackouts and Rising Fuel Costs?
              </h2>
              <div className="space-y-6 text-lg text-gray-600">
                <p className="flex items-start gap-4">
                  <span className="bg-red-100 p-1 rounded-full mt-1">
                    <X className="text-red-600" size={16} />
                  </span>
                  Power outages interrupt your life and business every day.
                </p>
                <p className="flex items-start gap-4">
                  <span className="bg-red-100 p-1 rounded-full mt-1">
                    <X className="text-red-600" size={16} />
                  </span>
                  Generators are noisy, expensive, and stressful to maintain.
                </p>
                <p className="font-bold text-solar-blue text-xl mt-8">
                  You deserve reliable electricity — without the constant fuel spending.
                </p>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="bg-gray-200 rounded-3xl overflow-hidden aspect-video shadow-2xl">
                 <img 
                   src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=1000" 
                   className="w-full h-full object-cover"
                   alt="Generator alternative"
                 />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-solar-yellow text-white p-8 rounded-2xl shadow-xl max-w-xs">
                 <p className="text-lg font-bold italic">"We finally have peace. No more late-night fuel runs."</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-solar-green/10 text-solar-green px-4 py-1.5 rounded-full text-sm font-bold tracking-wider uppercase mb-6 inline-block">The Solution</span>
            <h2 className="text-3xl md:text-5xl font-bold text-solar-blue mb-6">Switch to Solar and Enjoy Peace of Mind</h2>
            <p className="text-xl text-gray-600">Lekzy Solar provides efficient energy solutions that work for your lifestyle.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Zap, title: 'Silent power', desc: 'Day and night' },
              { icon: Sun, title: 'Freedom', desc: 'From fuel expenses' },
              { icon: Award, title: 'Lower costs', desc: 'In monthly energy' },
              { icon: Shield, title: 'Reliability', desc: 'During outages' }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="bg-solar-yellow/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  <item.icon className="text-solar-yellow" size={32} />
                </div>
                <h3 className="text-xl font-bold text-solar-blue mb-2">{item.title}</h3>
                <p className="text-gray-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link 
              to="/pricing" 
              className="inline-flex items-center gap-2 text-solar-blue font-bold text-lg hover:text-solar-yellow transition-colors group"
            >
              View Solar Solutions <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold text-solar-blue mb-6">Solar Solutions Tailored For You</h2>
              <p className="text-xl text-gray-600">Whether it is for your family or your business, we have the perfect fit.</p>
            </div>
            <Link to="/pricing" className="bg-solar-blue text-white px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-all">
              Explore Our Solutions
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: 'Residential Solar', 
                desc: 'Power your home day and night.', 
                link: '/residential',
                img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800'
              },
              { 
                title: 'Business Solar', 
                desc: 'Reduce operating costs and stay open during outages.', 
                link: '/business',
                img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800'
              },
              { 
                title: 'Battery Backup Systems', 
                desc: 'Store energy and enjoy uninterrupted electricity.', 
                link: '/battery',
                img: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800'
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                {...fadeIn}
                className="group relative h-[400px] rounded-3xl overflow-hidden"
              >
                <img src={service.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={service.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-solar-blue via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-gray-200 mb-6">{service.desc}</p>
                  <Link to={service.link} className="inline-flex items-center gap-2 text-solar-yellow font-bold group-hover:gap-4 transition-all">
                    Learn More <ArrowRight size={20} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-solar-blue text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Going Solar Is Simple</h2>
            <p className="text-xl text-gray-300">We handle everything from consultation to post-installation support.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                step: '01', 
                title: 'Request Free Consultation', 
                desc: 'Tell us about your power needs and current spending.' 
              },
              { 
                step: '02', 
                title: 'Site Inspection & System Design', 
                desc: 'Our engineers visit and design the perfect system for your property.' 
              },
              { 
                step: '03', 
                title: 'Installation & Enjoy 24/7 Power', 
                desc: 'Our experts install and provide ongoing support and warranty.' 
              }
            ].map((step, idx) => (
              <div key={idx} className="relative">
                <div className="text-8xl font-black text-white/5 absolute -top-10 -left-4 pointer-events-none">
                  {step.step}
                </div>
                <div className="relative pt-6">
                  <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-gray-400 text-lg leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link 
              to="/contact" 
              className="bg-solar-yellow hover:bg-solar-orange text-white px-10 py-4 rounded-full text-lg font-bold transition-all shadow-xl shadow-solar-yellow/20 inline-block"
            >
              Book Free Inspection
            </Link>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-5xl font-bold text-solar-blue mb-12">Trusted by Homeowners & Businesses</h2>
              <div className="grid grid-cols-2 gap-8">
                <div className="bg-gray-50 p-8 rounded-2xl border-b-4 border-solar-yellow">
                  <div className="text-4xl font-bold text-solar-blue mb-2">200+</div>
                  <div className="text-gray-500 uppercase tracking-widest text-xs font-bold">Installations Completed</div>
                </div>
                <div className="bg-gray-50 p-8 rounded-2xl border-b-4 border-solar-green">
                  <div className="text-4xl font-bold text-solar-blue mb-2">5+ Years</div>
                  <div className="text-gray-500 uppercase tracking-widest text-xs font-bold">Experience</div>
                </div>
              </div>
              <p className="mt-8 text-xl font-medium text-gray-600">Serving Lagos and nationwide with excellence.</p>
            </div>
            
            <div className="lg:w-1/2 w-full">
              <div className="bg-solar-blue p-10 md:p-16 rounded-[40px] relative text-white">
                <div className="absolute top-10 right-10 text-6xl font-serif text-solar-yellow/20">“</div>
                <p className="text-2xl italic mb-10 leading-relaxed font-light">
                  “Since installing solar, we barely use our generator. Best decision ever!”
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-solar-yellow/20 rounded-full flex items-center justify-center font-bold text-solar-yellow text-xl">A</div>
                  <div>
                    <div className="font-bold text-xl">Ade</div>
                    <div className="text-gray-400">Homeowner, Lagos</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-solar-yellow">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">Ready to Stop Paying for Fuel?</h2>
          <p className="text-2xl text-white/90 mb-12 font-medium">Get reliable electricity today.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link 
              to="/contact" 
              className="bg-solar-blue text-white px-10 py-4 rounded-full text-lg font-bold hover:shadow-2xl transition-all h-16 flex items-center justify-center lg:w-fit"
            >
              Get Free Quote
            </Link>
             <a 
              href="https://wa.me/2340000000" 
              className="bg-solar-green text-white border-2 border-solar-green/20 px-10 py-4 rounded-full text-lg font-bold hover:bg-green-600 transition-all h-16 flex items-center justify-center gap-2 lg:w-fit"
            >
              <MessageSquare size={20} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
