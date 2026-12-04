import { pageMetadata } from '@/lib/seo';
import { PageStructuredData } from '@/components/seo';
export const metadata = pageMetadata('/privacy');
export default function Privacy() {
  return (
    <article className="container legal-page">
      <PageStructuredData path="/privacy" />
      <h1>Privacy</h1>
      <p>
        When you submit a general enquiry, the hospital stores your contact details and message in
        its Google Sheet so the team can respond. You can also download a draft to your own device.
      </p>
      <h2>Your information</h2>
      <p>
        The donation callback form collects your name, phone number and selected programme so the
        hospital team can follow up about your contribution. The live site records those details in
        the hospital’s Google Sheet. Please keep medical records and health information out of both
        forms.
      </p>
      <h2>Before public launch</h2>
      <p>
        The hospital must approve its privacy notice, contact information, retention practices and
        any form-delivery service before collecting real enquiries online.
      </p>
      <h2>Career applications</h2>
      <p>
        The careers form collects your name, email, phone number, position and CV for recruitment.
        The live site records application details in the hospital’s Google Sheet and stores the CV
        in a private Google Drive folder.
      </p>
    </article>
  );
}
