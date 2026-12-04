import { sendWebsiteSubmission } from '@/lib/website-sheets';

export const maxDuration = 30;

const enquiryTypes: Record<string, string> = {
  hospital: 'Hospital enquiry',
  partnership: 'CSR partnership',
  outreach: 'Outreach collaboration',
};
const submissionId = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const invalidDetails = 'Check your name, email, organisation and message, then try again.';
const unavailable =
  'Your enquiry could not be confirmed. Please try again or contact us by phone or email.';

export async function POST(request: Request) {
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type') ?? '')) {
    return Response.json({ message: 'Submit the enquiry as JSON.' }, { status: 415 });
  }

  const maxBytes = 32 * 1024;
  if (Number(request.headers.get('content-length')) > maxBytes) {
    return Response.json({ message: 'Your enquiry is too long.' }, { status: 413 });
  }
  const body = await request.text().catch(() => '');
  if (Buffer.byteLength(body) > maxBytes) {
    return Response.json({ message: 'Your enquiry is too long.' }, { status: 413 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(body) ?? {};
  } catch {
    return Response.json({ message: invalidDetails }, { status: 400 });
  }

  const field = (key: string) => {
    const value = payload[key];
    return typeof value === 'string' ? value.trim() : '';
  };
  const id = field('id').toLowerCase();
  const type = field('type');
  const organisation = type === 'hospital' ? '' : field('organisation');
  const name = field('name');
  const email = field('email');
  const interest = field('interest');
  const message = field('message');
  if (
    !submissionId.test(id) ||
    !Object.hasOwn(enquiryTypes, type) ||
    (type !== 'hospital' && !organisation) ||
    organisation.length > 180 ||
    !name ||
    name.length > 120 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+$/.test(email) ||
    !interest ||
    interest.length > 250 ||
    message.length < 10 ||
    message.length > 4000
  ) {
    return Response.json({ message: invalidDetails }, { status: 400 });
  }

  const saved = await sendWebsiteSubmission({
    form: 'contact',
    id,
    submittedAt: new Date().toISOString(),
    type: enquiryTypes[type],
    organisation,
    name,
    email,
    interest,
    message,
  });
  return saved
    ? Response.json({ ok: true }, { status: 201 })
    : Response.json({ message: unavailable }, { status: 503 });
}
