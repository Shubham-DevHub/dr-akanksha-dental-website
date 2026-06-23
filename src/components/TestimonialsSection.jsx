import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    author: 'Priya Sharma',
    role: 'Patient',
    text: "Professional guidance and excellent treatment experience with complete care throughout the procedure. Dr. Akanksha made my wisdom tooth extraction completely painless.",
    rating: 5,
  },
  {
    author: 'Rahul Deshmukh',
    role: 'Implant Patient',
    text: "I received a dental implant from Dr. Auti. Her precision and modern approach gave me my confidence back. Highly recommended for oral surgery in Maharashtra.",
    rating: 5,
  },
  {
    author: 'Anjali Patil',
    role: 'Patient',
    text: "Very transparent treatment planning. The clinic is equipped with the latest technology, and Dr. Akanksha takes the time to explain every step of the process clearly.",
    rating: 5,
  }
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex((current) => (current === 0 ? testimonials.length - 1 : current - 1));
  };

  return (
    <section className="relative overflow-hidden bg-card/40 py-28" id="testimonials">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="reveal text-center">
          <p className="eyebrow">Patient Experience</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-foreground">
            Stories of <em className="italic text-gradient-blue not-italic-fix">care.</em>
          </h2>
        </div>
      <div className="mt-16 grid">
        {testimonials.map((t, idx) => (
          <article 
            key={idx} 
            className={`[grid-area:1/1] mx-auto w-full max-w-3xl rounded-3xl glass p-8 sm:p-10 text-center shadow-soft transition-all duration-700 md:p-14 ${idx === activeIndex ? 'opacity-100 z-10 translate-y-0 scale-100' : 'opacity-0 z-0 pointer-events-none translate-y-4 scale-95'}`}
          >
            <div className="flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 text-yellow-500 fill-yellow-500" />
              ))}
            </div>
            <p className="mt-6 font-display text-xl sm:text-2xl leading-relaxed md:text-3xl text-foreground">
              “{t.text}”
            </p>
            <div className="mt-8 flex flex-col items-center gap-1">
              <span className="font-bold text-foreground">{t.author}</span>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary/80">{t.role}</span>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-center gap-6">
        <button 
          onClick={prevSlide}
          aria-label="Previous testimonial"
          className="rounded-full bg-background p-2 text-muted-foreground shadow-soft transition-colors hover:text-foreground"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, idx) => (
            <button 
              key={idx}
              aria-label={`Show testimonial ${idx + 1}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 ${idx === activeIndex ? 'w-8 bg-primary' : 'w-2 bg-foreground/20'}`}
            />
          ))}
        </div>
        <button 
          onClick={nextSlide}
          aria-label="Next testimonial"
          className="rounded-full bg-background p-2 text-muted-foreground shadow-soft transition-colors hover:text-foreground"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      </div>
    </section>
  );
}
