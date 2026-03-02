import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { CheckCircle2, Target, Eye, Heart } from 'lucide-react';

const values = [
  'Innovation at the core of everything we do',
  'Uncompromising quality and reliability',
  'Customer-centric approach and transparency',
  'Continuous learning and teamwork',
  'Deep industry expertise across verticals',
];

const pillars = [
  {
    icon: Target,
    title: 'Our Mission',
    text: 'To drive innovation and excellence through cutting-edge technological solutions tailored to each client\'s unique business needs.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    text: 'To become the premier technology partner for businesses worldwide, enabling digital transformation at every scale.',
  },
  {
    icon: Heart,
    title: 'Our Values',
    text: 'Innovation, quality, transparency, teamwork, and continuous learning form the bedrock of our company culture.',
  },
];

export default function About() {
  const { ref: textRef, isVisible: textVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="about" className="py-24 bg-navy-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-500/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-500/20 to-transparent" />
      <div className="absolute -bottom-40 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div
            ref={textRef as React.RefObject<HTMLDivElement>}
            className={`transition-all duration-700 ${
              textVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-sm font-semibold tracking-wide uppercase mb-4">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
              About{' '}
              <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                UpSmart Solutions
              </span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              UpSmart Solutions is a leading provider of advanced technological solutions,
              specializing in product and platform engineering, big data and analytics,
              cybersecurity, application design, mobile development, AI/ML, and remote
              technical support services.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              We have built a strong reputation for delivering innovative, high-quality solutions
              to clients across various industries. From startups to enterprise-level
              organizations, we work closely with each client to address their unique challenges
              and drive meaningful digital transformation.
            </p>

            {/* Values List */}
            <ul className="space-y-3 mb-10">
              {values.map((value) => (
                <li key={value} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-400 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-300 text-sm">{value}</span>
                </li>
              ))}
            </ul>

            {/* Mission/Vision/Values Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {pillars.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="p-4 rounded-xl bg-navy-800/60 border border-white/8 hover:border-teal-500/30 transition-colors"
                >
                  <Icon className="w-6 h-6 text-teal-400 mb-2" />
                  <h4 className="text-white font-semibold text-sm mb-1">{title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div
            ref={imageRef as React.RefObject<HTMLDivElement>}
            className={`transition-all duration-700 delay-200 ${
              imageVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-teal-500/20 to-cyan-500/10 rounded-3xl blur-xl" />
              <div className="relative rounded-2xl overflow-hidden border border-teal-500/20 shadow-2xl shadow-teal-500/10">
                <img
                  src="/assets/generated/about-illustration.dim_800x600.png"
                  alt="UpSmart Solutions team working with digital interfaces"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 to-transparent" />
              </div>

              {/* Floating stat card */}
              <div className="absolute -bottom-6 -left-6 bg-navy-800 border border-teal-500/30 rounded-2xl p-5 shadow-xl shadow-black/30">
                <div className="text-3xl font-extrabold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                  147+
                </div>
                <div className="text-slate-400 text-sm mt-1">Projects Delivered</div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-navy-800 border border-teal-500/30 rounded-2xl p-4 shadow-xl shadow-black/30">
                <div className="text-2xl font-extrabold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                  8+
                </div>
                <div className="text-slate-400 text-xs mt-0.5">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
