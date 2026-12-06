import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Clock,
  Compass,
  FileDown,
  Loader2,
  MapPin,
} from 'lucide-react';
import { DESIGNER_PROFILE, PORTFOLIO_PDF_URL } from '../data/portfolioData';

const PROJECT_TYPES = [
  'Residential Interior',
  'Commercial Space',
  'Custom Furniture & Wardrobe',
  '3D Visualization / Working Drawings',
  'Studio Collaboration / Role',
];

const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT?.trim() || '';

const COOLDOWN_MS = 60_000;
const COOLDOWN_STORAGE_KEY = 'anjali_portfolio_last_inquiry_ts';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [loadedAt] = useState<number>(() => Date.now());
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorNote, setErrorNote] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    // Silent drop for automated bots (honeypot filled or instant submission)
    if (honeypot || Date.now() - loadedAt < 2000) {
      setStatus('success');
      return;
    }

    if (!FORM_ENDPOINT) {
      setStatus('error');
      setErrorNote(
        'The inquiry endpoint is not configured yet. Please set VITE_FORM_ENDPOINT in repository variables and redeploy.'
      );
      return;
    }

    // Client-side cooldown guard to prevent accidental or scripted rapid resubmits
    try {
      const lastSent = Number(localStorage.getItem(COOLDOWN_STORAGE_KEY) || '0');
      const remainingMs = COOLDOWN_MS - (Date.now() - lastSent);
      if (remainingMs > 0) {
        const seconds = Math.ceil(remainingMs / 1000);
        setStatus('error');
        setErrorNote(
          `Please wait ${seconds} seconds before sending another inquiry.`
        );
        return;
      }
    } catch {
      // Storage unavailable in restricted privacy modes
    }

    setStatus('submitting');
    setErrorNote('');

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim().slice(0, 80),
          email: email.trim().slice(0, 120),
          phone: clientPhone.trim().slice(0, 24) || 'Not provided',
          projectScope: projectType,
          message: message.trim().slice(0, 1500),
          _replyto: email.trim().slice(0, 120),
          _subject: `New Interior Inquiry from ${name.trim().slice(0, 60)}`,
          _honey: honeypot,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      if (!response.ok) {
        throw new Error('Could not deliver inquiry right now.');
      }

      try {
        localStorage.setItem(COOLDOWN_STORAGE_KEY, String(Date.now()));
      } catch {
        // Ignore storage errors
      }

      setStatus('success');
    } catch {
      setStatus('error');
      setErrorNote(
        'Could not send your inquiry right now. Please check your connection and try again in a moment.'
      );
    }
  };

  const resetForm = () => {
    setStatus('idle');
    setErrorNote('');
    setName('');
    setEmail('');
    setClientPhone('');
    setMessage('');
  };

  return (
    <footer id="contact" className="scroll-mt-20 bg-[#1A1714] text-[#F8F6F2]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left Studio Details & Portfolio PDF Column (Zero Personal PII) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4A373]">
                Commissions &amp; Collaborations
              </p>
              <h2 className="mt-4 font-editorial text-4xl font-medium leading-tight text-[#F8F6F2] sm:text-5xl text-balance">
                Let&rsquo;s discuss your next space.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F8F6F2]/70">
                Available for residential and commercial interior projects,
                custom furniture detailing, AutoCAD drafting packages, and
                interior design studio roles across Delhi NCR and remotely.
              </p>

              {/* Studio Info Directory */}
              <div className="mt-10 divide-y divide-[#F8F6F2]/12 border-y border-[#F8F6F2]/12">
                <div className="flex items-center gap-3 py-4 text-sm text-[#F8F6F2]/85">
                  <MapPin className="h-4 w-4 shrink-0 text-[#D4A373]" />
                  <span>{DESIGNER_PROFILE.location}</span>
                </div>

                <div className="flex items-center gap-3 py-4 text-sm text-[#F8F6F2]/85">
                  <Compass className="h-4 w-4 shrink-0 text-[#D4A373]" />
                  <span>{DESIGNER_PROFILE.specialties.join(' · ')}</span>
                </div>

                <div className="flex items-center gap-3 py-4 text-sm text-[#F8F6F2]/85">
                  <Clock className="h-4 w-4 shrink-0 text-[#D4A373]" />
                  <span>Responses within 24–48 hours via inquiry form</span>
                </div>
              </div>

              {/* Download Reference PDF Portfolio */}
              <div className="mt-8">
                <a
                  href={PORTFOLIO_PDF_URL}
                  download="Anjali_Kumari_Interior_Design_Portfolio.pdf"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#F8F6F2]/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F8F6F2] transition-colors hover:border-[#F8F6F2] hover:bg-[#F8F6F2] hover:text-[#1A1714]"
                >
                  <FileDown className="h-4 w-4" />
                  Download Full PDF Portfolio (22 Pages)
                </a>
              </div>
            </div>
          </div>

          {/* Right Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#F8F6F2]/12 bg-[#231F1B] p-6 sm:p-8 lg:p-10">
              {status === 'success' ? (
                <div className="py-8">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#D4A373]">
                    Inquiry Sent
                  </p>
                  <h3 className="mt-3 font-editorial text-3xl font-medium text-[#F8F6F2]">
                    Thank you, {name}.
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#F8F6F2]/75">
                    Your inquiry regarding{' '}
                    <span className="text-[#F8F6F2]">{projectType}</span> has
                    been received. Anjali will review your brief and respond
                    within 24–48 hours.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="rounded-full bg-[#F8F6F2] px-5 py-3 text-sm font-medium text-[#1A1714] transition-colors hover:bg-[#D4A373] cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="font-editorial text-2xl font-medium text-[#F8F6F2]">
                      Project Brief &amp; Inquiry
                    </h3>
                    <p className="mt-1 text-xs text-[#F8F6F2]/65">
                      Share your site location, approximate area, or studio
                      opportunity using the form below.
                    </p>
                  </div>

                  {/* Hidden anti-spam honeypot */}
                  <input
                    type="text"
                    name="_honey"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#F8F6F2]/70"
                      >
                        Your Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        maxLength={80}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Priya Sharma"
                        className="mt-2 w-full rounded-lg border border-[#F8F6F2]/15 bg-[#1A1714] px-4 py-3 text-sm text-[#F8F6F2] placeholder:text-[#F8F6F2]/30 focus:border-[#D4A373] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#F8F6F2]/70"
                      >
                        Email Address
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        maxLength={120}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@studio.com"
                        className="mt-2 w-full rounded-lg border border-[#F8F6F2]/15 bg-[#1A1714] px-4 py-3 text-sm text-[#F8F6F2] placeholder:text-[#F8F6F2]/30 focus:border-[#D4A373] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#F8F6F2]/70"
                      >
                        Your Contact Number (Optional)
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        maxLength={24}
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-2 w-full rounded-lg border border-[#F8F6F2]/15 bg-[#1A1714] px-4 py-3 text-sm text-[#F8F6F2] placeholder:text-[#F8F6F2]/30 focus:border-[#D4A373] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-type"
                        className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#F8F6F2]/70"
                      >
                        Project Scope
                      </label>
                      <select
                        id="inquiry-type"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="mt-2 w-full rounded-lg border border-[#F8F6F2]/15 bg-[#1A1714] px-4 py-3 text-sm text-[#F8F6F2] focus:border-[#D4A373] focus:outline-none"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#F8F6F2]/70"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      required
                      maxLength={1500}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the space, deliverables needed, and timeline..."
                      className="mt-2 w-full rounded-lg border border-[#F8F6F2]/15 bg-[#1A1714] px-4 py-3 text-sm text-[#F8F6F2] placeholder:text-[#F8F6F2]/30 focus:border-[#D4A373] focus:outline-none resize-y"
                    />
                  </div>

                  {status === 'error' && errorNote && (
                    <div className="rounded-xl border border-[#D4A373]/40 bg-[#1A1714] p-4 text-xs text-[#F8F6F2]/85">
                      <p>{errorNote}</p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center gap-2 rounded-full bg-[#F8F6F2] px-6 py-3 text-sm font-medium text-[#1A1714] transition-colors hover:bg-[#D4A373] disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A373]"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending Inquiry...
                        </>
                      ) : (
                        <>
                          Send Inquiry
                          <ArrowUpRight className="h-4 w-4" />
                        </>
                      )}
                    </button>

                    <span className="font-mono text-[11px] text-[#F8F6F2]/50">
                      Direct response within 24–48 hrs
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Minimal Colophon Bottom Bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-[#F8F6F2]/12 pt-8 text-xs text-[#F8F6F2]/55 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-editorial text-lg text-[#F8F6F2]">
            {DESIGNER_PROFILE.name}
          </p>
          <p>
            Residential · Commercial · Furniture Design · {DESIGNER_PROFILE.location}
          </p>
          <a
            href="#top"
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F8F6F2]/75 hover:text-[#D4A373] transition-colors"
          >
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}
