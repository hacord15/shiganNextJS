import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import PageHero from "@/components/ui/PageHero";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/privacy-policy");

const lastUpdated = "29 December 2026";

/* Grievance Officer details — update with the actual officer's information */
const grievanceOfficer = {
  name: "Grievance Officer",
  designation: "Data Protection & Grievance Officer",
  email: site.email,
  phone: site.phone,
  phoneHref: site.phoneHref,
  address: site.address,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        text="How Shigan TechSolutions collects, uses, discloses and safeguards your information."
      />

      <section className="py-14">
        <Container className="max-w-[820px]">
          <Eyebrow>Last updated: {lastUpdated}</Eyebrow>

          <div className="prose prose-slate mt-6 max-w-none space-y-8 text-[14.5px] leading-[1.7] text-muted">
            {/* Intro */}
            <div>
              <p>
                <strong>Shigan TechSolutions</strong> (&quot;Company&quot;, &quot;we&quot;, &quot;our&quot;, or
                &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy outlines how we
                collect, use, disclose, and safeguard your information when you visit our website{" "}
                <a href="https://www.shigantechsolutions.com" className="font-semibold text-brand hover:underline">
                  www.shigantechsolutions.com
                </a>{" "}
                (&quot;Website&quot;).
              </p>
              <p className="mt-3">
                By using this Website, you consent to the terms of this Privacy Policy.
              </p>
            </div>

            {/* 1 */}
            <div>
              <h2 className="text-[22px] font-extrabold text-navy">1. Information We Collect</h2>
              <p className="mt-3">We may collect the following types of personal and non-personal information:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <strong>Personal Information:</strong> Name, email address, phone number, company name, and any
                  other information you voluntarily submit via contact forms or emails.
                </li>
                <li>
                  <strong>Non-Personal Information:</strong> Browser type, IP address, device type, pages visited,
                  referring URLs, and other technical data collected via cookies and analytics tools.
                </li>
              </ul>
            </div>

            {/* 2 */}
            <div>
              <h2 className="text-[22px] font-extrabold text-navy">2. How We Use Your Information</h2>
              <p className="mt-3">We use your information for the following purposes:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>To respond to your inquiries or requests.</li>
                <li>To provide and improve our services and content.</li>
                <li>To personalise your experience on our Website.</li>
                <li>To comply with legal obligations or resolve disputes.</li>
                <li>For internal record keeping and business development.</li>
              </ul>
            </div>

            {/* 3 */}
            <div>
              <h2 className="text-[22px] font-extrabold text-navy">3. Cookies and Tracking Technologies</h2>
              <p className="mt-3">
                Our website may use cookies and similar technologies to enhance your browsing experience,
                understand user behaviour, and improve our Website.
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  Cookies are small files stored on your device. They help us remember your preferences and
                  understand how you interact with the site.
                </li>
                <li>
                  You may choose to disable cookies through your browser settings, though some features of the
                  site may not function properly as a result.
                </li>
              </ul>
              <p className="mt-3">
                For full details, please see our{" "}
                <a href="/cookie-policy" className="font-semibold text-brand hover:underline">
                  Cookie Policy
                </a>
                .
              </p>
            </div>

            {/* 4 */}
            <div>
              <h2 className="text-[22px] font-extrabold text-navy">4. Data Sharing and Disclosure</h2>
              <p className="mt-3">
                We do not sell or rent your personal information. We may share your data:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>With our trusted service providers for the purpose of operating and maintaining the Website.</li>
                <li>When required by law, regulation, or legal process.</li>
                <li>
                  To protect the rights, property, or safety of Shigan TechSolutions, our users, or others.
                </li>
              </ul>
            </div>

            {/* 5 */}
            <div>
              <h2 className="text-[22px] font-extrabold text-navy">5. Third-Party Links</h2>
              <p className="mt-3">
                Our Website may contain links to third-party websites. We are not responsible for the content,
                privacy policies, or practices of any third-party sites. We encourage you to review the privacy
                policies of those websites.
              </p>
            </div>

            {/* 6 */}
            <div>
              <h2 className="text-[22px] font-extrabold text-navy">6. Data Security</h2>
              <p className="mt-3">
                We implement appropriate technical and organizational measures to protect your personal
                information from unauthorized access, use, or disclosure. However, no internet transmission or
                electronic storage method is 100% secure.
              </p>
            </div>

            {/* 7 */}
            <div>
              <h2 className="text-[22px] font-extrabold text-navy">7. Your Rights</h2>
              <p className="mt-3">Depending on applicable laws, you may have the right to:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Access the personal data we hold about you.</li>
                <li>Request correction or deletion of your personal data.</li>
                <li>Withdraw your consent at any time.</li>
                <li>Lodge a complaint with a data protection authority.</li>
              </ul>
              <p className="mt-3">
                To exercise these rights, please contact us at{" "}
                <a href={`mailto:${site.email}`} className="font-semibold text-brand hover:underline">
                  {site.email}
                </a>
                .
              </p>
            </div>

            {/* 8 */}
            <div>
              <h2 className="text-[22px] font-extrabold text-navy">8. Retention of Information</h2>
              <p className="mt-3">
                We retain your personal data only for as long as necessary to fulfil the purposes for which it was
                collected, including legal, accounting, or reporting requirements.
              </p>
            </div>

            {/* 9 */}
            <div>
              <h2 className="text-[22px] font-extrabold text-navy">9. Changes to This Policy</h2>
              <p className="mt-3">
                We may update this Privacy Policy from time to time. The revised policy will be posted on this page
                with an updated &quot;Last Updated&quot; date.
              </p>
            </div>

            {/* 10 */}
            <div>
              <h2 className="text-[22px] font-extrabold text-navy">10. Contact Us</h2>
              <p className="mt-3">
                For any questions, comments, or concerns about this Privacy Policy or your data, please contact:
              </p>
              <p className="mt-2">
                <strong>Shigan TechSolutions</strong>
                <br />
                Email:{" "}
                <a href={`mailto:${site.email}`} className="font-semibold text-brand hover:underline">
                  {site.email}
                </a>
                <br />
                Phone:{" "}
                <a href={site.phoneHref} className="font-semibold text-brand hover:underline">
                  {site.phone}
                </a>
                <br />
                Registered Office: {site.address}
                <br />
                Corporate Office: {site.mapQuery.replace(/^Shigan TechSolutions,\s*/i, "")}
              </p>
            </div>

            {/* 11 ─ GRIEVANCE OFFICER (anchor for footer link) */}
            <div id="grievance-officer" className="scroll-mt-32">
              <h2 className="text-[22px] font-extrabold text-navy">11. Grievance Officer</h2>
              <p className="mt-3">
                In accordance with the Digital Personal Data Protection Act, 2023 and the Information Technology
                Act, 2000, the details of our Grievance Officer are provided below. You may contact the Grievance
                Officer for any complaints, concerns or queries regarding the processing of your personal data.
              </p>

              <div className="mt-4 overflow-hidden rounded-xl border border-line bg-white not-prose">
                <dl className="grid grid-cols-[200px_1fr] text-[13.5px] max-[600px]:grid-cols-1">
                  <dt className="border-b border-line bg-[#fafbfd] px-5 py-3.5 font-bold text-navy">Name</dt>
                  <dd className="border-b border-line px-5 py-3.5 text-ink">{grievanceOfficer.name}</dd>

                  <dt className="border-b border-line bg-[#fafbfd] px-5 py-3.5 font-bold text-navy">Designation</dt>
                  <dd className="border-b border-line px-5 py-3.5 text-ink">{grievanceOfficer.designation}</dd>

                  <dt className="border-b border-line bg-[#fafbfd] px-5 py-3.5 font-bold text-navy">Email</dt>
                  <dd className="border-b border-line px-5 py-3.5 text-ink">
                    <a
                      href={`mailto:${grievanceOfficer.email}`}
                      className="font-semibold text-brand hover:underline"
                    >
                      {grievanceOfficer.email}
                    </a>
                  </dd>

                  <dt className="border-b border-line bg-[#fafbfd] px-5 py-3.5 font-bold text-navy">Contact Number</dt>
                  <dd className="border-b border-line px-5 py-3.5 text-ink">
                    <a href={grievanceOfficer.phoneHref} className="font-semibold text-brand hover:underline">
                      {grievanceOfficer.phone}
                    </a>
                  </dd>

                  <dt className="bg-[#fafbfd] px-5 py-3.5 font-bold text-navy max-[600px]:border-b max-[600px]:border-line">
                    Office Address
                  </dt>
                  <dd className="px-5 py-3.5 text-ink">{grievanceOfficer.address}</dd>
                </dl>
              </div>

              <p className="mt-4 text-[13px] leading-[1.6] text-muted">
                <strong>Response timeline:</strong> We will acknowledge your complaint within 48 hours and aim to
                resolve it within 30 days, in accordance with applicable data protection law.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}