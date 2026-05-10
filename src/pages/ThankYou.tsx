import React from 'react';
import { PageHeader } from '@/components/ui/PageHeader';
import { CheckCircle2, MessageSquare, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ThankYou() {
  return (
    <div className="flex flex-col min-h-[80vh] justify-center">
      <section className="py-24 bg-white text-center">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto">
            <div className="bg-solar-green/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 text-solar-green">
              <CheckCircle2 size={48} />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-solar-blue mb-6">Thank You!</h1>
            <p className="text-2xl text-solar-blue/80 mb-8 font-light">Your request has been received.</p>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              Our solar expert will contact you shortly to discuss your energy needs and schedule an assessment.
            </p>

            <div className="bg-solar-yellow/5 border border-solar-yellow/10 rounded-[32px] p-8 mb-12">
              <h3 className="text-xl font-bold text-solar-blue mb-4">Want a faster response?</h3>
              <p className="text-gray-600 mb-8">Chat with us directly on WhatsApp while you wait.</p>
              <a 
                href="https://wa.me/2340000000" 
                className="bg-solar-green text-white px-10 py-4 rounded-full font-bold shadow-xl inline-flex items-center gap-2 hover:scale-105 transition-all"
              >
                <MessageSquare size={20} /> Chat on WhatsApp
              </a>
            </div>

            <Link to="/" className="text-solar-blue font-bold flex items-center justify-center gap-2 hover:text-solar-yellow transition-colors">
              <ArrowLeft size={20} /> Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
