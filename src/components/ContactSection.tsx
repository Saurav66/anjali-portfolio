import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { DESIGNER_PROFILE, PORTFOLIO_PDF_URL } from '../data/portfolioData';

const PROJECT_TYPES = [
  'Residential Interior',
  'Commercial Space',
  'Custom Furniture & Wardrobe',
  '3D Visualization / Working Drawings',
  'Studio Collaboration / Role',
];

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts; direct links still work
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${DESIGNER_PROFILE.email}?subject=${encodeURIComponent(
    `Interior Design Inquiry — ${projectType} (${name || 'Portfolio Visitor'})`
  )}&body=${encodeURIComponent(
    `Hello Anjali,\n\n${message}\n\nBest regards,\n${name}\n${email}`
  )}`;

  return (
    <footer id="contact" className="bg-[#1A1714] text-[#F8F6F2]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left Direct Contact & Portfolio PDF Column */}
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

              {/* Contact Directory */}
              <div className="mt-10 divide-y divide-[#F8F6F2]/12 border-y border-[#F8F6F2]/12">
                <div className="flex items-center justify-between gap-4 py-4">
                  <a
                    href={`mailto:${DESIGNER_PROFILE.email}`}
                    className="flex items-center gap-3 text-sm text-[#F8F6F2] hover:text-[#D4A373] transition-colors truncate"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#D4A373]" />
                    <span className="truncate">{DESIGNER_PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(DESIGNER_PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F8F6F2]/18 px-3 py-1 text-[11px] font-mono text-[#F8F6F2]/80 hover:border-[#D4A373] hover:text-[#F8F6F2] transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3 w-3 text-[#D4A373]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <a
                    href={`tel:${DESIGNER_PROFILE.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 text-sm text-[#F8F6F2] hover:text-[#D4A373] transition-colors tabular-nums"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#D4A373]" />
                    <span>{DESIGNER_PROFILE.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(DESIGNER_PROFILE.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F8F6F2]/18 px-3 py-1 text-[11px] font-mono text-[#F8F6F2]/80 hover:border-[#D4A373] hover:text-[#F8F6F2] transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3 w-3 text-[#D4A373]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 py-4 text-sm text-[#F8F6F2]/80">
                  <MapPin className="h-4 w-4 shrink-0 text-[#D4A373]" />
                  <span>{DESIGNER_PROFILE.location}</span>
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
              {submitted ? (
                <div className="py-8">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#D4A373]">
                    Inquiry Prepared
                  </p>
                  <h3 className="mt-3 font-editorial text-3xl font-medium text-[#F8F6F2]">
                    Thank you, {name}.
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#F8F6F2]/75">
                    Your brief regarding <span className="text-[#F8F6F2]">{projectType}</span> is
                    ready. Send it directly via your email client to reach
                    Anjali at <span className="text-[#F8F6F2]">{DESIGNER_PROFILE.email}</span>,
                    or call <span className="tabular-nums text-[#F8F6F2]">{DESIGNER_PROFILE.phone}</span>.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-full bg-[#F8F6F2] px-6 py-3 text-sm font-medium text-[#1A1714] transition-colors hover:bg-[#D4A373]"
                    >
                      Open in Email App
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="rounded-full border border-[#F8F6F2]/20 px-5 py-3 text-sm font-medium text-[#F8F6F2]/80 hover:border-[#F8F6F2] hover:text-[#F8F6F2] transition-colors cursor-pointer"
                    >
                      Write Another Note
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
                      opportunity.
                    </p>
                  </div>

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
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@studio.com"
                        className="mt-2 w-full rounded-lg border border-[#F8F6F2]/15 bg-[#1A1714] px-4 py-3 text-sm text-[#F8F6F2] placeholder:text-[#F8F6F2]/30 focus:border-[#D4A373] focus:outline-none"
                      />
                    </div>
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
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the space, deliverables needed, and timeline..."
                      className="mt-2 w-full rounded-lg border border-[#F8F6F2]/15 bg-[#1A1714] px-4 py-3 text-sm text-[#F8F6F2] placeholder:text-[#F8F6F2]/30 focus:border-[#D4A373] focus:outline-none resize-y"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#F8F6F2] px-6 py-3 text-sm font-medium text-[#1A1714] transition-colors hover:bg-[#D4A373] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A373]"
                    >
                      Prepare Inquiry
                      <ArrowUpRight className="h-4 w-4" />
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
