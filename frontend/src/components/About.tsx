import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { CheckCircle2, ShieldCheck, Search, Users } from 'lucide-react';

const traits = [
  {
    icon: ShieldCheck,
    title: 'Security-First Mindset',
    text: 'I approach every system and project with a security-first perspective, proactively identifying risks and implementing robust defenses before threats materialize.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Search,
    title: 'Analytical Problem Solver',
    text: 'Skilled at dissecting complex security incidents and vulnerabilities with a methodical approach, turning findings into actionable remediation strategies.',
    color: 'bg-rose-50 text-rose-600',
  },
  {
    icon: Users,
    title: 'Collaborative Team Player',
    text: 'Experienced working cross-functionally with development, operations, and management teams to embed security practices across the entire organization.',
    color: 'bg-emerald-50 text-emerald-600',
  },
];

const values = [
  'Continuous learning and staying current with evolving threats',
  'Integrity and ethical conduct in all security engagements',
  'Proactive defense over reactive incident response',
  'Clear communication of technical risks to non-technical stakeholders',
  'Attention to detail and thoroughness in security assessments',
];

const statBadges = [
  { value: '2+', label: 'Years of Experience' },
  { value: '15+', label: 'Projects Completed' },
  { value: '8+', label: 'Certifications' },
];

export default function About() {
  const { ref: headingRef, isVisible: headingVisible } = useScrollAnimation();
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="about" className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          ref={headingRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 transition-all duration-700 ${
            headingVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-sm font-semibold tracking-wide uppercase mb-4">
            Who I Am
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            About{' '}
            <span className="text-blue-600">Me</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Security Engineer passionate about protecting digital infrastructure and building resilient systems.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div
            ref={imageRef as React.RefObject<HTMLDivElement>}
            className={`relative transition-all duration-700 ${
              imageVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative">
              {/* Background shape */}
              <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl bg-blue-100/60" />
              <div className="relative rounded-3xl overflow-hidden shadow-lg">
                <img
                  src="/assets/generated/about-illustration.dim_800x600.png"
                  alt="About Sajin Joseph"
                  className="w-full h-auto rounded-3xl"
                />
              </div>
            </div>

            {/* Floating stat badges */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-3 flex-wrap justify-center">
              {statBadges.map((badge) => (
                <div
                  key={badge.label}
                  className="px-4 py-2.5 rounded-xl bg-white border border-gray-200 shadow-md text-center min-w-[90px]"
                >
                  <div className="text-xl font-extrabold text-blue-600">
                    {badge.value}
                  </div>
                  <div className="text-gray-500 text-xs font-medium leading-tight mt-0.5">
                    {badge.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Content side */}
          <div
            ref={contentRef as React.RefObject<HTMLDivElement>}
            className={`transition-all duration-700 delay-200 mt-8 lg:mt-0 ${
              contentVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Security Engineer from Kerala, India
            </h3>
            <p className="text-gray-600 leading-relaxed mb-5">
              I'm Sajin Joseph, a Security Engineer with hands-on experience in cybersecurity operations,
              vulnerability assessment, penetration testing, and cloud security. I hold a Bachelor's degree
              in Computer Science and have built my expertise through real-world security projects and
              industry-recognized certifications including CompTIA Security+, CEH, and AWS Security Specialty.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              My career is driven by a genuine passion for defending digital systems against evolving threats.
              I thrive in SOC environments, conducting threat hunting, incident response, and security
              architecture reviews. I believe that strong security is not just a technical challenge — it's
              a business enabler that builds trust and resilience.
            </p>

            {/* Career Philosophy */}
            <div className="p-5 rounded-2xl bg-blue-50 border-l-4 border-blue-500 mb-8">
              <p className="text-blue-700 text-sm italic leading-relaxed">
                "Security is not a product, but a process. My mission is to embed a culture of security
                awareness and proactive defense into every organization I work with, ensuring that
                protection is built in — not bolted on."
              </p>
            </div>

            {/* Traits */}
            <div className="space-y-4 mb-8">
              {traits.map(({ icon: Icon, title, text, color }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-0.5">{title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Values */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">
                Core Values
              </h4>
              <ul className="space-y-2">
                {values.map((value) => (
                  <li key={value} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-500 flex-shrink-0" />
                    <span className="text-gray-600 text-sm">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
