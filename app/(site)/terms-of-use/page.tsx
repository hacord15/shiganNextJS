import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import PageHero from "@/components/ui/PageHero";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/terms-of-use");

const lastUpdated = "29 December 2026";

export default function TermsOfUsePage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Use"
        text="The terms governing your access to and use of the Shigan TechSolutions website."
      />

      <section className="py-14">
        <Container className="max-w-[820px]">
          <Eyebrow>Last updated: {lastUpdated}</Eyebrow>

          <div className="prose prose-slate mt-6 max-w-none space-y-8 text-[14.5px] leading-[1.7] text-muted">
            <div>
              <h2 className="text-[22px] font-extrabold text-navy">1. Acceptance of Terms</h2>
              <p className="mt-3">
                By accessing or using this website, you agree to be bound by these Terms of Use and all applicable
                laws and regulations. If you do not agree with these terms, please do not use this website.
              </p>
              <p className="mt-3">
                These Terms of Use are governed by the Information Technology Act, 2000 and the Indian Contract
                Act, 1872.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">2. Use of the Website</h2>
              <p className="mt-3">You agree to use this website only for lawful purposes and in a manner that does not:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Violate any applicable law or regulation.</li>
                <li>Infringe the rights of any third party.</li>
                <li>Introduce malicious code, viruses or harmful technology.</li>
                <li>Interfere with the operation or security of the website.</li>
                <li>Engage in unauthorised data collection, scraping or harvesting.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">3. Intellectual Property</h2>
              <p className="mt-3">
                All content on this website — including text, graphics, logos, images, software and design — is
                the property of Shigan TechSolutions or its licensors and is protected by applicable intellectual
                property laws. You may not reproduce, distribute, modify or create derivative works without our
                prior written consent.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">4. Limitation of Liability</h2>
              <p className="mt-3">
                This website and its content are provided on an &quot;as is&quot; and &quot;as available&quot; basis. To the
                maximum extent permitted by law, Shigan TechSolutions shall not be liable for any indirect,
                incidental, special or consequential damages arising out of or in connection with your use of
                this website.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">5. Third-Party Links</h2>
              <p className="mt-3">
                This website may contain links to third-party websites. We do not control and are not responsible
                for the content, privacy practices or availability of those websites. Accessing third-party links
                is at your own risk.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">6. Indemnification</h2>
              <p className="mt-3">
                You agree to indemnify and hold harmless Shigan TechSolutions, its affiliates, officers and
                employees from any claims, damages, losses or expenses arising out of your violation of these
                Terms of Use or your use of the website.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">7. Termination</h2>
              <p className="mt-3">
                We reserve the right to suspend or terminate your access to this website at any time, without
                notice, for any reason, including violation of these Terms of Use.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">8. Governing Law and Jurisdiction</h2>
              <p className="mt-3">
                These Terms of Use shall be governed by and construed in accordance with the laws of India. Any
                disputes arising out of or in connection with these terms shall be subject to the exclusive
                jurisdiction of the courts at {site.address.split(",").pop()?.trim() || "India"}.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">9. Changes to These Terms</h2>
              <p className="mt-3">
                We may update these Terms of Use from time to time. The revised version will be posted on this
                page with an updated &quot;Last updated&quot; date. Continued use of the website after changes
                constitutes acceptance of the revised terms.
              </p>
            </div>

            <div>
              <h2 className="text-[22px] font-extrabold text-navy">10. Contact Us</h2>
              <p className="mt-3">
                For questions about these Terms of Use, please contact:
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
          </div>
        </Container>
      </section>
    </>
  );
}