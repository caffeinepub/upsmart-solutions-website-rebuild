import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      'UpSmart Solutions transformed our data infrastructure completely. Their big data analytics platform gave us insights we never thought possible, driving a 40% improvement in operational efficiency.',
    name: 'Sarah Mitchell',
    role: 'CTO',
    company: 'FinTech Innovations Inc.',
    initials: 'SM',
    color: 'from-teal-500 to-cyan-500',
  },
  {
    quote:
      'The cybersecurity assessment and implementation by UpSmart was thorough and professional. We now have complete confidence in our security posture. Their team is truly world-class.',
    name: 'James Rodriguez',
    role: 'VP of Technology',
    company: 'HealthCare Systems Ltd.',
    initials: 'JR',
    color: 'from-violet-500 to-purple-500',
  },
  {
    quote:
      'Working with UpSmart on our mobile application was a game-changer. They delivered a polished, high-performance app on time and within budget. The user feedback has been overwhelmingly positive.',
    name: 'Priya Sharma',
    role: 'Product Director',
    company: 'RetailTech Global',
    initials: 'PS',
    color: 'from-amber-500 to-orange-500',
  },
  {
    quote:
      'Their AI/ML solutions have automated our most complex workflows, saving us hundreds of hours monthly. UpSmart\'s expertise in machine learning is unmatched in the industry.',
    name: 'Michael Chen',
    role: 'CEO',
    company: 'Logistics Dynamics Corp.',
    initials: 'MC',
    color: 'from-blue-500 to-indigo-500',
  },
];

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: (typeof testimonials)[0];
  index: number;
}) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`relative p-7 rounded-2xl bg-navy-800/60 border border-white/8 hover:border-teal-500/20 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-500/5 flex flex-col ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Quote icon */}
      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${testimonial.color} flex items-center justify-center mb-5 opacity-80`}>
        <Quote className="w-5 h-5 text-white" />
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      {/* Quote text */}
      <p className="text-slate-300 text-sm leading-relaxed flex-1 mb-6 italic">
        "{testimonial.quote}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-white/8">
        <div
          className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
        >
          {testimonial.initials}
        </div>
        <div>
          <div className="text-white font-semibold text-sm">{testimonial.name}</div>
          <div className="text-slate-500 text-xs">
            {testimonial.role} · {testimonial.company}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const { ref: headingRef, isVisible: headingVisible } = useScrollAnimation();

  return (
    <section id="testimonials" className="py-24 bg-navy-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-500/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-500/20 to-transparent" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          ref={headingRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 transition-all duration-700 ${
            headingVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-sm font-semibold tracking-wide uppercase mb-4">
            Client Stories
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5">
            What Our{' '}
            <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Don't just take our word for it — hear from the businesses we've helped
            transform through technology.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
