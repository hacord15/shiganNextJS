import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import PageHero from "@/components/ui/PageHero";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/privacy-policy");

const lastUpdated = "29 December 2026";

/* Update these details with the actual Grievance Officer's information */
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
        text="How Shigan TechSolutions collects, uses, stores and protects your personal data."
      />

      <section className="py-14">
        <Container className="max-w-[820px]">
          <Eyebrow>Last updated: {lastUpdated}</Eyebrow>

          <div className="prose prose-slate mt-6 max-w-none space-y-8 text-[14.5px] leading-[1.7] text-muted">
            <div>
              <h2 className="text-[22px] font-extrabold text-navy">1. Introduction</h2>
              <p className="mt-3">
                Shigan TechSolutions (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates this website and provides
                retrofitting, fuel transformation and fire protection engineering services. This Privacy Policy
                explains how we collect, use, disclose, store and protect your personal data when you visit our
                website, submit an enquiry, or engage with our services.
              </p>
              <p className="mt-3">
                This policy is drafted in accordance with the Digital Personal Data Protection Act, 2023 (DPDP Act)
                and the Information Technology Act, 2000, along with applicable rules thereunder.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">2. Personal Data We Collect</h2>
              <p className="mt-3">We collect only the personal data necessary for the purposes described below:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li><strong>Contact information</strong> — name, email address, phone number, company name.</li>
                <li><strong>Enquiry details</strong> — service interest, asset type, message content.</li>
                <li><strong>Technical data</strong> — IP address, browser type, device information, pages visited.</li>
                <li><strong>Communication records</strong> — correspondence with our team via email, phone or WhatsApp.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">3. Purposes of Processing</h2>
              <p className="mt-3">We process your personal data for the following purposes:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Responding to enquiries and providing requested information or quotations.</li>
                <li>Delivering, administering and improving our services.</li>
                <li>Communicating about projects, updates and service-related matters.</li>
                <li>Maintaining website security, preventing fraud and ensuring lawful operation.</li>
                <li>Complying with legal obligations and regulatory requirements.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">4. Legal Basis for Processing</h2>
              <p className="mt-3">
                Where you provide personal data through our website forms, we process it on the basis of your
                consent, which you may withdraw at any time. For certain processing activities, we may rely on
                legitimate uses permitted under the DPDP Act, such as responding to a request you have made or
                complying with legal obligations.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">5. Sharing of Personal Data</h2>
              <p className="mt-3">
                We do not sell your personal data. We may share it with:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Service providers and partners who assist in delivering our services (e.g., email delivery, hosting).</li>
                <li>Professional advisers, auditors or legal authorities where required by law.</li>
                <li>Any successor entity in the event of a merger, acquisition or reorganisation.</li>
              </ul>
              <p className="mt-3">
                All third parties receiving personal data are required to maintain confidentiality and security
                standards consistent with this policy.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">6. Data Retention</h2>
              <p className="mt-3">
                We retain personal data only for as long as necessary to fulfil the purposes for which it was
                collected, or as required by applicable law. When personal data is no longer required, we securely
                delete or anonymise it.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">7. Your Rights</h2>
              <p className="mt-3">Subject to applicable law, you have the right to:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Access the personal data we hold about you.</li>
                <li>Request correction of inaccurate or incomplete data.</li>
                <li>Request erasure of your personal data.</li>
                <li>Withdraw consent at any time.</li>
                <li>Raise a grievance regarding the processing of your personal data.</li>
              </ul>
              <p className="mt-3">
                To exercise these rights, contact us at{" "}
                <a href={`mailto:${site.email}`} className="font-semibold text-brand hover:underline">
                  {site.email}
                </a>.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">8. Security</h2>
              <p className="mt-3">
                We implement reasonable technical and organisational safeguards to protect personal data against
                unauthorised access, loss, misuse or alteration. These include access controls, secure hosting,
                and periodic review of our security practices.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">9. Cookies</h2>
              <p className="mt-3">
                Our website uses cookies and similar technologies. For details, please see our{" "}
                <a href="/cookie-policy" className="font-semibold text-brand hover:underline">
                  Cookie Policy
                </a>.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">10. Third-Party Links</h2>
              <p className="mt-3">
                Our website may contain links to third-party websites. We are not responsible for the privacy
                practices of those websites and encourage you to review their policies.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">11. Changes to This Policy</h2>
              <p className="mt-3">
                We may update this Privacy Policy from time to time. The revised version will be posted on this
                page with an updated &quot;Last updated&quot; date.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">12. Contact Us</h2>
              <p className="mt-3">
                For any questions regarding this Privacy Policy, please contact:
              </p>
              <p className="mt-2">
                <strong>{site.name}</strong>
                <br />
                {site.address}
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
              </p>
            </div>

            {/* 13 ─ GRIEVANCE OFFICER */}
            <div>
              <h2 className="text-[22px] font-extrabold text-navy">13. Grievance Officer</h2>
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