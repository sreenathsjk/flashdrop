import React from 'react';
import { BLOG_POSTS } from '../data/mockData';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';

export const BlogPage: React.FC = () => {
  return (
    <section className="pt-32 pb-24 min-h-screen bg-[#0b0c10] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono-tech uppercase tracking-widest">
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
            <span>Insights & Industry Trends</span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight">
            FlashCut Photography{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              Journal & Guides
            </span>
          </h1>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Discover expert articles on instant event delivery, wedding lighting, QR photo matching, and viral reel production.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <div key={post.id} className="glass-card glass-card-hover rounded-3xl overflow-hidden border border-white/10 flex flex-col justify-between group">
              <div>
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono-tech text-cyan-400">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/30 uppercase font-bold">
                      {post.category}
                    </span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="font-bold text-white text-lg group-hover:text-cyan-300 transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-white/5 flex items-center justify-between text-xs text-neutral-400 font-mono-tech">
                <span>By {post.author}</span>
                <span>{post.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
