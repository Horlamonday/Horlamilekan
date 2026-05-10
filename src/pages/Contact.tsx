import React, { useState } from 'react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Phone, Mail, MapPin, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Contact() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    propertyType: 'residential',
    spending: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log('Form data:', formData);
    navigate('/thank-you');
  };

  return (
    <div className="flex flex-col">
      <PageHeader 
        title="Get Your Free Solar Quote Today"
        subtitle="Fill the form and our team will contact you within 24 hours for a professional assessment."
      />

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Form */}
            <div className="lg:w-3/5">
              <div className="bg-gray-50 rounded-[40px] p-8 md:p-12 border border-gray-100 shadow-sm">
                <h2 className="text-3xl font-bold text-solar-blue mb-8">Free Solar Assessment</h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-solar-blue uppercase tracking-wider pl-1">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Enter your name"
                      className="bg-white border border-gray-200 rounded-2xl px-6 py-4 outline-none focus:border-solar-yellow transition-colors"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-solar-blue uppercase tracking-wider pl-1">Phone Number</label>
                    <input 
                      required
                      type="tel" 
                      placeholder="+234..."
                      className="bg-white border border-gray-200 rounded-2xl px-6 py-4 outline-none focus:border-solar-yellow transition-colors"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-solar-blue uppercase tracking-wider pl-1">Location</label>
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. Lekki, Lagos"
                      className="bg-white border border-gray-200 rounded-2xl px-6 py-4 outline-none focus:border-solar-yellow transition-colors"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-solar-blue uppercase tracking-wider pl-1">Property Type</label>
                    <select 
                      className="bg-white border border-gray-200 rounded-2xl px-6 py-4 outline-none focus:border-solar-yellow transition-colors appearance-none"
                      value={formData.propertyType}
                      onChange={(e) => setFormData({...formData, propertyType: e.target.value})}
                    >
                      <option value="residential">Residential Home</option>
                      <option value="business">Business / Office</option>
                      <option value="commercial">Industrial / Large Commercial</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-sm font-bold text-solar-blue uppercase tracking-wider pl-1">Monthly fuel/electricity spend (Optional)</label>
                    <input 
                      type="text" 
                      placeholder="How much do you spend on power monthly?"
                      className="bg-white border border-gray-200 rounded-2xl px-6 py-4 outline-none focus:border-solar-yellow transition-colors"
                      value={formData.spending}
                      onChange={(e) => setFormData({...formData, spending: e.target.value})}
                    />
                  </div>
                  <div className="md:col-span-2 pt-4">
                    <button 
                      type="submit" 
                      className="w-full bg-solar-yellow text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-solar-yellow/20 hover:bg-solar-orange transition-all flex items-center justify-center gap-2"
                    >
                      <Send size={20} /> Get My Free Quote
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Info */}
            <div className="lg:w-2/5 space-y-10">
              <div>
                <h3 className="text-2xl font-bold text-solar-blue mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="bg-solar-blue text-white w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                      <Phone size={20} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-gray-400 uppercase">Call Us</div>
                      <div className="text-xl font-bold text-solar-blue">+234 XXX XXX XXXX</div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-solar-green text-white w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                      <MessageSquare size={20} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-gray-400 uppercase">WhatsApp</div>
                      <div className="text-xl font-bold text-solar-blue">Click to chat</div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-solar-yellow text-white w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                      <Mail size={20} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-gray-400 uppercase">Email</div>
                      <div className="text-xl font-bold text-solar-blue">info@lekzysolar.com</div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-gray-100 text-solar-blue w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-gray-400 uppercase">Office</div>
                      <div className="text-xl font-bold text-solar-blue">Lagos, Nigeria (Nationwide Service)</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-solar-blue text-white p-8 rounded-[32px]">
                <h4 className="text-xl font-bold mb-4">What happens next?</h4>
                <ul className="space-y-4">
                  <li className="flex gap-3 text-gray-300">
                    <CheckCircle2 size={18} className="text-solar-yellow shrink-0 mt-1" />
                    <span>Expert call within 24 hours</span>
                  </li>
                  <li className="flex gap-3 text-gray-300">
                    <CheckCircle2 size={18} className="text-solar-yellow shrink-0 mt-1" />
                    <span>Virtual or site inspection</span>
                  </li>
                  <li className="flex gap-3 text-gray-300">
                    <CheckCircle2 size={18} className="text-solar-yellow shrink-0 mt-1" />
                    <span>Exact system design & quote</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
