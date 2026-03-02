import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Web Application Penetration Test',
    description:
      'Conducted a comprehensive black-box penetration test on a client\'s e-commerce web application. Identified critical vulnerabilities including SQL injection, XSS, broken authentication, and IDOR flaws. Delivered a detailed report with CVSS scores and step-by-step remediation guidance.',
    tags: ['Burp Suite', 'OWASP Top 10', 'Kali Linux', 'Python', 'CVSS'],
    outcome: '12 critical vulnerabilities identified & remediated',
    category: 'Penetration Testing',
    categoryColor: 'bg-rose-100 text-rose-700',
    accentColor: 'bg-rose-500',
  },
  {
    title: 'SOC Automation & Alert Triage',
    description:
      'Developed a Python-based automation framework to enrich SIEM alerts with threat intelligence from VirusTotal and AbuseIPDB APIs. Reduced mean time to triage (MTTT) by automating repetitive Level 1 analyst tasks and generating structured incident tickets automatically.',
    tags: ['Python', 'Splunk', 'VirusTotal API', 'AbuseIPDB', 'SOAR'],
    outcome: '40% reduction in mean time to triage',
    category: 'Security Automation',
    categoryColor: 'bg-violet-100 text-violet-700',
    accentColor: 'bg-violet-500',
  },
  {
    title: 'AWS Cloud Security Hardening',
    description:
      'Performed a full security assessment of a startup\'s AWS environment against CIS AWS Foundations Benchmark. Remediated misconfigurations in IAM policies, S3 bucket permissions, security groups, and CloudTrail logging. Implemented AWS Config rules for continuous compliance monitoring.',
    tags: ['AWS', 'IAM', 'CloudTrail', 'CIS Benchmark', 'AWS Config'],
    outcome: 'CIS Benchmark compliance achieved (Level 2)',
    category: 'Cloud Security',
    categoryColor: 'bg-sky-100 text-sky-700',
    accentColor: 'bg-sky-500',
  },
  {
    title: 'Network Intrusion Detection System',
    description:
      'Built and deployed a custom network intrusion detection prototype using Snort and Python on a home lab environment. Created custom detection rules for common attack patterns including port scans, brute-force attempts, and C2 beacon traffic. Integrated alerts with a local ELK stack dashboard.',
    tags: ['Snort', 'Python', 'ELK Stack', 'Wireshark', 'Linux'],
    outcome: 'Real-time detection of 95%+ simulated attack patterns',
    category: 'Network Security',
    categoryColor: 'bg-amber-100 text-amber-700',
    accentColor: 'bg-amber-500',
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`group relative flex flex-col bg-white rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-400 hover:-translate-y-1 overflow-hidden ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Top accent bar */}
      <div className={`h-1 w-full ${project.accentColor}`} />

      <div className="p-6 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <span
              className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${project.categoryColor} mb-2`}
            >
              {project.category}
            </span>
            <h3 className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors leading-snug">
              {project.title}
            </h3>
          </div>
          <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-blue-400 transition-colors flex-shrink-0 mt-1" />
        </div>

        {/* Description */}
        <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-4">
          {project.description}
        </p>

        {/* Outcome highlight */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 border border-gray-100 mb-4">
          <div className={`w-2 h-2 rounded-full ${project.accentColor} flex-shrink-0`} />
          <span className="text-gray-700 text-xs font-semibold">{project.outcome}</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-2.5 py-1 rounded-md bg-gray-100 text-gray-600 text-xs font-medium hover:bg-blue-50 hover:text-blue-600 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const { ref: headingRef, isVisible: headingVisible } = useScrollAnimation();

  return (
    <section id="projects" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          ref={headingRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 transition-all duration-700 ${
            headingVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-sm font-semibold tracking-wide uppercase mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            My{' '}
            <span className="text-blue-600">Projects</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            A selection of cybersecurity projects that demonstrate my technical capabilities
            in penetration testing, security automation, cloud security, and threat detection.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
