import React, { useState } from 'react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Plus, Minus, HelpCircle, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

const faqs = [
  {
    question: "How long do solar panels last?",
    answer: "Solar panels are incredibly durable and typically last 25-30 years. At Lekzy Solar, we use premium panels that maintain high efficiency throughout their lifespan with minimal maintenance."
  },
  {
    question: "Will solar work during rain or cloudy days?",
    answer: "Yes, solar systems still generate power during cloudy or rainy days, albeit at a lower capacity. However, our systems include battery storage that keeps your power running using energy stored during sunny periods."
  },
  {
    question: "How long does installation take?",
    answer: "Standard residential installations usually take between 1 to 3 days. Larger commercial projects may take longer depending on the system complexity and capacity."
  },
  {
    question: "Do you offer warranty?",
    answer: "Absolutely. All our installations come with a comprehensive warranty. We provide 5-10 years on inverters/batteries and 20+ years on solar panels, plus a service warranty on our installation work."
  },
  {
    question: "Can solar power my Air Conditioner?",
    answer: "Yes! Modern solar systems can definitely power AC units. We design systems specifically tailored to high-load appliances like ACs, water pumps, and freezers to ensure they run smoothly without grid power."
  },
  {
    question: "Is there a payment plan?",
    answer: "Yes, Lekzy Solar offers flexible financing and installment plans for qualified homes and businesses. We believe in making clean energy affordable for everyone."
  }
];

export function FAQ() {
  return (
    <div className="flex flex-col">
      <PageHeader 
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about going solar in Nigeria."
      />

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx}>
                  <FaqItem question={faq.question} answer={faq.answer} />
                </div>
              ))}
            </div>

            <div className="mt-20 bg-gray-50 rounded-[40px] p-10 md:p-16 text-center border border-gray-100">
              <div className="bg-solar-yellow/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-solar-yellow">
                <HelpCircle size={32} />
              </div>
              <h2 className="text-3xl font-bold text-solar-blue mb-6">Still have questions?</h2>
              <p className="text-xl text-gray-600 mb-10">Our solar experts are happy to help you understand how solar can work for you.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/contact" className="bg-solar-blue text-white px-10 py-4 rounded-full font-bold shadow-lg">
                  Ask Your Question
                </Link>
                <a href="https://wa.me/2340000000" className="bg-solar-green text-white px-10 py-4 rounded-full font-bold flex items-center justify-center gap-2">
                  <MessageSquare size={20} /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`border rounded-2xl transition-all duration-300 ${isOpen ? 'border-solar-yellow bg-solar-yellow/5' : 'border-gray-100 hover:border-gray-300'}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-6 flex justify-between items-center gap-4"
      >
        <span className="text-lg font-bold text-solar-blue">{question}</span>
        <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-solar-yellow text-white' : 'bg-gray-100 text-gray-500'}`}>
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-gray-600 leading-relaxed text-lg">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
