import { useEffect, useState } from 'react';
import { ArrowRight, Download, MapPin, ShieldCheck } from 'lucide-react';
import { SiLinkedin, SiGithub } from 'react-icons/si';

const LINKEDIN_URL = 'https://www.linkedin.com/in/sajin-joseph-9471a9254/?skipRedirect=true';

const stats = [
  { value: '2+', label: 'Years Experience' },
  { value: '15+', label: 'Projects Done' },
  { value: '8+', label: 'Certifications' },
  { value: '100%', label: 'Dedication' },
];

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-white overflow-hidden pt-16"
    >
      {/* Subtle background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/60" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-48 h-48 bg-blue-50/60 rounded-full blur-2xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Text Content */}
          <div className="flex-1 max-w-2xl text-center lg:text-left">
            {/* Badge */}
            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-sm font-medium mb-6 transition-all duration-700 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Security Engineer & IT Professional
            </div>

            {/* Greeting */}
            <p
              className={`text-gray-500 text-lg font-medium mb-2 transition-all duration-700 delay-75 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Hello, I'm
            </p>

            {/* Name */}
            <h1
              className={`text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight mb-4 transition-all duration-700 delay-100 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <span className="text-gray-900">Sajin</span>{' '}
              <span className="text-blue-600">Joseph</span>
            </h1>

            {/* Role */}
            <h2
              className={`text-xl sm:text-2xl font-semibold text-gray-600 mb-5 transition-all duration-700 delay-150 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Security Engineer | Cybersecurity Specialist
            </h2>

            {/* Description */}
            <p
              className={`text-gray-500 text-base leading-relaxed mb-6 max-w-xl mx-auto lg:mx-0 transition-all duration-700 delay-200 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              A dedicated Security Engineer with hands-on expertise in vulnerability assessment,
              penetration testing, SOC operations, and cloud security. Committed to protecting
              digital assets and building resilient security postures for organizations.
            </p>

            {/* Location */}
            <div
              className={`flex items-center justify-center lg:justify-start gap-2 text-gray-500 text-sm mb-8 transition-all duration-700 delay-250 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <MapPin className="w-4 h-4 text-blue-500" />
              Kerala, India
            </div>

            {/* CTA Buttons */}
            <div
              className={`flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8 transition-all duration-700 delay-300 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 text-sm"
              >
                Hire Me
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <button
                onClick={() => handleScroll('projects')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-all duration-200 text-sm"
              >
                <Download className="w-4 h-4" />
                View My Work
              </button>
            </div>

            {/* Social Links */}
            <div
              className={`flex items-center justify-center lg:justify-start gap-4 transition-all duration-700 delay-350 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <a
                href="https://www.linkedin.com/in/sajin-joseph-9471a9254"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white transition-all duration-200"
                aria-label="LinkedIn"
              >
                <SiLinkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-800 hover:text-white transition-all duration-200"
                aria-label="GitHub"
              >
                <SiGithub className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div
            className={`flex-shrink-0 transition-all duration-700 delay-400 ${
              loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute -inset-3 rounded-full border-2 border-blue-200 border-dashed animate-[spin_20s_linear_infinite]" />
              <div className="absolute -inset-6 rounded-full border border-blue-100" />
              {/* Profile image */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-white shadow-xl shadow-blue-100">
                <img
                  src="/assets/generated/profile-photo.dim_500x500.png"
                  alt="Sajin Joseph"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Available badge */}
              <div className="absolute bottom-4 -right-2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-gray-200 shadow-md text-xs font-semibold text-gray-700">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Available for Work
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 transition-all duration-700 delay-500 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-blue-600 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
