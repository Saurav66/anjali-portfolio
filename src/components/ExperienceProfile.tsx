import {
  DESIGN_SKILLS,
  DESIGNER_PROFILE,
  EDUCATION_HISTORY,
  SOFTWARE_SKILLS,
  WORK_EXPERIENCE,
} from '../data/portfolioData';

export function ExperienceProfile() {
  return (
    <>
      {/* Studio Experience Section */}
      <section id="experience" className="scroll-mt-20 border-b border-[#E2DDD4] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Sticky Left Heading Column */}
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8A5A2B]">
                Practice &amp; Studio Roles
              </p>
              <h2 className="mt-3 font-editorial text-4xl font-medium tracking-tight text-[#1A1714] sm:text-5xl text-balance">
                Work Experience
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5E564D]">
                Hands-on studio training across turnkey residential execution,
                commercial reception detailing, production joinery, and client
                presentations in Delhi NCR.
              </p>
            </div>

            {/* Right Clean Hairline Experience Timeline */}
            <div className="lg:col-span-8 divide-y divide-[#E2DDD4] border-t border-[#E2DDD4] lg:border-t-0">
              {WORK_EXPERIENCE.map((item) => (
                <article
                  key={item.id}
                  className="py-8 first:pt-8 lg:first:pt-0 last:pb-0"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="font-editorial text-2xl font-medium text-[#1A1714] sm:text-3xl">
                        {item.studio}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#8A5A2B]">
                        {item.role}
                        {item.location ? ` · ${item.location}` : ''}
                      </p>
                    </div>
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#8C8277] tabular-nums shrink-0">
                      {item.period}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-3 text-sm leading-relaxed text-[#5E564D]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C7BEB0]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Designer Profile, Capabilities & Education Section */}
      <section
        id="profile"
        className="scroll-mt-20 border-b border-[#E2DDD4] bg-[#EFECE5]/45 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Editorial About Statement */}
          <div className="grid grid-cols-1 gap-8 pb-16 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8A5A2B]">
                Profile &amp; Credentials
              </p>
              <h2 className="mt-3 font-editorial text-4xl font-medium tracking-tight text-[#1A1714] sm:text-5xl">
                Capabilities &amp; Background
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="font-editorial text-2xl leading-snug text-[#1A1714] sm:text-3xl text-balance">
                &ldquo;{DESIGNER_PROFILE.statement}&rdquo;
              </p>
            </div>
          </div>

          {/* 3-Column Architectural Index (Zero Pills, Crisp Hairline Lists) */}
          <div className="grid grid-cols-1 gap-12 border-t border-[#E2DDD4] pt-14 md:grid-cols-3">
            {/* Column 1: Software Skills */}
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8A5A2B]">
                01 · Software &amp; Technical
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-medium text-[#1A1714]">
                Digital Toolkit
              </h3>
              <ul className="mt-6 divide-y divide-[#E2DDD4] border-t border-[#E2DDD4]">
                {SOFTWARE_SKILLS.map((skill, idx) => (
                  <li
                    key={skill}
                    className="flex items-center justify-between py-3 text-sm text-[#1A1714]"
                  >
                    <span>{skill}</span>
                    <span className="font-mono text-[11px] text-[#8C8277] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Design Skills */}
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8A5A2B]">
                02 · Core Competencies
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-medium text-[#1A1714]">
                Design Practice
              </h3>
              <ul className="mt-6 divide-y divide-[#E2DDD4] border-t border-[#E2DDD4]">
                {DESIGN_SKILLS.map((skill, idx) => (
                  <li
                    key={skill}
                    className="flex items-center justify-between py-3 text-sm text-[#1A1714]"
                  >
                    <span>{skill}</span>
                    <span className="font-mono text-[11px] text-[#8C8277] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Academic History */}
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8A5A2B]">
                03 · Academic Record
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-medium text-[#1A1714]">
                Education
              </h3>
              <ul className="mt-6 divide-y divide-[#E2DDD4] border-t border-[#E2DDD4]">
                {EDUCATION_HISTORY.map((edu) => (
                  <li key={edu.id} className="py-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8C8277] tabular-nums">
                      {edu.period}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#1A1714]">
                      {edu.degree}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5E564D]">
                      {edu.institution}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
