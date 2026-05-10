import React from 'react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Blog() {
  const posts = [
    {
      title: 'Is Solar Energy Really Worth It in Nigeria?',
      desc: 'A comprehensive cost breakdown of solar vs. generators over 5 years. Learn how much you can save.',
      date: 'May 15, 2024',
      author: 'Lekzy Team',
      img: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'How to Maintain Your Solar Batteries for 10+ Years',
      desc: 'Simple tips and tricks to ensure your lithium or deep cycle batteries last as long as possible.',
      date: 'May 10, 2024',
      author: 'Tech Expert',
      img: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Understanding Solar Panel Quality: Tier 1 vs Tier 2',
      desc: 'Don’t get scammed with low-quality panels. Here is what to look for before you buy.',
      date: 'April 28, 2024',
      author: 'Lekzy Team',
      img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Powering Your AC with Solar: What You Need to Know',
      desc: 'Can you run two 2HP ACs on solar? We break down the system requirements and costs.',
      date: 'April 12, 2024',
      author: 'Lekzy Team',
      img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="flex flex-col">
      <PageHeader 
        title="Learn About Solar Energy"
        subtitle="Guides, tips, and cost comparisons to help you make the best decision for your power needs."
      />

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {posts.map((post, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="rounded-3xl overflow-hidden mb-6 h-80">
                  <img src={post.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={post.title} />
                </div>
                <div className="flex items-center gap-6 mb-4 text-sm text-gray-500 font-medium">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-solar-yellow" /> {post.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <User size={16} className="text-solar-yellow" /> {post.author}
                  </div>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-solar-blue mb-4 group-hover:text-solar-yellow transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  {post.desc}
                </p>
                <div className="flex items-center gap-2 text-solar-blue font-bold group-hover:gap-4 transition-all">
                  Read Full Article <ArrowRight size={20} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
