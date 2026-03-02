import { useScrollAnimation } from '../hooks/useScrollAnimation';
import {
  Users,
  Clock,
  TrendingUp,
  Lightbulb,
  Award,
  Globe2,
  Handshake,
  Rocket,
} from 'lucide-react';

const advantages = [
  {
    icon: Users,
    title: 'Expert Team',
    description:
      'Seasoned professionals with deep expertise across diverse technology domains and industry verticals.',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description:
      'Round-the-clock technical support ensuring your systems remain operational and your business never stops.',
  },
  {
    icon: TrendingUp,
    title: 'Proven Results',
    description:
      'A track record of 147+ successful projects delivering measurable ROI and tangible business outcomes.',
  },
  {
    icon: Lightbulb,
    title: 'Innovative Solutions',
    description:
      'Cutting-edge approaches leveraging the latest technologies to solve complex business challenges.',
  },
  {
    icon: Award,
    title: 'Quality Assurance',
    description:
      'Rigorous quality standards and best practices embedded throughout every stage of delivery.',
  },
  {
    icon: Globe2,
    title: 'Global Reach',
    description:
      'Serving clients across industries worldwide with localized expertise and global delivery capabilities.',
  },
  {
    icon: Handshake,
    title: 'Long-term Partnership',
    description:
      'We build lasting relationships, providing continuous support and guidance beyond project completion.',
  },
  {
    icon: Rocket,
    title: 'Agile Delivery',
    description:
      'Flexible, iterative delivery methodology that adapts to changing requirements and accelerates time-to-market.',
  },
];

export default function WhyChooseUs() {
  const { ref: headingRef, isVisible: headingVisible } = useScrollAnimation();

  return (
    <section id="why-us" className="py-24 bg-navy-950 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />

      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(20,184,166,0.6) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div
          ref={headingRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 transition-all duration-700 ${
            headingVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-sm font-semibold tracking-wide uppercase mb-4">
            Our Advantage
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5">
            Why Choose{' '}
            <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              UpSmart?
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            We combine deep technical expertise with a client-first mindset to deliver
            solutions that truly make a difference.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((item, index) => {
            const Icon = item.icon;
            return (
              <AdvantageCard key={item.title} item={item} Icon={Icon} index={index} />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AdvantageCard({
  item,
  Icon,
  index,
}: {
  item: (typeof advantages)[0];
  Icon: React.ElementType;
  index: number;
}) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`group text-center p-6 rounded-2xl bg-gradient-to-b from-navy-800/80 to-navy-800/40 border border-white/8 hover:border-teal-500/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg hover:shadow-teal-500/10 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div className="w-14 h-14 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-teal-500/20 group-hover:border-teal-500/40 transition-all duration-300">
        <Icon className="w-7 h-7 text-teal-400" />
      </div>
      <h3 className="text-white font-bold text-base mb-2 group-hover:text-teal-300 transition-colors">
        {item.title}
      </h3>
      <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
    </div>
  );
}
