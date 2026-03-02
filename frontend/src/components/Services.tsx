import { useRef } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import {
  Code2,
  Brain,
  ShieldCheck,
  BarChart3,
  Smartphone,
  Cloud,
  Headphones,
  Layers,
} from 'lucide-react';

const services = [
  {
    icon: Code2,
    title: 'Product & Platform Engineering',
    description:
      'End-to-end software development with scalable architectures, modern frameworks, and agile delivery for web and enterprise platforms.',
    color: 'from-teal-500 to-cyan-500',
  },
  {
    icon: Brain,
    title: 'AI / Machine Learning',
    description:
      'Harness the power of artificial intelligence and ML to automate processes, gain predictive insights, and drive intelligent decision-making.',
    color: 'from-violet-500 to-purple-500',
  },
  {
    icon: ShieldCheck,
    title: 'Cyber Security',
    description:
      'Comprehensive security assessments, threat detection, compliance management, and proactive defense strategies to protect your digital assets.',
    color: 'from-rose-500 to-pink-500',
  },
  {
    icon: BarChart3,
    title: 'Big Data & Analytics',
    description:
      'Transform raw data into actionable insights with advanced analytics pipelines, data warehousing, and real-time visualization dashboards.',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: Smartphone,
    title: 'Mobile Development',
    description:
      'Native and cross-platform mobile applications that deliver seamless user experiences across iOS and Android devices.',
    color: 'from-blue-500 to-indigo-500',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description:
      'Cloud migration, infrastructure optimization, and managed services on AWS, Azure, and GCP to maximize performance and reduce costs.',
    color: 'from-sky-500 to-cyan-500',
  },
  {
    icon: Layers,
    title: 'Application Design',
    description:
      'User-centric UI/UX design that combines aesthetics with functionality, creating intuitive interfaces that delight users and drive engagement.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Headphones,
    title: 'Remote Technical Support',
    description:
      '24/7 expert technical support and managed services ensuring your systems run smoothly with minimal downtime and maximum efficiency.',
    color: 'from-fuchsia-500 to-violet-500',
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const Icon = service.icon;

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`group relative p-6 rounded-2xl bg-navy-800/60 border border-white/8 hover:border-teal-500/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-500/10 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div
        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
      >
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-lg font-bold text-white mb-3 group-hover:text-teal-300 transition-colors">
        {service.title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
      <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl bg-gradient-to-r from-transparent via-teal-500/0 to-transparent group-hover:via-teal-500/50 transition-all duration-500" />
    </div>
  );
}

export default function Services() {
  const { ref: headingRef, isVisible: headingVisible } = useScrollAnimation();

  return (
    <section id="services" className="py-24 bg-navy-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />
      <div className="absolute -top-40 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          ref={headingRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 transition-all duration-700 ${
            headingVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-sm font-semibold tracking-wide uppercase mb-4">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5">
            Our Core{' '}
            <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Comprehensive technology solutions designed to accelerate your digital transformation
            and drive measurable business outcomes.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
