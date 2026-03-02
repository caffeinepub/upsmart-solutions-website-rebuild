import { Zap, ArrowRight } from 'lucide-react';
import { SiLinkedin, SiX, SiFacebook, SiInstagram } from 'react-icons/si';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

const services = [
  'Product Engineering',
  'AI / Machine Learning',
  'Cyber Security',
  'Big Data & Analytics',
  'Mobile Development',
  'Cloud Solutions',
];

const socialLinks = [
  { icon: SiLinkedin, href: 'https://www.linkedin.com/company/upsmart-solutions-llc/', label: 'LinkedIn' },
  { icon: SiX, href: 'https://twitter.com/upsmartsolutions', label: 'X (Twitter)' },
  { icon: SiFacebook, href: 'https://facebook.com/upsmartsolutions', label: 'Facebook' },
  { icon: SiInstagram, href: 'https://instagram.com/upsmartsolutions', label: 'Instagram' },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const appId = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'upsmart-solutions'
  );

  return (
    <footer className="bg-navy-950 border-t border-white/8">
      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-teal-600/20 via-cyan-600/15 to-teal-600/20 border-b border-teal-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Ready to Transform Your Business?
              </h3>
              <p className="text-slate-400">
                Let's discuss how UpSmart Solutions can accelerate your digital journey.
              </p>
            </div>
            <button
              onClick={() => handleNavClick('#contact')}
              className="group flex-shrink-0 inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-navy-950 font-bold rounded-xl hover:from-teal-400 hover:to-cyan-400 transition-all duration-200 shadow-lg shadow-teal-500/25 hover:-translate-y-0.5"
            >
              Start a Conversation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <button
              onClick={() => handleNavClick('#home')}
              className="flex items-center gap-2 mb-5 group"
            >
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-teal-500/30">
                <Zap className="w-5 h-5 text-navy-950" fill="currentColor" />
              </div>
              <span className="text-lg font-bold">
                <span className="text-white">UpSmart</span>
                <span className="text-teal-400"> Solutions</span>
              </span>
            </button>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Leading provider of advanced technological solutions, driving innovation and
              digital transformation for businesses worldwide.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-teal-400 hover:bg-teal-500/10 hover:border-teal-500/30 transition-all duration-200"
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
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-slate-500 text-sm hover:text-teal-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => handleNavClick('#services')}
                    className="text-slate-500 text-sm hover:text-teal-400 transition-colors text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Contact Us
            </h4>
            <div className="space-y-3 text-sm text-slate-500">
              <p>
                <span className="text-slate-400 font-medium">Email:</span>
                <br />
                <a
                  href="mailto:info@upsmartsolutions.com"
                  className="hover:text-teal-400 transition-colors"
                >
                  info@upsmartsolutions.com
                </a>
              </p>
              <p>
                <span className="text-slate-400 font-medium">Phone:</span>
                <br />
                <a href="tel:+18008675309" className="hover:text-teal-400 transition-colors">
                  +1 (800) 867-5309
                </a>
              </p>
              <p>
                <span className="text-slate-400 font-medium">Address:</span>
                <br />
                123 Innovation Drive
                <br />
                San Francisco, CA 94105
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600">
            <p>
              © {new Date().getFullYear()} UpSmart Solutions. All rights reserved.
            </p>
            <p className="flex items-center gap-1">
              Built with{' '}
              <span className="text-rose-400 mx-0.5">♥</span>
              {' '}using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-500 hover:text-teal-400 transition-colors font-medium"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
