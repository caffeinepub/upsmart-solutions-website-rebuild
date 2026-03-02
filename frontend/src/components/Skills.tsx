import { useScrollAnimation } from '../hooks/useScrollAnimation';
import {
  ShieldCheck,
  Search,
  Cloud,
  Network,
  Bug,
  Lock,
  AlertTriangle,
  Terminal,
} from 'lucide-react';

const skills = [
  {
    icon: ShieldCheck,
    title: 'Security Operations (SOC)',
    description:
      'Experienced in SOC Level 1 & 2 operations — monitoring SIEM alerts, triaging incidents, threat hunting, and escalating critical events using tools like Splunk and Microsoft Sentinel.',
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    accent: 'border-blue-200 hover:border-blue-400',
  },
  {
    icon: Bug,
    title: 'Penetration Testing',
    description:
      'Proficient in conducting web application, network, and infrastructure penetration tests using industry-standard tools including Burp Suite, Metasploit, Nmap, and Kali Linux.',
    iconBg: 'bg-rose-50',
    iconColor: 'text-rose-600',
    accent: 'border-rose-200 hover:border-rose-400',
  },
  {
    icon: Search,
    title: 'Vulnerability Assessment',
    description:
      'Skilled in identifying, classifying, and prioritizing vulnerabilities across systems and applications using Nessus, OpenVAS, and manual assessment techniques.',
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-600',
    accent: 'border-amber-200 hover:border-amber-400',
  },
  {
    icon: Cloud,
    title: 'Cloud Security',
    description:
      'Hands-on experience securing cloud environments on AWS and Azure — including IAM policy hardening, security group configuration, CloudTrail monitoring, and compliance checks.',
    iconBg: 'bg-sky-50',
    iconColor: 'text-sky-600',
    accent: 'border-sky-200 hover:border-sky-400',
  },
  {
    icon: AlertTriangle,
    title: 'Incident Response',
    description:
      'Capable of leading end-to-end incident response cycles — from detection and containment to eradication, recovery, and post-incident reporting following NIST and SANS frameworks.',
    iconBg: 'bg-orange-50',
    iconColor: 'text-orange-600',
    accent: 'border-orange-200 hover:border-orange-400',
  },
  {
    icon: Network,
    title: 'Network Security',
    description:
      'Strong understanding of network protocols, firewall configuration, IDS/IPS systems, VPN setup, and network traffic analysis using Wireshark and tcpdump.',
    iconBg: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
    accent: 'border-indigo-200 hover:border-indigo-400',
  },
  {
    icon: Lock,
    title: 'Identity & Access Management',
    description:
      'Experience implementing and auditing IAM frameworks, enforcing least-privilege principles, MFA policies, and managing Active Directory and Azure AD environments.',
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    accent: 'border-emerald-200 hover:border-emerald-400',
  },
  {
    icon: Terminal,
    title: 'Security Scripting & Automation',
    description:
      'Proficient in Python and Bash scripting to automate security tasks — including log parsing, threat intelligence enrichment, vulnerability scanning workflows, and alert automation.',
    iconBg: 'bg-violet-50',
    iconColor: 'text-violet-600',
    accent: 'border-violet-200 hover:border-violet-400',
  },
];

function SkillCard({
  skill,
  index,
}: {
  skill: (typeof skills)[0];
  index: number;
}) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const Icon = skill.icon;

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`group p-6 rounded-2xl bg-white border ${skill.accent} shadow-sm hover:shadow-md transition-all duration-400 hover:-translate-y-1 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div
        className={`w-12 h-12 rounded-xl ${skill.iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
      >
        <Icon className={`w-6 h-6 ${skill.iconColor}`} />
      </div>
      <h3 className="text-base font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
        {skill.title}
      </h3>
      <p className="text-gray-500 text-sm leading-relaxed">{skill.description}</p>
    </div>
  );
}

export default function Skills() {
  const { ref: headingRef, isVisible: headingVisible } = useScrollAnimation();

  return (
    <section id="skills" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          ref={headingRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 transition-all duration-700 ${
            headingVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-sm font-semibold tracking-wide uppercase mb-4">
            What I Do
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Skills &{' '}
            <span className="text-blue-600">Expertise</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            A comprehensive set of cybersecurity competencies developed through hands-on
            experience, certifications, and continuous learning in the security domain.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skills.map((skill, index) => (
            <SkillCard key={skill.title} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
