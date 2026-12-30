import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import PageHero from "@/components/ui/PageHero";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/cookie-policy");

const lastUpdated = "29 December 2026";

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Cookie Policy"
        text="How Shigan TechSolutions uses cookies and similar technologies on this website."
      />

      <section className="py-14">
        <Container className="max-w-[820px]">
          <Eyebrow>Last updated: {lastUpdated}</Eyebrow>

          <div className="prose prose-slate mt-6 max-w-none space-y-8 text-[14.5px] leading-[1.7] text-muted">
            <div>
              <h2 className="text-[22px] font-extrabold text-navy">1. What Are Cookies?</h2>
              <p className="mt-3">
                Cookies are small text files placed on your device when you visit a website. They help websites
                function efficiently, remember your preferences and understand how visitors use the site.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">2. How We Use Cookies</h2>
              <p className="mt-3">We use cookies for the following purposes:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li><strong>Essential cookies</strong> — necessary for core website functionality, security and session management.</li>
                <li><strong>Analytics cookies</strong> — help us understand how visitors use the site so we can improve performance and content.</li>
                <li><strong>Functionality cookies</strong> — remember your preferences and choices for a better experience.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">3. Types of Cookies We Use</h2>
              <div className="mt-4 overflow-hidden rounded-xl border border-line">
                <table className="w-full border-collapse text-left text-[13px]">
                  <thead>
                    <tr className="bg-[#081b44] text-white">
                      <th className="px-4 py-3 font-extrabold">Category</th>
                      <th className="px-4 py-3 font-extrabold">Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-line bg-white">
                      <td className="px-4 py-3 font-semibold text-navy">Strictly necessary</td>
                      <td className="px-4 py-3">Required for the website to function; cannot be disabled.</td>
                    </tr>
                    <tr className="border-t border-line bg-[#fafbfd]">
                      <td className="px-4 py-3 font-semibold text-navy">Analytics</td>
                      <td className="px-4 py-3">Collect aggregated data on site usage to improve performance.</td>
                    </tr>
                    <tr className="border-t border-line bg-white">
                      <td className="px-4 py-3 font-semibold text-navy">Functionality</td>
                      <td className="px-4 py-3">Remember settings and preferences for a personalised experience.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">4. Third-Party Cookies</h2>
              <p className="mt-3">
                We may use third-party services (such as analytics providers) that set cookies on our behalf.
                These providers are required to comply with applicable data protection requirements.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">5. Managing Your Cookie Preferences</h2>
              <p className="mt-3">
                You can manage or disable cookies through your browser settings. Please note that blocking certain
                cookies may affect the functionality of this website. For more information, refer to your browser&apos;s
                help documentation.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">6. Cookies and Personal Data</h2>
              <p className="mt-3">
                Some cookies may collect personal data such as IP addresses or browsing behaviour. We handle such
                data in accordance with our{" "}
                <a href="/privacy-policy" className="font-semibold text-brand hover:underline">
                  Privacy Policy
                </a>{" "}
                and applicable data protection laws, including the DPDP Act, 2023.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">7. Updates to This Policy</h2>
              <p className="mt-3">
                We may update this Cookie Policy from time to time. The revised version will be posted on this
                page with an updated &quot;Last updated&quot; date.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">8. Contact Us</h2>
              <p className="mt-3">
                For questions about this Cookie Policy, please contact us at{" "}
                <a href={`mailto:${site.email}`} className="font-semibold text-brand hover:underline">
                  {site.email}
                </a>.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}