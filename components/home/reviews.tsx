'use client';

import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  review: string;
}

/** Approved customer reviews. Renders nothing until there are real ones to show. */
export function Reviews({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const [reviews, setReviews] = useState<Testimonial[]>([]);

  useEffect(() => {
    async function load() {
      try {
        const { data } = await supabase
          .from('testimonials')
          .select('*')
          .eq('is_approved', true)
          .order('created_at', { ascending: false })
          .limit(3);
        if (data) setReviews(data);
      } catch (error) {
        console.error('Could not load reviews', error);
      }
    }
    load();
  }, []);

  if (reviews.length === 0) return null;

  return (
    <section className="bg-sand py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="[text-wrap:balance] font-display text-4xl text-ink lg:text-5xl">{locale === 'ar' ? 'ماذا يقول الركاب' : 'What passengers say'}</h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.id} className="border-t-2 border-gold pt-6">
              <div className="flex gap-1" role="img" aria-label={locale === 'ar' ? `${r.rating} من 5 نجوم` : `${r.rating} out of 5 stars`}>
                {Array.from({ length: r.rating }, (_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-4 text-lg leading-relaxed text-slate-800">{r.review}</blockquote>
              <figcaption className="mt-5 text-sm text-slate-600">
                <span className="font-semibold text-ink">{r.name}</span>, {r.location}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
