import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useSubmitContactForm } from '../hooks/useQueries';
import { Mail, MapPin, Send, CheckCircle2, Loader2, Linkedin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const contactDetails = [
  {
    icon: Mail,
    label: 'Email',
    value: 'sajinjoseph.work@gmail.com',
    href: 'mailto:sajinjoseph.work@gmail.com',
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/sajin-joseph-9471a9254',
    href: 'https://www.linkedin.com/in/sajin-joseph-9471a9254',
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Kerala, India',
    href: '#',
    iconBg: 'bg-rose-50',
    iconColor: 'text-rose-500',
  },
];

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = 'Name is required';
  if (!data.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = 'Please enter a valid email';
  if (!data.subject.trim()) errors.subject = 'Subject is required';
  if (!data.message.trim()) errors.message = 'Message is required';
  else if (data.message.trim().length < 10)
    errors.message = 'Message must be at least 10 characters';
  return errors;
}

export default function Contact() {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.05 });
  const submitMutation = useSubmitContactForm();

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await submitMutation.mutateAsync(formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      // error handled by mutation state
    }
  };

  return (
    <section id="contact" className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          ref={sectionRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-sm font-semibold tracking-wide uppercase mb-4">
            Let's Connect
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Get{' '}
            <span className="text-blue-600">In Touch</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Looking to strengthen your security posture or discuss a cybersecurity opportunity?
            I'd love to connect. Let's build something secure together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-5">
            <div className="p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Contact Information</h3>
              <div className="space-y-6">
                {contactDetails.map(({ icon: Icon, label, value, href, iconBg, iconColor }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-5 h-5 ${iconColor}`} />
                    </div>
                    <div>
                      <div className="text-gray-400 text-xs font-medium uppercase tracking-wide mb-1">
                        {label}
                      </div>
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-gray-700 text-sm hover:text-blue-600 transition-colors break-all font-medium"
                      >
                        {value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Open to Opportunities */}
            <div className="p-6 rounded-2xl bg-blue-600 text-white">
              <h4 className="font-bold text-base mb-2">Open to Opportunities</h4>
              <p className="text-blue-100 text-sm leading-relaxed">
                I'm actively seeking Security Engineer, SOC Analyst, and Penetration Tester
                roles. Whether full-time, contract, or freelance — let's talk.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-500 text-sm max-w-xs">
                    Thank you for reaching out. I'll get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-6">Send a Message</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label htmlFor="name" className="text-gray-700 text-sm font-medium">
                        Full Name <span className="text-rose-500">*</span>
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={`border-gray-200 focus:border-blue-400 focus:ring-blue-100 ${
                          errors.name ? 'border-rose-400' : ''
                        }`}
                      />
                      {errors.name && (
                        <p className="text-rose-500 text-xs">{errors.name}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="email" className="text-gray-700 text-sm font-medium">
                        Email Address <span className="text-rose-500">*</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className={`border-gray-200 focus:border-blue-400 focus:ring-blue-100 ${
                          errors.email ? 'border-rose-400' : ''
                        }`}
                      />
                      {errors.email && (
                        <p className="text-rose-500 text-xs">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="subject" className="text-gray-700 text-sm font-medium">
                      Subject <span className="text-rose-500">*</span>
                    </Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      className={`border-gray-200 focus:border-blue-400 focus:ring-blue-100 ${
                        errors.subject ? 'border-rose-400' : ''
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-rose-500 text-xs">{errors.subject}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="message" className="text-gray-700 text-sm font-medium">
                      Message <span className="text-rose-500">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project or opportunity..."
                      rows={5}
                      className={`border-gray-200 focus:border-blue-400 focus:ring-blue-100 resize-none ${
                        errors.message ? 'border-rose-400' : ''
                      }`}
                    />
                    {errors.message && (
                      <p className="text-rose-500 text-xs">{errors.message}</p>
                    )}
                  </div>

                  {submitMutation.isError && (
                    <p className="text-rose-500 text-sm">
                      Something went wrong. Please try again.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitMutation.isPending}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 text-sm shadow-sm hover:shadow-md"
                  >
                    {submitMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
