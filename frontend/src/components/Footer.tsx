import { SiLinkedin, SiGithub, SiInstagram } from 'react-icons/si';
import { Heart } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  {
    icon: SiLinkedin,
    href: 'https://www.linkedin.com/in/sajin-joseph-9471a9254',
    label: 'LinkedIn',
    hoverClass: 'hover:bg-blue-600 hover:text-white hover:border-blue-600',
  },
  {
    icon: SiGithub,
    href: 'https://github.com/',
    label: 'GitHub',
    hoverClass: 'hover:bg-gray-800 hover:text-white hover:border-gray-800',
  },
  {
    icon: SiInstagram,
    href: 'https://instagram.com/',
    label: 'Instagram',
    hoverClass: 'hover:bg-pink-600 hover:text-white hover:border-pink-600',
  },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const appId = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'sajin-joseph-portfolio'
  );

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <button
              onClick={() => handleNavClick('#home')}
              className="mb-4 block"
            >
              <span className="text-xl font-bold">
                <span className="text-blue-400">Sajin</span>
                <span className="text-white"> Joseph</span>
              </span>
            </button>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Security Engineer & Cybersecurity Specialist based in Kerala, India.
              Passionate about protecting digital assets, threat hunting, and building
              resilient security postures for organizations.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label, hoverClass }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`w-9 h-9 rounded-lg bg-gray-800 border border-gray-700 flex items-center justify-center text-gray-400 transition-all duration-200 ${hoverClass}`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-gray-400 text-sm hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Contact
            </h4>
            <div className="space-y-3 text-sm text-gray-400">
              <p>
                <span className="text-gray-300 font-medium block mb-0.5">Email</span>
                <a
                  href="mailto:sajinjoseph.work@gmail.com"
                  className="hover:text-blue-400 transition-colors"
                >
                  sajinjoseph.work@gmail.com
                </a>
              </p>
              <p>
                <span className="text-gray-300 font-medium block mb-0.5">LinkedIn</span>
                <a
                  href="https://www.linkedin.com/in/sajin-joseph-9471a9254"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition-colors break-all"
                >
                  linkedin.com/in/sajin-joseph-9471a9254
                </a>
              </p>
              <p>
                <span className="text-gray-300 font-medium block mb-0.5">Location</span>
                Kerala, India
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Sajin Joseph. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1.5">
            Built with{' '}
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
