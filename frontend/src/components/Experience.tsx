import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    role: 'Security Engineer',
    company: 'Cybersecurity Services Organization',
    location: 'Kerala, India',
    duration: '2024 – Present',
    type: 'Full-time',
    badgeColor: 'bg-blue-100 text-blue-700',
    dotColor: 'bg-blue-500',
    achievements: [
      'Conduct regular vulnerability assessments and penetration tests on web applications and internal network infrastructure, delivering detailed remediation reports to stakeholders.',
      'Monitor and analyze security events using SIEM platforms (Splunk, Microsoft Sentinel), triaging alerts and escalating critical incidents following established runbooks.',
      'Implement and maintain cloud security controls on AWS environments — including IAM hardening, S3 bucket policy reviews, and CloudTrail log analysis.',
      'Collaborate with development teams to integrate security into the SDLC through code reviews, threat modeling sessions, and secure coding guidance.',
    ],
  },
  {
    role: 'Junior Security Analyst',
    company: 'IT Security Firm',
    location: 'Kerala, India',
    duration: '2023 – 2024',
    type: 'Full-time',
    badgeColor: 'bg-violet-100 text-violet-700',
    dotColor: 'bg-violet-500',
    achievements: [
      'Assisted senior analysts in SOC operations — monitoring dashboards, investigating phishing incidents, and performing initial triage of security alerts.',
      'Performed network traffic analysis using Wireshark and identified anomalous behavior patterns indicative of potential intrusions.',
      'Supported vulnerability scanning campaigns using Nessus, tracking findings in a risk register and following up on remediation progress with system owners.',
      'Contributed to the development of internal security awareness training materials and phishing simulation campaigns.',
    ],
  },
  {
    role: 'IT Support & Security Intern',
    company: 'Technology Solutions Company',
    location: 'India',
    duration: '2022 – 2023',
    type: 'Internship',
    badgeColor: 'bg-amber-100 text-amber-700',
    dotColor: 'bg-amber-500',
    achievements: [
      'Gained foundational experience in IT operations including endpoint management, Active Directory administration, and network troubleshooting.',
      'Assisted in configuring and maintaining firewall rules and VPN access policies for remote workforce security.',
      'Participated in security incident investigations, learning the fundamentals of log analysis and digital forensics.',
    ],
  },
  {
    role: 'B.Sc. Computer Science',
    company: 'University / Academic Institution',
    location: 'Kerala, India',
    duration: '2019 – 2022',
    type: 'Education',
    badgeColor: 'bg-emerald-100 text-emerald-700',
    dotColor: 'bg-emerald-500',
    achievements: [
      'Completed a Bachelor of Science in Computer Science with a focus on networking, operating systems, and information security fundamentals.',
      'Earned industry certifications including CompTIA Security+, Certified Ethical Hacker (CEH), and AWS Cloud Practitioner during academic years.',
      'Developed personal cybersecurity projects including a network intrusion detection prototype and a web application vulnerability scanner.',
    ],
  },
];

function ExperienceCard({
  exp,
  index,
  isLast,
}: {
  exp: (typeof experiences)[0];
  index: number;
  isLast: boolean;
}) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`relative flex gap-6 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {/* Timeline line + dot */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div
          className={`w-4 h-4 rounded-full ${exp.dotColor} border-4 border-white shadow-md flex-shrink-0 z-10 mt-5`}
        />
        {!isLast && (
          <div className="w-0.5 flex-1 bg-gray-200 mt-1 min-h-[40px]" />
        )}
      </div>

      {/* Card */}
      <div className="flex-1 pb-10">
        <div className="p-6 rounded-2xl bg-white border border-gray-200 hover:border-blue-200 hover:shadow-md transition-all duration-300">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
            <div>
              <h3 className="text-base font-bold text-gray-900 mb-1">{exp.role}</h3>
              <p className="text-blue-600 font-semibold text-sm">{exp.company}</p>
            </div>
            <div className="flex flex-col sm:items-end gap-1.5 flex-shrink-0">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${exp.badgeColor} text-xs font-semibold`}
              >
                <Briefcase className="w-3 h-3" />
                {exp.type}
              </span>
              <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                <Calendar className="w-3.5 h-3.5" />
                {exp.duration}
              </div>
              <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                <MapPin className="w-3.5 h-3.5" />
                {exp.location}
              </div>
            </div>
          </div>

          {/* Achievements */}
          <ul className="space-y-2">
            {exp.achievements.map((achievement, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <div className={`w-1.5 h-1.5 rounded-full ${exp.dotColor} flex-shrink-0 mt-2`} />
                <span className="text-gray-600 text-sm leading-relaxed">{achievement}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const { ref: headingRef, isVisible: headingVisible } = useScrollAnimation();

  return (
    <section id="experience" className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div
          ref={headingRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 transition-all duration-700 ${
            headingVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-sm font-semibold tracking-wide uppercase mb-4">
            My Journey
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Work{' '}
            <span className="text-blue-600">Experience</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            A timeline of my professional journey in cybersecurity, from foundational IT support
            to hands-on security engineering and SOC operations.
          </p>
        </div>

        {/* Timeline */}
        <div>
          {experiences.map((exp, index) => (
            <ExperienceCard
              key={exp.role}
              exp={exp}
              index={index}
              isLast={index === experiences.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
