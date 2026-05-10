import React from 'react';
import { PageHeader } from '@/components/ui/PageHeader';
import { ArrowRight, MapPin, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Projects() {
  const projects = [
    {
      title: 'Luxury Duplex Solar Installation',
      location: 'Lekki, Lagos',
      type: 'Residential',
      desc: 'A full backup system for a 5-bedroom home, powering ACs, pumping machine and outdoor lighting.',
      img: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Commercial Supermarket System',
      location: 'Ikeja, Lagos',
      type: 'Business',
      desc: 'Hybrid solar solution to keep freezers and lighting running 24/7, reducing monthly generator diesel spend by 70%.',
      img: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Off-Grid Beach House',
      location: 'Ibeju-Lekki',
      type: 'Residential',
      desc: 'Complete off-grid energy storage solution for a remote getaway property.',
      img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Corporate Office Energy Backup',
      location: 'Victoria Island, Lagos',
      type: 'Business',
      desc: 'Seamless transition system ensuring servers and workstation setups never experience power loss.',
      img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800'
    },
    {
       title: 'Church Power Solution',
       location: 'Surulere, Lagos',
       type: 'Business',
       desc: 'Powering sound systems and stage lighting for religious services without generator noise.',
       img: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80&w=800'
    },
    {
       title: 'Pharmacy Cold Chain Storage',
       location: 'Abuja',
       type: 'Business',
       desc: 'Critical backup for medical refrigeration ensuring safe storage of vaccines and medicines.',
       img: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="flex flex-col">
      <PageHeader 
        title="See Our Solar Installations"
        subtitle="Real projects. Real customers. Real results across Nigeria."
      />

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-500">
                <div className="h-64 overflow-hidden relative">
                  <img src={project.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={project.title} />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-solar-blue">
                    {project.type}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-2 text-solar-yellow mb-3 text-sm font-bold">
                    <MapPin size={16} /> {project.location}
                  </div>
                  <h3 className="text-xl font-bold text-solar-blue mb-4 group-hover:text-solar-yellow transition-colors">{project.title}</h3>
                  <p className="text-gray-500 mb-6 leading-relaxed">{project.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 bg-solar-yellow p-12 md:p-20 rounded-[40px] text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Ready to Start Your Solar Project?</h2>
            <Link to="/contact" className="bg-solar-blue text-white px-10 py-4 rounded-full font-bold shadow-xl inline-block hover:scale-105 transition-all">
              Request Site Assessment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
