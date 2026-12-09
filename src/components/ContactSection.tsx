import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  FACEBOOK_URL,
  getWhatsAppHref,
  INSTAGRAM_URL,
  OFFICE_SHARE_MAP_URL,
} from '../data/projects';
import { OfficeLocationMap } from './OfficeLocationMap';
import { BlockReveal, SectionReveal } from './ScrollReveal';
import { FacebookIcon, InstagramIcon } from './SocialIcons';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactSectionProps {
  prefilledScope: string;
  prefilledArea?: number;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  plotLocation: string;
  projectType: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  plotLocation?: string;
}

export function ContactSection({ prefilledScope, prefilledArea }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    plotLocation: '',
    projectType: 'Custom Independent Villa',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState('');

  useEffect(() => {
    if (prefilledScope) {
      setForm((prev) => ({
        ...prev,
        notes: prefilledArea
          ? `Interested in: ${prefilledScope} (approx. ${prefilledArea.toLocaleString()} sq. ft.)`
          : `Interested in: ${prefilledScope}`,
      }));
      setSubmitted(false);
    }
  }, [prefilledScope, prefilledArea]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.plotLocation.trim()) {
      nextErrors.plotLocation = 'Please share your plot location or town.';
    }
    return nextErrors;
  };

  const buildQuoteWhatsAppMessage = (data: FormState): string => {
    const lines = [
      'Hello Element Builders,',
      '',
      'New Project Quotation & Site Visit Inquiry:',
      `Name: ${data.fullName.trim()}`,
      `Phone / WhatsApp: ${data.phone.trim()}`,
      `Email: ${data.email.trim()}`,
      `Plot Location: ${data.plotLocation.trim()}`,
      `Project Scope: ${data.projectType}`,
    ];
    if (data.notes.trim()) {
      lines.push(`Details / Plot Notes: ${data.notes.trim()}`);
    }
    return lines.join('\n');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      const whatsappHref = getWhatsAppHref(buildQuoteWhatsAppMessage(form));
      setSubmittedWhatsAppUrl(whatsappHref);
      setSubmitted(true);

      const anchor = document.createElement('a');
      anchor.href = whatsappHref;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmittedWhatsAppUrl('');
    setForm({
      fullName: '',
      phone: '',
      email: '',
      plotLocation: '',
      projectType: 'Custom Independent Villa',
      notes: '',
    });
    setErrors({});
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white">
      <SectionReveal className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Consultation Info */}
          <BlockReveal delay={0.04} className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#007582] mb-2">
                Schedule a Site Visit &amp; BOQ Review
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Discuss your plot, floor plan, and build budget directly with our engineers.
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Share your plot location and target built-up area. We will arrange an on-site terrain check or studio consultation with sample floor plans and an itemized cost sheet.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-200 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#0B2559] mt-1 shrink-0" aria-hidden="true" />
                <div className="space-y-2.5">
                  <div>
                    <div className="font-semibold text-slate-900">Phone &amp; WhatsApp Desk</div>
                    <a
                      href={CONTACT_PHONE_HREF}
                      className="text-slate-600 hover:text-[#0B2559] font-mono tabular-nums"
                    >
                      {CONTACT_PHONE_DISPLAY}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <a
                      href={CONTACT_PHONE_HREF}
                      aria-label={`Call Element Builders on ${CONTACT_PHONE_DISPLAY}`}
                      title={`Call ${CONTACT_PHONE_DISPLAY}`}
                      className="w-11 h-11 rounded-full bg-[#0B2559] hover:bg-[#091d47] text-white inline-flex items-center justify-center transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0097A7]"
                    >
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </a>
                    <a
                      href={getWhatsAppHref(
                        'Hello Element Builders, I would like to discuss a construction project.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Chat with Element Builders on WhatsApp (${CONTACT_PHONE_DISPLAY})`}
                      title={`WhatsApp ${CONTACT_PHONE_DISPLAY}`}
                      className="w-11 h-11 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white inline-flex items-center justify-center transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
                    >
                      <WhatsAppIcon className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#0B2559] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-slate-900">Studio Email</div>
                  <a
                    href="mailto:hello@elementbuilders.in"
                    className="text-slate-600 hover:text-[#0B2559]"
                  >
                    hello@elementbuilders.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0B2559] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-slate-900">Kochi Studio &amp; Service Hubs</div>
                  <p className="text-slate-600">
                    Kakkanad · Infopark · Aluva (Mon – Sat, 9:30 AM – 6:00 PM)
                  </p>
                  <a
                    href={OFFICE_SHARE_MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#007582] hover:underline"
                  >
                    <span>View office pin on Google Maps</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between gap-4 border-t border-slate-100">
                <div>
                  <div className="font-semibold text-slate-900">Follow Ongoing Projects</div>
                  <p className="text-xs text-slate-600">@element_builders01 · Site Reels &amp; Handovers</p>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Element Builders on Instagram"
                    title="Instagram (@element_builders01)"
                    className="w-11 h-11 rounded-full bg-[#F8FAFC] border border-slate-200 hover:bg-[#0B2559] hover:border-[#0B2559] text-slate-700 hover:text-white inline-flex items-center justify-center transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2559]"
                  >
                    <InstagramIcon className="w-5 h-5" />
                  </a>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Element Builders on Facebook"
                    title="Facebook (Element Builders)"
                    className="w-11 h-11 rounded-full bg-[#F8FAFC] border border-slate-200 hover:bg-[#0B2559] hover:border-[#0B2559] text-slate-700 hover:text-white inline-flex items-center justify-center transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2559]"
                  >
                    <FacebookIcon className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </BlockReveal>

          {/* Right Validated Inquiry Form */}
          <BlockReveal
            delay={0.14}
            className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10"
          >
            {submitted ? (
              <div className="py-8 space-y-5">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-teal-50 border border-teal-200 text-[#007582]">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    Quotation inquiry ready on WhatsApp
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
                    Thank you, <span className="font-semibold text-slate-900">{form.fullName}</span>. Your quotation details for{' '}
                    <span className="font-semibold text-slate-900">{form.plotLocation}</span> ({form.projectType}) have been prepared for WhatsApp{' '}
                    <span className="font-mono text-slate-900">{CONTACT_PHONE_DISPLAY}</span>.
                  </p>
                </div>

                {form.notes && (
                  <div className="p-4 bg-white border border-slate-200 rounded-lg text-xs text-slate-600">
                    <span className="font-semibold text-slate-800 block mb-1">Recorded Scope:</span>
                    {form.notes}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  {submittedWhatsAppUrl && (
                    <a
                      href={submittedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Open in WhatsApp</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#0B2559] bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, fullName: e.target.value }));
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="e.g. Arun Menon"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B2559]/20 focus:border-[#0B2559] ${
                        errors.fullName ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Phone / WhatsApp <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+91 98460 98472"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B2559]/20 focus:border-[#0B2559] ${
                        errors.phone ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="name@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B2559]/20 focus:border-[#0B2559] ${
                        errors.email ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="plotLocation" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Plot Location / Town <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="plotLocation"
                      type="text"
                      value={form.plotLocation}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, plotLocation: e.target.value }));
                        if (errors.plotLocation) setErrors((prev) => ({ ...prev, plotLocation: undefined }));
                      }}
                      placeholder="e.g. Kakkanad, Kochi / Thrissur"
                      aria-invalid={Boolean(errors.plotLocation)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B2559]/20 focus:border-[#0B2559] ${
                        errors.plotLocation ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.plotLocation && (
                      <p className="mt-1 text-xs text-red-600">{errors.plotLocation}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="projectType" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Project Scope
                  </label>
                  <select
                    id="projectType"
                    value={form.projectType}
                    onChange={(e) => setForm((prev) => ({ ...prev, projectType: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B2559]/20 focus:border-[#0B2559]"
                  >
                    <option value="Custom Independent Villa">Custom Independent Villa (Design + Build)</option>
                    <option value="Gated Enclave Villa">Gated Enclave Villa Inquiry</option>
                    <option value="Turnkey Construction Only">Turnkey Construction (Existing Architectural Plan)</option>
                    <option value="Architectural Design & 3D Elevation">Architectural Design &amp; 3D Elevation Only</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="notes" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Plot Size, Target Area, or Preferred Design
                  </label>
                  <textarea
                    id="notes"
                    rows={4}
                    value={form.notes}
                    onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                    placeholder="Share your plot size (cents/sq.ft.), preferred bedrooms, or target start month..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B2559]/20 focus:border-[#0B2559]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-600">
                    Submits directly to Element Builders on WhatsApp ({CONTACT_PHONE_DISPLAY}).
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Send Quote via WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </BlockReveal>
        </div>

        <OfficeLocationMap />
      </SectionReveal>
    </section>
  );
}
